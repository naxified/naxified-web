// Draws the pixel hover on the graphics card: the picture cut into squares, the ones near the pointer pulled along
// with it (client request, after the portrait on noman.design). Only the squares that have moved are painted; the
// rest of the canvas is empty, so the real picture shows through as sharp as ever. Plain WebGL: one small shader
// does not need Three.js.

const vertex = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }`;

const fragment = `
precision highp float;
uniform sampler2D uPicture;
uniform vec2 uBand;    // the part of the picture on the canvas (all of it, unless it is very tall), css px
uniform float uTop;    // where that part starts down the picture, css px
uniform float uRatio;  // canvas px per css px
uniform float uCell;
uniform float uRadius;
uniform vec2 uPointer; // css px
uniform vec2 uPull;    // css px
void main() {
  vec2 at = vec2(gl_FragCoord.x / uRatio, uBand.y - gl_FragCoord.y / uRatio + uTop);
  vec2 middle = (floor(at / uCell) + 0.5) * uCell;
  float near = 1.0 - smoothstep(0.0, uRadius, distance(middle, uPointer));
  vec2 shift = near * uPull;
  if (length(shift) < 0.2) { gl_FragColor = vec4(0.0); return; }
  gl_FragColor = vec4(texture2D(uPicture, clamp((at + shift - vec2(0.0, uTop)) / uBand, 0.0, 1.0)).rgb, 1.0);
}`;

// Canvas px per css px. The squares are only seen moving, so a sharp screen gets one and a half, not its full two.
export const drawRatio = () => Math.min(window.devicePixelRatio || 1, 1.5);

export type PixelFrame = {
  width: number;
  height: number; // of the part drawn
  top: number;
  cell: number;
  radius: number;
  pointer: { x: number; y: number };
  pull: { x: number; y: number };
};

export type PixelScene = {
  canvas: HTMLCanvasElement;
  maxTexture: number;
  picture: (bitmap: ImageBitmap) => void;
  draw: (frame: PixelFrame) => void;
  lost: () => boolean;
  dispose: () => void;
};

export function createPixelScene(): PixelScene | null {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, depth: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    band: at("uBand"),
    top: at("uTop"),
    ratio: at("uRatio"),
    cell: at("uCell"),
    radius: at("uRadius"),
    pointer: at("uPointer"),
    pull: at("uPull"),
  };

  return {
    canvas,
    maxTexture: gl.getParameter(gl.MAX_TEXTURE_SIZE) as number,
    picture: (bitmap) => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, bitmap),
    draw: ({ width, height, top, cell, radius, pointer, pull }) => {
      const ratio = drawRatio();
      const w = Math.max(1, Math.round(width * ratio));
      const h = Math.max(1, Math.round(height * ratio));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uniforms.band, width, h / ratio);
      gl.uniform1f(uniforms.top, top);
      gl.uniform1f(uniforms.ratio, ratio);
      gl.uniform1f(uniforms.cell, cell);
      gl.uniform1f(uniforms.radius, radius);
      gl.uniform2f(uniforms.pointer, pointer.x, pointer.y);
      gl.uniform2f(uniforms.pull, pull.x, pull.y);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    lost: () => gl.isContextLost(),
    dispose: () => {
      canvas.remove();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
