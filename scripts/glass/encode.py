# Turns a rendered loop into the menu's film and still: lays the frames on their ground and makes the frames between them
# (20 rendered a second, 60 played), so it moves smoothly. The loop is fed in with its ends repeated, then cut, so the
# frames between the last and the first are made too.
#   python3 encode.py <folder of frames> <name> <repository>
import glob, os, subprocess, sys
import numpy as np
from PIL import Image

src, name, repo = sys.argv[1:4]
RATE, TIMES, PAD = 20, 3, 4
frames = sorted(p for p in glob.glob(f"{src}/*.png") if "part" not in p)
w, h = Image.open(frames[0]).size
W, H = w // 2 * 2, h // 2 * 2

# the ground: white behind the object, sky blue at the edges, with a little grain so it does not band
y, x = np.mgrid[0:H, 0:W]
t = np.clip((np.hypot((x / W - 0.5) * W / H, y / H - 0.45) - 0.05) / 0.8, 0, 1)
t = (t * t * (3 - 2 * t))[..., None]
ground = np.array([255, 255, 255.0]) * (1 - t) + np.array([203, 232, 250.0]) * t
ground = (ground + np.random.default_rng(1).uniform(-0.6, 0.6, (H, W, 1))).clip(0, 255)


def laid(path):
    image = np.asarray(Image.open(path).crop((0, 0, W, H)), float)
    alpha = image[..., 3:] / 255
    return (image[..., :3] * alpha + ground * (1 - alpha) + 0.5).clip(0, 255).astype("uint8")


film = os.path.join(repo, "src/media/services", f"{name}.mp4")
total = len(frames) * TIMES
graph = (
    f"minterpolate=fps={RATE * TIMES}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none,"
    f"trim=start_frame={PAD * TIMES}:end_frame={PAD * TIMES + total},setpts=PTS-STARTPTS,"
    "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p"
)
out = subprocess.Popen(
    ["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(RATE), "-i", "-", "-vf", graph]
    + ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]
    + [
        "-c:v",
        "libx264",
        "-preset",
        "slow",
        "-crf",
        "17",
        "-g",
        "600",
        "-tune",
        "animation",
        "-profile:v",
        "high",
        "-movflags",
        "+faststart",
        "-an",
        film,
    ],
    stdin=subprocess.PIPE,
)
for path in frames[-PAD:] + frames + frames[:PAD]:
    out.stdin.write(laid(path).tobytes())
out.stdin.close()
assert out.wait() == 0
Image.fromarray(laid(frames[0])).save(os.path.join(repo, "src/assets/services/glass", f"{name}.webp"), quality=90, method=6)
