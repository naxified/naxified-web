import {
  BackSide,
  BufferAttribute,
  BufferGeometry,
  FrontSide,
  Group,
  HalfFloatType,
  Mesh,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { follow, type Spring } from "./motion";
import { GLASS_OBJECTS, still, type Pose } from "./objects";
import type { MeshData } from "./sdf";

// Draws the Services menu's glass objects (objects.ts), one at a time, on one canvas. Clear glass in the brand's
// greens, after the three glass shapes the client sent: pale reflections, dark edges where the glass bends the room
// round it, and a thin split of colour there.
//
// Two passes, no textures and nothing downloaded. First the ground and the far side of the glass go into a target;
// then the near side is drawn over it, bending what the target holds (each colour a little differently) and adding the
// room's reflection. The room is a few soft lights written in the shader (`room`).

const room = /* glsl */ `
  float lamp(vec3 d, vec3 at, float size, float soft) {
    return smoothstep(size - soft, size + soft, dot(d, normalize(at)));
  }
  // The room is close, so a flat face sees a little more of it from one end to the other.
  vec3 room(vec3 d);
  vec3 roomFrom(vec3 at, vec3 d) { return room(normalize(d + at * 0.3)); }
  // what a ray leaving the glass in direction d would see: a pale studio with dark green flags beside the lights
  vec3 room(vec3 d) {
    vec3 c = mix(vec3(0.60, 0.86, 0.745), vec3(0.97, 1.0, 0.985), smoothstep(-0.75, 0.6, d.y));
    float flag = smoothstep(0.62, 0.9, abs(d.x + d.z * 0.12)) * smoothstep(0.75, 0.25, abs(d.y - 0.12));
    flag = max(flag, smoothstep(0.66, 0.96, -d.y) * 0.85);
    flag = max(flag, smoothstep(0.1, 0.02, abs(d.y - 0.44 - d.x * 0.3)) * 0.34);
    c = mix(c, vec3(0.02, 0.18, 0.13), flag);
    c += vec3(1.0) * lamp(d, vec3(-0.55, 0.75, 0.55), 0.86, 0.05) * 0.85;
    c += vec3(0.86, 1.0, 0.94) * lamp(d, vec3(0.85, 0.25, 0.45), 0.93, 0.035) * 0.6;
    c = mix(c, vec3(0.37, 0.85, 0.62), lamp(d, vec3(0.35, -0.75, 0.35), 0.72, 0.22) * 0.5);
    return c;
  }
`;

const glassVertex = /* glsl */ `
  uniform float uFar;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vSpot;
  void main() {
    vec4 at = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalMatrix * normal;
    vView = at.xyz;
    vSpot = at.xyz + vec3(0.0, 0.0, uFar);
    gl_Position = projectionMatrix * at;
  }
`;

// The far side, seen from inside: mostly the room through it, dark where the light can't get out.
const farFragment = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vSpot;
  uniform float uShow;
  ${room}
  void main() {
    vec3 v = normalize(vView);
    vec3 n = -normalize(vNormal);
    float facing = clamp(dot(-v, n), 0.0, 1.0);
    vec3 through = refract(v, n, 1.2);
    vec3 inside = reflect(v, n);
    // past the critical angle all of it is reflected back inside
    float mirror = dot(through, through) < 0.01 ? 1.0 : 0.08 + 0.92 * pow(1.0 - facing, 4.0);
    // a broad flat back would turn wholly dark as it swings past a flag: it keeps some of the pale room
    vec3 c = mix(mix(roomFrom(vSpot, through), vec3(0.84, 0.97, 0.91), 0.5), mix(roomFrom(vSpot, inside), vec3(0.80, 0.97, 0.89), 0.36), mirror);
    c *= mix(vec3(0.74, 0.92, 0.84), vec3(1.0), smoothstep(0.0, 0.7, facing));
    gl_FragColor = vec4(c, uShow * 0.86);
  }
`;

const nearFragment = /* glsl */ `
  precision highp float;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec3 vSpot;
  uniform sampler2D uBehind;
  uniform vec2 uPixels;
  uniform float uShow;
  ${room}
  vec3 behind(vec2 uv, vec2 bend, float split) {
    return vec3(
      texture2D(uBehind, uv + bend * (1.0 - split)).r,
      texture2D(uBehind, uv + bend).g,
      texture2D(uBehind, uv + bend * (1.0 + split)).b
    );
  }
  void main() {
    vec3 v = normalize(vView);
    vec3 n = normalize(vNormal);
    float facing = clamp(dot(-v, n), 0.0, 1.0);
    float edge = 1.0 - facing;
    vec2 uv = gl_FragCoord.xy / uPixels;
    vec2 bend = -n.xy * (0.045 + 0.10 * edge * edge);
    vec3 c = behind(uv, bend, 0.16);
    // the thicker the glass the ray crosses, the more of its own green it takes on
    c *= mix(vec3(1.0), vec3(0.52, 0.86, 0.72), smoothstep(0.1, 0.95, edge));
    // near the rim the ray bends right round and shows the room beside the glass
    vec3 r;
    r.r = roomFrom(vSpot, refract(v, n, 1.0 / 1.42)).r;
    r.g = roomFrom(vSpot, refract(v, n, 1.0 / 1.47)).g;
    r.b = roomFrom(vSpot, refract(v, n, 1.0 / 1.53)).b;
    c = mix(c, r, 0.18 + 0.42 * smoothstep(0.35, 0.95, edge));
    // the dark line glass has just inside its outline
    c = mix(c, vec3(0.035, 0.22, 0.165), smoothstep(0.5, 0.8, edge) * smoothstep(1.0, 0.86, edge) * 0.62);
    float mirror = 0.05 + 0.95 * pow(edge, 4.2);
    vec3 seen = roomFrom(vSpot, reflect(v, n));
    c = mix(c, seen, mirror * 0.8);
    c += pow(max(dot(reflect(v, n), normalize(vec3(-0.5, 0.72, 0.5))), 0.0), 90.0) * 0.9;
    // a touch more contrast: whites open, the bent edges deepen
    c = clamp(c, 0.0, 1.0);
    c = mix(c, c * c * (3.0 - 2.0 * c), 0.75);
    gl_FragColor = vec4(c, uShow);
  }
`;

// The ground: mist lifting to white behind the object, a soft shadow and a pool of green light under it.
const groundFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uAspect;
  uniform float uLift;
  void main() {
    vec2 p = (vUv - vec2(0.5, 0.57)) * vec2(uAspect, 1.0);
    vec3 c = mix(vec3(0.985, 0.995, 0.99), vec3(0.79, 0.905, 0.852), smoothstep(0.05, 0.86, length(p)));
    vec2 q = (vUv - vec2(0.5, 0.205)) * vec2(uAspect, 1.0) / vec2(0.27, 0.05);
    float under = exp(-dot(q, q) * 1.15);
    c = mix(c, vec3(0.20, 0.47, 0.365), under * (0.42 - uLift * 0.12));
    vec2 g = (vUv - vec2(0.5, 0.215)) * vec2(uAspect, 1.0) / vec2(0.13, 0.028);
    c += vec3(0.32, 0.62, 0.46) * exp(-dot(g, g)) * 0.22;
    gl_FragColor = vec4(c, 1.0);
  }
`;
const flatVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;
const copyFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uBehind;
  void main() { gl_FragColor = vec4(texture2D(uBehind, vUv).rgb, 1.0); }
`;

const FOV = 26;
const DISTANCE = 8.4;
// How wide a view the objects are drawn for: a narrower frame moves the camera back to keep them whole.
const ROOM_WIDTH = 3.2;
// Seconds into its movement a still object is shown at (reduced motion).
const STILL_AT = 1.1;
// The longest step the scene takes in one frame, so a busy moment slows it rather than making it jump.
const LONGEST_STEP = 1 / 20;

type Actor = { group: Group; meshes: Mesh[]; poses: Pose[]; here: Spring; ready: boolean };

export type GlassStage = {
  canvas: HTMLCanvasElement;
  // gives an object its meshes; it can be shown from then on
  add: (index: number, meshes: MeshData[]) => void;
  // has the graphics card prepare the shaders, without holding up the page
  warm: () => Promise<void>;
  // starts the show over: whatever is shown next comes in from nothing
  reset: () => void;
  show: (index: number) => void;
  // the pointer, -1..1 across and up the frame
  point: (x: number, y: number) => void;
  resize: (width: number, height: number, ratio: number) => void;
  // moves everything on by `dt` seconds and draws it
  frame: (dt: number) => void;
  // draws the object being shown at rest, in place at once (reduced motion)
  freeze: () => void;
  dispose: () => void;
};

export function createGlassStage(): GlassStage | null {
  const canvas = document.createElement("canvas");
  let renderer: WebGLRenderer;
  try {
    // a computer that would draw this without a graphics card gets none: the photo is better than a stutter
    renderer = new WebGLRenderer({ canvas, alpha: false, antialias: true, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  } catch {
    return null;
  }
  renderer.autoClear = false;
  const target = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 });

  const uBehind = { value: target.texture };
  const uPixels = { value: new Vector2(1, 1) };
  const uFar = { value: DISTANCE };
  const uAspect = { value: 1 };
  const uLift = { value: 0 };
  const flat = { vertexShader: flatVertex, depthTest: false, depthWrite: false };
  const plane = new PlaneGeometry(2, 2);
  const ground = new ShaderMaterial({ ...flat, fragmentShader: groundFragment, uniforms: { uAspect, uLift } });
  const copy = new ShaderMaterial({ ...flat, fragmentShader: copyFragment, uniforms: { uBehind } });
  const groundScene = new Scene().add(new Mesh(plane, ground));
  const copyScene = new Scene().add(new Mesh(plane, copy));
  const flatCamera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 1, 30);
  const actors: Actor[] = GLASS_OBJECTS.map((object) => ({
    group: new Group(),
    meshes: [],
    poses: object.pieces.map(still),
    here: { value: 0, speed: 0 },
    ready: false,
  }));
  // each object fades on its own, so it carries its own pair of materials
  const materials = GLASS_OBJECTS.map(() => {
    const uShow = { value: 0 };
    const shared = { vertexShader: glassVertex, transparent: true };
    return {
      uShow,
      far: new ShaderMaterial({ ...shared, fragmentShader: farFragment, uniforms: { uShow, uFar }, side: BackSide }),
      near: new ShaderMaterial({ ...shared, fragmentShader: nearFragment, uniforms: { uShow, uFar, uBehind, uPixels }, side: FrontSide }),
    };
  });
  const geometries: BufferGeometry[] = [];

  let shown = -1;
  let clock = 0;
  const pointer = { x: 0, y: 0 };
  const tilt = { x: { value: 0, speed: 0 }, y: { value: 0, speed: 0 } };

  const place = (index: number) => {
    const { group, meshes, poses, here } = actors[index]!;
    const object = GLASS_OBJECTS[index]!;
    const at = Math.min(1, Math.max(0, here.value));
    group.visible = at > 0.004;
    if (!group.visible) return;
    object.pose(clock, poses);
    poses.forEach((pose, i) => {
      const mesh = meshes[i]!;
      mesh.position.set(pose.x, pose.y, pose.z);
      mesh.rotation.set(pose.rx, pose.ry, pose.rz);
      mesh.scale.setScalar(pose.s);
    });
    // coming in it grows and turns to its place; going out it does the same onwards
    const away = 1 - at;
    const side = index === shown ? -1 : 1;
    const [rx, ry, rz] = object.rest;
    group.position.set(0, 0.24 + Math.sin(clock * 0.9) * 0.05 - away * 0.25, -away * 1.6);
    group.rotation.set(rx - tilt.y.value * 0.24, ry + Math.sin(clock * 0.42) * object.sway + tilt.x.value * 0.34 + side * away * 1.5, rz);
    group.scale.setScalar(object.size * (0.45 + 0.55 * at));
    materials[index]!.uShow.value = Math.min(1, at * 1.6);
  };

  const dress = (kind: "far" | "near") =>
    actors.forEach(({ group, meshes }, i) => {
      if (group.visible) for (const mesh of meshes) mesh.material = materials[i]![kind];
    });

  const draw = () => {
    actors.forEach((_, i) => place(i));
    uLift.value = Math.sin(clock * 0.9);
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(groundScene, flatCamera);
    dress("far");
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    renderer.clear();
    renderer.render(copyScene, flatCamera);
    dress("near");
    renderer.render(scene, camera);
  };

  return {
    canvas,
    add: (index, meshes) => {
      const actor = actors[index]!;
      if (actor.ready) return;
      const shapes = meshes.map((mesh) => {
        const geometry = new BufferGeometry();
        geometry.setAttribute("position", new BufferAttribute(mesh.positions, 3));
        geometry.setAttribute("normal", new BufferAttribute(mesh.normals, 3));
        geometry.setIndex(new BufferAttribute(mesh.indices, 1));
        geometries.push(geometry);
        return geometry;
      });
      actor.meshes = GLASS_OBJECTS[index]!.pieces.map((shape) => new Mesh(shapes[shape], materials[index]!.near));
      actor.group.add(...actor.meshes);
      actor.group.visible = false;
      actor.ready = true;
      scene.add(actor.group);
    },
    warm: async () => {
      for (const kind of ["far", "near"] as const) {
        actors.forEach(({ meshes }, i) => {
          for (const mesh of meshes) mesh.material = materials[i]![kind];
        });
        // the two go to different places, and a program is made for the place it draws to
        renderer.setRenderTarget(kind === "far" ? target : null);
        await renderer.compileAsync(scene, camera);
      }
    },
    reset: () => {
      for (const { here } of actors) Object.assign(here, { value: 0, speed: 0 });
      for (const lean of [tilt.x, tilt.y]) Object.assign(lean, { value: 0, speed: 0 });
      Object.assign(pointer, { x: 0, y: 0 });
    },
    show: (index) => {
      shown = index;
    },
    point: (x, y) => Object.assign(pointer, { x, y }),
    resize: (width, height, ratio) => {
      if (!width || !height) return;
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
      const pixels = renderer.getDrawingBufferSize(new Vector2());
      target.setSize(pixels.x, pixels.y);
      uPixels.value.copy(pixels);
      camera.aspect = uAspect.value = width / height;
      const wide = 2 * Math.tan((FOV * Math.PI) / 360) * camera.aspect;
      camera.position.z = uFar.value = Math.max(DISTANCE, ROOM_WIDTH / wide);
      camera.updateProjectionMatrix();
    },
    frame: (dt) => {
      const step = Math.min(dt, LONGEST_STEP);
      clock += step;
      actors.forEach((actor, i) => {
        if (actor.ready) follow(actor.here, i === shown ? 1 : 0, i === shown ? 7 : 11, step);
      });
      follow(tilt.x, pointer.x, 4.5, step);
      follow(tilt.y, pointer.y, 4.5, step);
      draw();
    },
    freeze: () => {
      clock = STILL_AT;
      actors.forEach((actor, i) => Object.assign(actor.here, { value: i === shown && actor.ready ? 1 : 0, speed: 0 }));
      draw();
    },
    dispose: () => {
      for (const geometry of geometries) geometry.dispose();
      for (const { far, near } of materials) {
        far.dispose();
        near.dispose();
      }
      plane.dispose();
      ground.dispose();
      copy.dispose();
      target.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
