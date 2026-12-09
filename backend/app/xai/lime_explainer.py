"""
LIME (Local Interpretable Model-agnostic Explanations) for PlantXViT
Segments the leaf into interpretable superpixels and highlights the top features
driving the classification decision.
"""

import torch
import torch.nn.functional as F
import numpy as np
import cv2
from PIL import Image
import base64
import io
from lime import lime_image
from skimage.segmentation import mark_boundaries


class PlantLIMEExplainer:
    """
    Superpixel-based LIME explainer tailored for real-time agricultural leaf diagnosis.
    """
    def __init__(self, model, num_samples: int = 150):
        self.model = model
        self.model.eval()
        self.num_samples = num_samples
        self.explainer = lime_image.LimeImageExplainer()

    def _batch_predict(self, images: np.ndarray) -> np.ndarray:
        """
        Batch prediction function for LIME:
        images: shape (N, 224, 224, 3) in range [0, 255] or [0, 1].
        """
        if images.max() > 1.0:
            images = images / 255.0

        # Normalization with ImageNet mean and std
        mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
        std = np.array([0.229, 0.224, 0.225], dtype=np.float32)
        norm_images = (images - mean) / std

        # Transpose to (N, 3, 224, 224)
        tensor = torch.tensor(norm_images, dtype=torch.float32).permute(0, 3, 1, 2)
        device = next(self.model.parameters()).device
        tensor = tensor.to(device)

        with torch.no_grad():
            logits = self.model(tensor)
            probs = F.softmax(logits, dim=1).cpu().numpy()

        return probs

    def explain(self, img_rgb: np.ndarray, target_class: int = None, num_features: int = 6) -> dict:
        """
        Explain an RGB image (224, 224, 3) using LIME.
        Returns base64 encoded visualization with highlighted superpixels.
        """
        if (img_rgb.shape[0], img_rgb.shape[1]) != (224, 224):
            img_rgb = cv2.resize(img_rgb, (224, 224))

        # Run LIME instance explanation targeting the requested label
        target_labels = [target_class] if target_class is not None else [0]
        explanation = self.explainer.explain_instance(
            img_rgb.astype(np.double),
            self._batch_predict,
            labels=target_labels,
            top_labels=3,
            hide_color=0,
            num_samples=self.num_samples,
            random_seed=42
        )

        # Pick valid label from explanation
        if target_class is not None and target_class in explanation.local_exp:
            active_label = target_class
        elif explanation.top_labels and len(explanation.top_labels) > 0:
            active_label = explanation.top_labels[0]
        else:
            active_label = list(explanation.local_exp.keys())[0]

        # Get image and mask of top positive superpixels
        temp, mask = explanation.get_image_and_mask(
            active_label,
            positive_only=True,
            num_features=num_features,
            hide_rest=False
        )

        # Mark crisp neon-green boundaries around positive superpixels
        marked = mark_boundaries(temp / 255.0, mask, color=(0.1, 0.95, 0.3), outline_color=(0, 0, 0), mode='thick')
        marked_uint8 = np.uint8(np.clip(marked * 255.0, 0, 255))

        # Also create a transparent positive mask overlay
        overlay = img_rgb.copy()
        color_tint = np.array([16, 185, 129], dtype=np.uint8)  # Emerald
        alpha = 0.4
        overlay[mask > 0] = cv2.addWeighted(
            img_rgb[mask > 0], 1 - alpha, np.tile(color_tint, (np.sum(mask > 0), 1)), alpha, 0
        )
        # Add boundaries
        overlay_marked = mark_boundaries(overlay / 255.0, mask, color=(0.95, 0.77, 0.05), mode='thick')
        overlay_uint8 = np.uint8(np.clip(overlay_marked * 255.0, 0, 255))

        def to_b64(arr):
            pil = Image.fromarray(arr)
            buf = io.BytesIO()
            pil.save(buf, format="PNG")
            return base64.b64encode(buf.getvalue()).decode("utf-8")

        return {
            "marked_base64": to_b64(marked_uint8),
            "overlay_base64": to_b64(overlay_uint8),
            "top_label": int(target_class),
            "num_superpixels": int(len(np.unique(explanation.segments)))
        }
