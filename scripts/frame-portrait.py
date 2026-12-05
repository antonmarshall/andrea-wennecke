"""Eye-landmark crop for the existing practice portrait; run before Vite build."""
from pathlib import Path
import cv2
import numpy as np
from itertools import combinations

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / "public" / "images"
source = cv2.imread(str(IMAGES / "portrait-andrea.jpeg"))
if source is None:
    raise RuntimeError("Missing original portrait")
h, w = source.shape[:2]
scale = min(1.0, 1056 / w)
small = cv2.resize(source, (round(w * scale), round(h * scale)), interpolation=cv2.INTER_AREA)
sh, sw = small.shape[:2]
gray = cv2.equalizeHist(cv2.cvtColor(small, cv2.COLOR_BGR2GRAY))
# Approximate centers independently measured from this particular original.
reference = [(0.394 * sw, 0.603 * sh), (0.551 * sw, 0.615 * sh)]
# Search the face region; glasses can confuse Haar, so use geometric validation.
x0, x1 = round(0.20 * sw), round(0.73 * sw)
y0, y1 = round(0.47 * sh), round(0.72 * sh)
roi = gray[y0:y1, x0:x1]
detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_eye_tree_eyeglasses.xml")
candidates = []
for x, y, ew, eh in detector.detectMultiScale(roi, scaleFactor=1.05, minNeighbors=4, minSize=(round(sw * 0.035), round(sw * 0.025)), maxSize=(round(sw * 0.16), round(sw * 0.16))):
    candidates.append((x0 + x + ew / 2, y0 + y + eh / 2))
pairs = []
for left, right in combinations(sorted(candidates), 2):
    if not 0.10 * sw <= right[0] - left[0] <= 0.22 * sw:
        continue
    if abs(left[1] - right[1]) > 0.035 * sh:
        continue
    error = sum(((p[0] - r[0]) / sw)**2 + ((p[1] - r[1]) / sh)**2 for p, r in zip((left, right), reference))
    pairs.append((error, left, right))
if pairs and min(pairs)[0] < 0.004:
    _, left, right = min(pairs)
    mode = "OpenCV eye-region detection"
else:
    left, right = reference
    mode = "manual reference fallback (glasses/landmark confidence)"
eyes = [(x / scale, y / scale) for x, y in (left, right)]
cx, cy = np.mean(eyes, axis=0)
# 4:5 crop, preserving the bottom edge and putting the eyes near 39% from the top.
target_y = 0.39
units = max(1, min(round((h - cy) / ((1 - target_y) * 5)), w // 4, h // 5))
cw, ch = 4 * units, 5 * units
x = int(np.clip(round(cx - cw / 2), 0, w - cw))
y = h - ch
crop = source[y:y+ch, x:x+cw]
cv2.imwrite(str(IMAGES / "portrait-framed.jpeg"), crop, [cv2.IMWRITE_JPEG_QUALITY, 94])
print(f"{mode}; eyes={eyes}; crop=(x={x}, y={y}, w={cw}, h={ch}); normalized center=({(cx-x)/cw:.3f}, {(cy-y)/ch:.3f})")
# A side-by-side inspection image: raw photograph with crop boundary, and final crop.
def panel(im, max_height=720):
    factor = max_height / im.shape[0]
    return cv2.resize(im, (round(im.shape[1] * factor), max_height), interpolation=cv2.INTER_AREA), factor
raw, s = panel(source)
framed, t = panel(crop)
blue = (245, 180, 40)
gold = (30, 180, 250)
cv2.rectangle(raw, (round(x*s), round(y*s)), (round((x+cw)*s)-1, raw.shape[0]-1), gold, 3)
for ex, ey in eyes:
    cv2.drawMarker(raw, (round(ex*s), round(ey*s)), blue, cv2.MARKER_CROSS, 18, 2)
for ex, ey in eyes:
    cv2.drawMarker(framed, (round((ex-x)*t), round((ey-y)*t)), blue, cv2.MARKER_CROSS, 18, 2)
px, py = round((cx-x)*t), round((cy-y)*t)
cv2.line(framed, (px, 0), (px, framed.shape[0]-1), gold, 1)
cv2.line(framed, (0, py), (framed.shape[1]-1, py), gold, 1)
canvas = np.full((800, raw.shape[1]+framed.shape[1]+36, 3), 245, dtype=np.uint8)
canvas[44:764, 12:12+raw.shape[1]] = raw
rx = raw.shape[1]+24
canvas[44:764, rx:rx+framed.shape[1]] = framed
cv2.putText(canvas, "Original + crop boundary", (12,30), cv2.FONT_HERSHEY_SIMPLEX, .65, (45,45,45), 1, cv2.LINE_AA)
cv2.putText(canvas, "Final 4:5 crop + eye midpoint", (rx,30), cv2.FONT_HERSHEY_SIMPLEX, .65, (45,45,45), 1, cv2.LINE_AA)
cv2.putText(canvas, mode, (12,787), cv2.FONT_HERSHEY_SIMPLEX, .55, (45,45,45), 1, cv2.LINE_AA)
cv2.imwrite(str(IMAGES / "portrait-crop-check.jpeg"), canvas, [cv2.IMWRITE_JPEG_QUALITY, 90])
