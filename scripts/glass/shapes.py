# The six glass objects and how each moves through its loop: build(name, tools) makes the object and returns pose(t),
# t 0..1. Every pose at 1 looks as it does at 0, so the films loop without a jump.
import math, numpy as np

TAU = math.tau
sin = lambda t, k=1, p=0: math.sin(TAU * (k * t + p))
cos = lambda t, k=1, p=0: math.cos(TAU * (k * t + p))

SKY = "#3fd2ff"


def build(name, g):
    import bpy

    add, mesh, sweep, glass, root = (g[k] for k in ("add", "mesh", "sweep", "glass", "root"))
    if name == "brand":
        # a soft four pointed star
        def point(v, a):
            b = math.pi * v
            r = 1.5 / (abs(math.cos(a)) ** 0.6 + abs(math.sin(a)) ** 0.6) ** (1 / 0.6)
            r = (r * 0.86 + 0.2) * math.sin(b)
            return (r * math.cos(a), r * math.sin(a), 0.52 * math.cos(b))

        N, M = 160, 360
        V = [point(1e-4 + (1 - 2e-4) * i / (N - 1), TAU * k / M) for i in range(N) for k in range(M)]
        F = [(i * M + k, i * M + (k + 1) % M, (i + 1) * M + (k + 1) % M, (i + 1) * M + k) for i in range(N - 1) for k in range(M)]
        F += [tuple(range(M))[::-1], tuple((N - 1) * M + k for k in range(M))]
        add(mesh("s", V, F, glass(SKY, 0.8)))

        def pose(t):
            root.rotation_euler = (-0.16 + 0.14 * sin(t, 1, 0.25), 0.5 * sin(t), 0.08 * sin(t, 1, 0.1))

    if name == "uiux":
        # six soft petals round one centre
        m = glass(SKY, 0.8)
        turning = bpy.data.objects.new("t", None)
        bpy.context.scene.collection.objects.link(turning)
        turning.parent = root
        for k in range(6):
            bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=1)
            o = bpy.context.object
            o.data.materials.append(m)
            o.data.shade_smooth()
            o.scale = (0.40, 0.66, 0.17)
            o.rotation_mode = "YXZ"
            a = TAU * k / 6
            o.rotation_euler = (0.25, 0.75, a)
            o.location = (-math.sin(a) * 0.72, math.cos(a) * 0.72, 0)
            o.parent = turning

        def pose(t):
            root.rotation_euler = (-0.45 + 0.14 * sin(t), 0.36 * sin(t, 1, 0.25), 0)
            turning.rotation_euler = (0, 0, TAU * t / 6)

    if name == "knot":
        # one line tied into itself without an end
        def c(u):
            a = TAU * u
            r = 0.80 + 0.36 * math.cos(3 * a)
            return np.array([r * math.cos(2 * a), r * math.sin(2 * a), 0.46 * math.sin(3 * a)])

        V, F = sweep(c, lambda u: 0.44, lambda u: 0.44, lambda u: 0, 2, 600, 48)
        o = add(mesh("k", V, F, glass(SKY, 0.7)))

        def pose(t):
            root.rotation_euler = (-0.5 + 0.16 * sin(t), 0.36 * sin(t, 1, 0.25), 0)
            o.rotation_euler = (0, 0, TAU * t / 3)

    if name == "loop":
        # an endless eight, one side passing over the other
        def c(u):
            a = TAU * u
            return np.array([1.12 * math.sin(a), 0.62 * math.sin(2 * a), 0.36 * math.cos(a)])

        V, F = sweep(c, lambda u: 0.50, lambda u: 0.50, lambda u: 0, 2, 600, 48)
        add(mesh("l", V, F, glass(SKY, 0.7)))

        def pose(t):
            root.rotation_euler = (-0.22 + 0.20 * sin(t, 1, 0.25), 0.55 * sin(t), 0.42 + 0.10 * sin(t, 1, 0.1))

    if name == "rings":
        m = glass("#3fd2ff", 0.7)

        def ring(R, w, h):
            V, F = sweep(
                lambda u: np.array([R * math.cos(TAU * u), R * math.sin(TAU * u), 0]),
                lambda u: w,
                lambda u: h,
                lambda u: 0,
                2.6,
                200,
                48,
                out=lambda u: np.array([math.cos(TAU * u), math.sin(TAU * u), 0]),
            )
            return add(mesh("r", V, F, m))

        a = ring(1.36, 0.52, 0.24)
        b = ring(0.93, 0.42, 0.2)
        bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=0.54)
        s = bpy.context.object
        s.data.materials.append(glass("#2fdcff", 0.9))
        s.data.shade_smooth()
        add(s)

        def pose(t):
            root.rotation_euler = (0, 0, 0.35)
            a.rotation_euler = (0.88 + 0.22 * sin(t), 0.30 * sin(t, 1, 0.25), 0)
            b.rotation_euler = (-0.70 + 0.32 * sin(t, 1, 0.3), 0.45 + 0.35 * sin(t), 0)
            s.location = (0, 0.04 * sin(t), 0)

    if name == "spring":
        # a spring bent round into itself; two of its nine turns pass in a loop
        def c(u):
            a = TAU * u
            r = 1.02 + 0.30 * math.cos(9 * a)
            return np.array([r * math.cos(a), r * math.sin(a), 0.32 * math.sin(9 * a)])

        V, F = sweep(c, lambda u: 0.26, lambda u: 0.26, lambda u: 0, 2, 1100, 32)
        o = add(mesh("c", V, F, glass(SKY, 0.8)))

        def pose(t):
            root.rotation_euler = (-0.62 + 0.14 * sin(t), 0.36 * sin(t, 1, 0.25), 0)
            o.rotation_euler = (0, 0, TAU * t * 2 / 9)

    base = {"loop": 1.0, "spring": 0.95, "rings": 0.92, "brand": 0.95, "uiux": 1.0, "knot": 1.0}[name]
    root.scale = (base,) * 3
    return pose
