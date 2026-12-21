import { Mesh, NoBlending, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, Vector2, WebGLRenderer } from "three";

// The banner's moving light, drawn by the graphics card with Three.js (client request: smoother motion with
// Three.js). It paints what the CSS light painted, the same Glow spot (640px, fading at 45% and 70%), the fluting
// brightened around the pointer (460px) and the same fade towards the bottom, but in one shader on its own canvas,
// so moving the pointer no longer repaints the banner on every frame.

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uSize;   // canvas size, css px
  uniform vec2 uPoint;  // pointer, 0..1 of the canvas
  // one stop of a CSS gradient: the value between two stops, linear
  float ramp(float x, float a, float va, float b, float vb) {
    return mix(va, vb, clamp((x - a) / (b - a), 0.0, 1.0));
  }
  void main() {
    vec2 px = vec2(vUv.x, 1.0 - vUv.y) * uSize;
    vec2 at = uPoint * uSize;
    float d = distance(px, at);

    // the Glow spot: rgba(95,217,158) at .45, .14 at 45% of 640px, 0 at 70%
    float glow = d < 288.0 ? ramp(d, 0.0, 0.45, 288.0, 0.14) : ramp(d, 288.0, 0.14, 448.0, 0.0);
    vec3 glowRgb = vec3(95.0, 217.0, 158.0) / 255.0;

    // the fluting, twice over (two layers of the same stripes), only around the pointer
    float x = mod(px.x, 80.0);
    float white = x < 16.0 ? ramp(x, 0.0, 0.0, 16.0, 0.5) : x < 34.0 ? ramp(x, 16.0, 0.5, 34.0, 0.28) : ramp(x, 34.0, 0.28, 58.0, 0.0);
    float green = x < 58.0 ? 0.0 : x < 79.0 ? ramp(x, 58.0, 0.0, 79.0, 0.026) : ramp(x, 79.0, 0.026, 80.0, 0.045);
    float near = d < 322.0 ? ramp(d, 0.0, 1.0, 322.0, 0.0) : 0.0;
    float fw = (1.0 - (1.0 - white) * (1.0 - white)) * near;
    float fg = (1.0 - (1.0 - green) * (1.0 - green)) * near;

    // layers, back to front, premultiplied: glow, the green grooves, the white ridges
    vec4 col = vec4(glowRgb * glow, glow);
    vec3 groove = vec3(11.0, 61.0, 46.0) / 255.0;
    col = vec4(groove * fg, fg) + col * (1.0 - fg);
    col = vec4(vec3(fw), fw) + col * (1.0 - fw);

    // fades out below 58% of the height, as the CSS mask did
    float fade = 1.0 - smoothstep(0.58, 1.0, px.y / uSize.y) ;
    gl_FragColor = col * fade;
  }
`;

export type HeroLightScene = {
  point: (x: number, y: number) => void;
  resize: () => void;
  render: () => void;
  dispose: () => void;
};

export function createHeroLightScene(host: HTMLElement): HeroLightScene | null {
  const canvas = document.createElement("canvas");
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", display: "block" });
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const uniforms = { uSize: { value: new Vector2(1, 1) }, uPoint: { value: new Vector2(0.5, 0.35) } };
  // the shader already gives premultiplied colour on a cleared canvas, so it is written as it is, not blended
  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    blending: NoBlending,
    depthTest: false,
    depthWrite: false,
  });
  const geometry = new PlaneGeometry(2, 2);
  const scene = new Scene();
  scene.add(new Mesh(geometry, material));
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(w, h, false);
    uniforms.uSize.value.set(w, h);
  };
  resize();

  return {
    point: (x, y) => uniforms.uPoint.value.set(x, y),
    resize,
    render: () => renderer.render(scene, camera),
    dispose: () => {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      // hand the graphics context back now: browsers keep about 16, and each page change makes a new one
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
