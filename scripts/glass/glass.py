# Renders one glass object of the Services menu as a loop of PNG frames, in Blender's Cycles with real refraction.
# The objects and their movement are in shapes.py; encode.py turns the frames into the film the site plays.
#   pip install bpy numpy   (Blender 5.3 as a Python module)
#   python glass.py brand N120 470x555 28 "frames/#.png"     the whole loop, 120 frames; frames already there are kept
#   python glass.py brand 0,0.25 470x555 28 "still-#.png"    single moments of it, 0..1
# Names: brand, uiux, knot (development), loop (e-commerce), rings (seo), spring (automation).
import math, os, sys, time

import bpy
import numpy as np
from mathutils import Vector

TAU = math.tau
a = sys.argv[1:]
name = a[0]
frames = [k / int(a[1][1:]) for k in range(int(a[1][1:]))] if a[1][0] == "N" else [float(x) for x in a[1].split(",")]
W, H = map(int, a[2].split("x"))
SPP = int(a[3])
out = a[4]
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.engine = "CYCLES"
C = S.cycles
C.device = "CPU"
C.denoising_input_passes = "RGB_ALBEDO_NORMAL"
C.samples = SPP
C.use_adaptive_sampling = True
C.adaptive_threshold = 0.03
C.use_denoising = True
C.denoiser = "OPENIMAGEDENOISE"
C.max_bounces = 32
C.transmission_bounces = 32
C.glossy_bounces = 32
C.diffuse_bounces = 1
C.volume_bounces = 0
C.transparent_max_bounces = 8
C.caustics_reflective = False
C.caustics_refractive = False
C.sample_clamp_indirect = 6
C.seed = 1
S.render.film_transparent = True
S.render.resolution_x = W
S.render.resolution_y = H
S.render.resolution_percentage = 100
S.view_settings.view_transform = "Standard"
S.render.image_settings.file_format = "PNG"
S.render.image_settings.color_mode = "RGBA"
S.render.use_persistent_data = True
S.render.threads_mode = "AUTO"


def lin(h):
    h = h.lstrip("#")
    c = [int(h[i : i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c) + (1,)


# ---- the studio, as the glass sees it ----
def world():
    w = bpy.data.worlds.new("w")
    S.world = w
    w.use_nodes = True
    n = w.node_tree.nodes
    l = w.node_tree.links
    n.clear()
    o = n.new("ShaderNodeOutputWorld")
    b = n.new("ShaderNodeBackground")
    l.new(b.outputs[0], o.inputs[0])
    tc = n.new("ShaderNodeTexCoord")
    sep = n.new("ShaderNodeSeparateXYZ")
    l.new(tc.outputs["Generated"], sep.inputs[0])
    r = n.new("ShaderNodeValToRGB")
    m = n.new("ShaderNodeMapRange")
    m.inputs["From Min"].default_value = -1
    l.new(sep.outputs[1], m.inputs[0])
    l.new(m.outputs[0], r.inputs[0])
    e = r.color_ramp.elements
    e[0].position = 0
    e[0].color = lin("#2f9fe6")
    e[1].position = 1
    e[1].color = lin("#ffffff")
    for p, c in ((0.28, "#8fd3f8"), (0.42, "#eaf7ff"), (0.62, "#f6fcff"), (0.80, "#bfe6fb"), (0.90, "#ffffff")):
        x = e.new(p)
        x.color = lin(c)
    l.new(r.outputs[0], b.inputs[0])
    b.inputs[1].default_value = 1.0


def panel(loc, size, col, power, rot=None):
    """a glowing (or dark) card: only the glass sees it"""
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    o = bpy.context.object
    o.scale = (size[0], size[1], 1)
    o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("Z", "Y").to_euler()
    m = bpy.data.materials.new("p")
    m.use_nodes = True
    n = m.node_tree.nodes
    n.clear()
    em = n.new("ShaderNodeEmission")
    em.inputs[0].default_value = lin(col)
    em.inputs[1].default_value = power
    ou = n.new("ShaderNodeOutputMaterial")
    m.node_tree.links.new(em.outputs[0], ou.inputs[0])
    o.data.materials.append(m)
    o.visible_camera = False
    o.visible_shadow = False
    o.visible_diffuse = False
    return o


GL = []


def glass(tint="#36a9f0", depth=0.55, ior=1.46, rough=0.0, abbe=24):
    m = bpy.data.materials.new("g")
    m.use_nodes = True
    n = m.node_tree.nodes
    l = m.node_tree.links
    n.clear()
    ou = n.new("ShaderNodeOutputMaterial")
    g = n.new("ShaderNodeBsdfPrincipled")
    I = g.inputs
    I["Base Color"].default_value = (1, 1, 1, 1)
    I["Transmission Weight"].default_value = 1
    I["Roughness"].default_value = rough
    I["IOR"].default_value = ior
    I["Transmission Dispersion Scale"].default_value = 1
    I["Transmission Dispersion Abbe Number"].default_value = abbe
    l.new(g.outputs[0], ou.inputs[0])
    v = n.new("ShaderNodeVolumeAbsorption")
    v.inputs[0].default_value = lin(tint)
    v.inputs[1].default_value = depth
    l.new(v.outputs[0], ou.inputs["Volume"])
    return m


def mesh(nm, verts, faces, mat, smooth=True):
    me = bpy.data.meshes.new(nm)
    me.from_pydata([tuple(map(float, v)) for v in verts], [], [tuple(map(int, f)) for f in faces])
    me.update()
    if smooth:
        me.shade_smooth()
    o = bpy.data.objects.new(nm, me)
    S.collection.objects.link(o)
    o.data.materials.append(mat)
    return o


def section(w, h, p, n):
    """a rounded cross section: a superellipse"""
    a = np.linspace(0, TAU, n, endpoint=False)
    c, s = np.cos(a), np.sin(a)
    return np.stack([np.sign(c) * np.abs(c) ** (2 / p) * w / 2, np.sign(s) * np.abs(s) ** (2 / p) * h / 2], 1)


def sweep(curve, width, height, twist, p=3.2, N=420, M=56, out=None):
    """closed ribbon: curve(u)->xyz, width/height functions of u, twist(u) in radians (whole turns or halves)"""
    u = np.arange(N) / N
    P = np.array([curve(x) for x in u])
    T = np.roll(P, -1, 0) - np.roll(P, 1, 0)
    T /= np.linalg.norm(T, axis=1)[:, None]
    # a frame carried along the curve without spinning, its leftover turn spread over the length
    f = np.zeros_like(T)
    v = np.cross(T[0], [0.13, 0.2, 1])
    f[0] = v / np.linalg.norm(v)
    for i in range(1, N):
        v = f[i - 1] - T[i] * np.dot(f[i - 1], T[i])
        f[i] = v / np.linalg.norm(v)
    v = f[-1] - T[0] * np.dot(f[-1], T[0])
    v /= np.linalg.norm(v)
    gap = math.atan2(np.dot(np.cross(v, f[0]), T[0]), np.dot(v, f[0]))
    if out:  # the ribbon lies on a surface: `out` is the way away from it
        gap = 0
        for i in range(N):
            v = np.cross(out(u[i]), T[i])
            f[i] = v / np.linalg.norm(v)
    V = []
    for i in range(N):
        b = np.cross(T[i], f[i])
        an = twist(u[i]) + gap * u[i]
        ca, sa = math.cos(an), math.sin(an)
        x = f[i] * ca + b * sa
        y = -f[i] * sa + b * ca
        q = section(width(u[i]), height(u[i]), p, M)
        V.append(P[i] + q[:, :1] * x + q[:, 1:] * y)
    V = np.concatenate(V)
    half = int(round((twist(1) - twist(0)) / math.pi)) % 2
    F = []
    for i in range(N):
        j = (i + 1) % N
        off = (M // 2 if half else 0) if j == 0 else 0
        for k in range(M):
            k2 = (k + 1) % M
            F.append((i * M + k, i * M + k2, j * M + (k2 + off) % M, j * M + (k + off) % M))
    return V, F


world()
panel((-3.6, 3.2, 4.2), (3.4, 2.2), "#ffffff", 5.5)  # key, top left
panel((4.6, 1.2, 2.6), (1.1, 4.6), "#e8f7ff", 4.0)  # tall strip, right
panel((-5.2, -0.8, 0.6), (1.3, 5.2), "#1478dc", 1.0)  # deep blue flags at both sides: the dark lines in the glass
panel((5.4, -1.6, -1.4), (1.5, 5), "#1c8be8", 1.0)
panel((0, -5.2, 1.0), (6, 1.6), "#1583dd", 1.1)
panel((0.6, 5.4, -1.2), (5, 1.2), "#7fd0fb", 1.3)
panel((1.2, -2.2, -5.2), (2.6, 0.7), "#ffffff", 3.0)
panel((-2.6, -3.4, -3.2), (2.2, 0.8), "#0b4fae", 1.0)
panel((3.4, 3.0, -3.4), (0.7, 2.6), "#0f62c4", 1.0)
panel((-3.4, 2.2, -4.0), (0.5, 2.4), "#2fa8f5", 1.0)
cam = bpy.data.cameras.new("c")
co = bpy.data.objects.new("c", cam)
S.collection.objects.link(co)
S.camera = co
co.location = (0, -0.20, 9.2)
cam.lens_unit = "FOV"
cam.sensor_fit = "VERTICAL"
cam.angle = math.radians(23.5)
root = bpy.data.objects.new("root", None)
S.collection.objects.link(root)
parts = []


def add(o):
    o.parent = root
    parts.append(o)
    return o


sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import shapes

pose = shapes.build(name, globals())
for k, t in enumerate(frames):
    f = out.replace("#", f"{k:04d}" if a[1].startswith("N") else f"{int(round(t*1000)):04d}")
    if os.path.exists(f):
        continue
    pose(t % 1.0)
    S.render.filepath = f + ".part.png"
    s = time.time()
    bpy.ops.render.render(write_still=True)
    os.replace(f + ".part.png", f)
    print("TIME", name, k, round(time.time() - s, 2), flush=True)
