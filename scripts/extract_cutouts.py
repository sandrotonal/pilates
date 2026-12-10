"""Convert pure-white studio product photos into clean, halo-free transparent PNGs."""
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[1] / "assets" / "images"

TARGETS = [
    ("_raw_reformer.png", "reformer.png", 1600, True),
    ("_raw_ball.png", "ball.png", 640, False),
    ("_raw_block.png", "block.png", 680, False),
    ("_raw_mat.png", "mat.png", 680, False),
    ("_raw_ring.png", "ring.png", 680, True),
    ("_raw_roller.png", "roller.png", 680, False),
]


def remove_white_bg(img: Image.Image, clear_holes: bool = False) -> Image.Image:
    rgba = img.convert("RGBA")
    arr = np.array(rgba, dtype=np.float32)
    h, w, _ = arr.shape
    rgb = arr[:, :, :3]

    lum = rgb.mean(axis=2)
    spread = rgb.max(axis=2) - rgb.min(axis=2)
    dist_white = np.sqrt(((255.0 - rgb) ** 2).sum(axis=2))

    # Candidate background pixels: very bright and near-neutral
    is_bg_cand = (dist_white < 34.0) & (spread < 20.0) & (lum > 232.0)

    # Flood fill from image borders so interior cream/white leather is preserved
    visited = np.zeros((h, w), dtype=bool)
    q: deque[tuple[int, int]] = deque()
    for x in range(w):
        if is_bg_cand[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if is_bg_cand[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(h):
        if is_bg_cand[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if is_bg_cand[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_cand[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    if clear_holes:
        # Clear pure-white interior cutouts (inside ring, between reformer footbar/straps/rails)
        pure_hole = (dist_white < 14.0) & (spread < 10.0) & (lum > 246.0) & (~visited)
        seen_hole = np.zeros((h, w), dtype=bool)
        ys, xs = np.where(pure_hole)
        for sy, sx in zip(ys.tolist(), xs.tolist()):
            if seen_hole[sy, sx]:
                continue
            comp: list[tuple[int, int]] = []
            hq: deque[tuple[int, int]] = deque([(sy, sx)])
            seen_hole[sy, sx] = True
            while hq:
                cy, cx = hq.popleft()
                comp.append((cy, cx))
                for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                    if 0 <= ny < h and 0 <= nx < w and not seen_hole[ny, nx] and pure_hole[ny, nx]:
                        seen_hole[ny, nx] = True
                        hq.append((ny, nx))
            if len(comp) >= 80:
                # Expand slightly into near-white edge pixels of that hole
                expand_q: deque[tuple[int, int]] = deque(comp)
                for py, px in comp:
                    visited[py, px] = True
                while expand_q:
                    cy, cx = expand_q.popleft()
                    for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                        if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and is_bg_cand[ny, nx]:
                            visited[ny, nx] = True
                            expand_q.append((ny, nx))

    alpha = np.where(visited, 0.0, 255.0).astype(np.float32)

    # Dilate background mask slightly (2px) to identify fringe pixels adjacent to bg
    bg_img = Image.fromarray(np.where(visited, 255, 0).astype(np.uint8), mode="L")
    dilated = np.array(bg_img.filter(ImageFilter.MaxFilter(5))) > 128
    fringe = dilated & (~visited)

    fringe_alpha = np.clip((dist_white - 12.0) / 48.0, 0.0, 1.0)
    alpha = np.where(fringe & (dist_white < 60.0) & (spread < 28.0), fringe_alpha * 255.0, alpha)

    alpha_img = Image.fromarray(np.clip(alpha, 0, 255).astype(np.uint8), mode="L")
    alpha_smooth = np.array(alpha_img.filter(ImageFilter.GaussianBlur(radius=0.65)), dtype=np.float32)
    alpha_final = np.where(visited, np.minimum(alpha_smooth, 24.0), alpha_smooth)
    alpha_final = np.where(alpha_final < 8.0, 0.0, alpha_final)

    a_norm = np.clip(alpha_final / 255.0, 0.04, 1.0)[:, :, None]
    semi = (alpha_final > 0) & (alpha_final < 245)
    decon = np.clip((rgb - (1.0 - a_norm) * 255.0) / a_norm, 0.0, 255.0)
    out_rgb = np.where(semi[:, :, None], decon, rgb)

    out = np.dstack([out_rgb, alpha_final]).astype(np.uint8)
    result = Image.fromarray(out, mode="RGBA")

    bbox = result.getbbox()
    if bbox:
        pad = 10
        x0 = max(0, bbox[0] - pad)
        y0 = max(0, bbox[1] - pad)
        x1 = min(w, bbox[2] + pad)
        y1 = min(h, bbox[3] + pad)
        result = result.crop((x0, y0, x1, y1))
    return result


def main() -> None:
    for raw_name, out_name, max_dim, clear_holes in TARGETS:
        src = ROOT / raw_name
        if not src.exists():
            print(f"SKIP missing {src}")
            continue
        im = Image.open(src)
        cut = remove_white_bg(im, clear_holes=clear_holes)
        cw, ch = cut.size
        if max(cw, ch) > max_dim:
            scale = max_dim / max(cw, ch)
            cut = cut.resize((round(cw * scale), round(ch * scale)), Image.Resampling.LANCZOS)
        dst = ROOT / out_name
        cut.save(dst, "PNG", optimize=True)
        print(f"OK {out_name}: {cut.size[0]}x{cut.size[1]}")


if __name__ == "__main__":
    main()
