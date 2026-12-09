"""
Curated Leaf Sample Generator for Instant 1-Click Demo Testing
Generates realistic agricultural leaf samples for Apple, Corn, Potato, and Tomato
with representative foliar morphology, vein architecture, and disease lesions:
1. Apple - Apple Scab
2. Apple - Cedar Apple Rust
3. Apple - Healthy
4. Corn (Maize) - Common Rust
5. Corn (Maize) - Northern Leaf Blight
6. Corn (Maize) - Healthy
7. Potato - Early Blight
8. Potato - Late Blight
9. Potato - Healthy
10. Tomato - Early Blight
11. Tomato - Bacterial Spot
12. Tomato - Healthy
"""

import os
import numpy as np
import cv2
from PIL import Image

OUT_DIR = os.path.join(os.path.dirname(__file__), "images")
os.makedirs(OUT_DIR, exist_ok=True)


def draw_leaf_base(H=224, W=224, shape_type="oval", base_color=(45, 138, 55)):
    """Creates leaf silhouette with natural gradients and veins."""
    img = np.ones((H, W, 3), dtype=np.uint8) * 242  # Neutral lab background
    mask = np.zeros((H, W), dtype=np.uint8)

    cx, cy = W // 2, H // 2
    if shape_type == "oval":  # Apple / Potato
        cv2.ellipse(mask, (cx, cy), (65, 95), 0, 0, 360, 255, -1)
    elif shape_type == "elongate":  # Corn
        # Tapered long maize leaf blade
        pts = np.array([[cx - 38, H - 15], [cx - 45, cy], [cx - 20, 30], [cx, 12],
                        [cx + 20, 30], [cx + 45, cy], [cx + 38, H - 15]], np.int32)
        cv2.fillPoly(mask, [pts], 255)
    elif shape_type == "serrated":  # Tomato compound leaflet
        cv2.ellipse(mask, (cx, cy), (55, 90), 0, 0, 360, 255, -1)

    # Base leaf color with organic shading
    leaf_layer = np.zeros((H, W, 3), dtype=np.uint8)
    leaf_layer[:] = base_color

    # Add natural leaf variation
    noise = np.random.normal(0, 12, (H, W, 3)).astype(np.int16)
    leaf_layer = np.clip(leaf_layer.astype(np.int16) + noise, 0, 255).astype(np.uint8)

    # Draw primary central vein
    cv2.line(leaf_layer, (cx, cy - 80), (cx, cy + 85), (55, 160, 68), 2)
    # Lateral secondary veins
    for dy in range(-60, 70, 20):
        cv2.line(leaf_layer, (cx, cy + dy), (cx - 45, cy + dy - 18), (52, 150, 62), 1)
        cv2.line(leaf_layer, (cx, cy + dy), (cx + 45, cy + dy - 18), (52, 150, 62), 1)

    # Smooth leaf edges
    mask_smooth = cv2.GaussianBlur(mask, (5, 5), 0)
    alpha = (mask_smooth / 255.0)[:, :, None]

    result = (leaf_layer * alpha + img * (1 - alpha)).astype(np.uint8)
    return result, mask


def make_apple_scab():
    img, mask = draw_leaf_base(shape_type="oval", base_color=(50, 142, 60))
    # Add dark velvety olive-brown scab spots
    scab_spots = [(90, 80, 16), (135, 110, 22), (105, 145, 18), (80, 130, 12), (140, 75, 14)]
    for sx, sy, r in scab_spots:
        # Chlorotic border
        cv2.circle(img, (sx, sy), r + 4, (45, 160, 130), -1)
        # Dark fungal scab
        cv2.circle(img, (sx, sy), r, (28, 48, 52), -1)
        # Texture
        for _ in range(12):
            rx = sx + np.random.randint(-r//2, r//2 + 1)
            ry = sy + np.random.randint(-r//2, r//2 + 1)
            cv2.circle(img, (rx, ry), 2, (15, 30, 35), -1)
    return img


def make_apple_cedar_rust():
    img, mask = draw_leaf_base(shape_type="oval", base_color=(45, 145, 55))
    # Bright orange/yellow rust lesions with reddish centers
    spots = [(85, 75, 15), (145, 95, 18), (110, 135, 20), (95, 165, 12), (130, 155, 14)]
    for sx, sy, r in spots:
        # Yellow bright halo
        cv2.circle(img, (sx, sy), r + 6, (30, 210, 245), -1)
        # Vibrant orange ring
        cv2.circle(img, (sx, sy), r, (15, 130, 235), -1)
        # Dark brown center
        cv2.circle(img, (sx, sy), max(2, r // 3), (25, 45, 110), -1)
    return img


def make_apple_healthy():
    img, mask = draw_leaf_base(shape_type="oval", base_color=(38, 148, 52))
    return img


def make_corn_common_rust():
    img, mask = draw_leaf_base(shape_type="elongate", base_color=(52, 150, 60))
    # Cinnamon-brown powdery elongated pustules
    np.random.seed(42)
    for _ in range(45):
        rx = np.random.randint(90, 135)
        ry = np.random.randint(45, 195)
        w = np.random.randint(3, 7)
        h = np.random.randint(6, 14)
        # Rusty orange halo
        cv2.ellipse(img, (rx, ry), (w + 2, h + 2), 0, 0, 360, (20, 140, 220), -1)
        # Deep cinnamon-brown pustule
        cv2.ellipse(img, (rx, ry), (w, h), 0, 0, 360, (25, 55, 135), -1)
    return img


def make_corn_northern_blight():
    img, mask = draw_leaf_base(shape_type="elongate", base_color=(48, 145, 58))
    # Long cigar-shaped tan to gray-green lesions
    cv2.ellipse(img, (110, 90), (14, 45), -5, 0, 360, (65, 115, 145), -1)
    cv2.ellipse(img, (110, 90), (10, 38), -5, 0, 360, (80, 128, 160), -1)
    cv2.ellipse(img, (120, 150), (12, 35), 8, 0, 360, (60, 110, 140), -1)
    return img


def make_corn_healthy():
    img, mask = draw_leaf_base(shape_type="elongate", base_color=(40, 152, 54))
    return img


def make_potato_early_blight():
    img, mask = draw_leaf_base(shape_type="oval", base_color=(48, 142, 55))
    # Dark brown target-board lesions with concentric rings
    lesions = [(90, 85, 24), (135, 130, 28), (95, 155, 16)]
    for lx, ly, max_r in lesions:
        # Yellow chlorotic halo
        cv2.circle(img, (lx, ly), max_r + 5, (40, 190, 210), -1)
        # Concentric dark rings
        for r in range(max_r, 4, -4):
            color = (30, 50, 85) if (r // 4) % 2 == 0 else (45, 75, 115)
            cv2.circle(img, (lx, ly), r, color, -1)
    return img


def make_potato_late_blight():
    img, mask = draw_leaf_base(shape_type="oval", base_color=(45, 140, 52))
    # Water-soaked irregular greasy dark blotches
    cv2.ellipse(img, (130, 80), (32, 22), 25, 0, 360, (35, 55, 65), -1)
    cv2.ellipse(img, (85, 130), (28, 38), -15, 0, 360, (30, 48, 58), -1)
    # White downy mildew margin on border
    cv2.ellipse(img, (85, 130), (29, 39), -15, 0, 360, (190, 210, 215), 2)
    return img


def make_potato_healthy():
    img, mask = draw_leaf_base(shape_type="oval", base_color=(36, 148, 48))
    return img


def make_tomato_early_blight():
    img, mask = draw_leaf_base(shape_type="serrated", base_color=(46, 140, 50))
    # Target board concentric necrotic rings with wide yellow halo
    cv2.circle(img, (100, 100), 28, (45, 195, 215), -1)  # Yellow halo
    for r in [22, 17, 12, 7]:
        cv2.circle(img, (100, 100), r, (28, 45, 80) if r % 2 == 0 else (40, 65, 110), -1)
    cv2.circle(img, (135, 145), 18, (45, 195, 215), -1)
    cv2.circle(img, (135, 145), 14, (30, 50, 90), -1)
    return img


def make_tomato_bacterial_spot():
    img, mask = draw_leaf_base(shape_type="serrated", base_color=(42, 138, 48))
    # Small circular dark brown spots with yellow halos
    np.random.seed(101)
    for _ in range(25):
        bx = np.random.randint(80, 145)
        by = np.random.randint(60, 160)
        cv2.circle(img, (bx, by), 5, (40, 195, 210), -1)  # Halo
        cv2.circle(img, (bx, by), 3, (20, 35, 45), -1)   # Bacterial black spot
    return img


def make_tomato_healthy():
    img, mask = draw_leaf_base(shape_type="serrated", base_color=(34, 146, 45))
    return img


SAMPLES = [
    ("apple_scab.jpg", make_apple_scab, "Apple", "Apple Scab"),
    ("apple_cedar_rust.jpg", make_apple_cedar_rust, "Apple", "Cedar Apple Rust"),
    ("apple_healthy.jpg", make_apple_healthy, "Apple", "Healthy"),
    ("corn_common_rust.jpg", make_corn_common_rust, "Corn", "Common Rust"),
    ("corn_northern_blight.jpg", make_corn_northern_blight, "Corn", "Northern Leaf Blight"),
    ("corn_healthy.jpg", make_corn_healthy, "Corn", "Healthy"),
    ("potato_early_blight.jpg", make_potato_early_blight, "Potato", "Early Blight"),
    ("potato_late_blight.jpg", make_potato_late_blight, "Potato", "Late Blight"),
    ("potato_healthy.jpg", make_potato_healthy, "Potato", "Healthy"),
    ("tomato_early_blight.jpg", make_tomato_early_blight, "Tomato", "Early Blight"),
    ("tomato_bacterial_spot.jpg", make_tomato_bacterial_spot, "Tomato", "Bacterial Spot"),
    ("tomato_healthy.jpg", make_tomato_healthy, "Tomato", "Healthy"),
]


def generate_all_samples():
    sample_catalog = []
    for filename, fn, crop, disease in SAMPLES:
        out_path = os.path.join(OUT_DIR, filename)
        img = fn()
        cv2.imwrite(out_path, img)
        sample_catalog.append({
            "id": filename.replace(".jpg", ""),
            "filename": filename,
            "crop": crop,
            "disease": disease,
            "class_name": f"{crop} - {disease}",
            "relative_url": f"/api/sample-images/{filename}"
        })
        print(f"Generated sample: {filename} ({crop} - {disease})")

    return sample_catalog


if __name__ == "__main__":
    catalog = generate_all_samples()
    print(f"Generated {len(catalog)} representative leaf samples.")
