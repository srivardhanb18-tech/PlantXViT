"""
SHAP (SHapley Additive exPlanations) for PlantXViT Crop Disease Diagnosis
Generates feature attributions highlighting positive (disease-indicating) and
negative (healthy-indicating) visual cues across the leaf surface.
"""

import torch
import torch.nn.functional as F
import numpy as np
import cv2
from PIL import Image
import base64
import io
import matplotlib.cm as cm
from skimage.segmentation import slic


class PlantSHAPExplainer:
    """
    Shapley additive feature attribution generator optimized for leaf diagnosis.
    Uses superpixel partition perturbation to compute Shapley values efficiently.
    """
    def __init__(self, model, n_segments: int = 50, n_permutations: int = 80):
        self.model = model
        self.model.eval()
        self.n_segments = n_segments
        self.n_permutations = n_permutations

    def _predict(self, tensor_batch: torch.Tensor) -> np.ndarray:
        device = next(self.model.parameters()).device
        tensor_batch = tensor_batch.to(device)
        with torch.no_grad():
            logits = self.model(tensor_batch)
            probs = F.softmax(logits, dim=1).cpu().numpy()
        return probs

    def explain(self, img_rgb: np.ndarray, target_class: int = None) -> dict:
        """
        Compute Shapley values for the RGB leaf image.
        Returns base64 encoded divergence attribution map (Red = positive attribution, Blue = negative).
        """
        if (img_rgb.shape[0], img_rgb.shape[1]) != (224, 224):
            img_rgb = cv2.resize(img_rgb, (224, 224))

        # 1. Segment image into coherent superpixels
        segments = slic(img_rgb, n_segments=self.n_segments, compactness=10, sigma=1, start_label=0)
        num_sp = len(np.unique(segments))

        # Baseline blurred / background leaf image
        baseline = cv2.GaussianBlur(img_rgb, (21, 21), 0)

        # Baseline prediction
        mean = np.array([0.485, 0.456, 0.406], dtype=np.float32)
        std = np.array([0.229, 0.224, 0.225], dtype=np.float32)

        def to_tensor(img):
            norm = (img / 255.0 - mean) / std
            return torch.tensor(norm, dtype=torch.float32).permute(2, 0, 1).unsqueeze(0)

        full_pred = self._predict(to_tensor(img_rgb))[0]
        if target_class is None:
            target_class = int(np.argmax(full_pred))

        base_pred = self._predict(to_tensor(baseline))[0][target_class]
        target_score = full_pred[target_class]

        # 2. Perturbation sampling for Shapley value estimation
        # We sample binary coalition masks over superpixels
        shap_values = np.zeros(num_sp, dtype=np.float32)
        counts = np.zeros(num_sp, dtype=np.int32)

        # Batch evaluations for efficiency
        batch_size = 16
        coalitions = np.random.binomial(1, 0.5, size=(self.n_permutations, num_sp))
        
        for b_start in range(0, self.n_permutations, batch_size):
            b_end = min(b_start + batch_size, self.n_permutations)
            batch_tensors = []
            
            for k in range(b_start, b_end):
                mask = coalitions[k]
                perturbed = baseline.copy()
                active_sp = np.where(mask == 1)[0]
                active_pixels = np.isin(segments, active_sp)
                perturbed[active_pixels] = img_rgb[active_pixels]
                
                norm_p = (perturbed / 255.0 - mean) / std
                batch_tensors.append(torch.tensor(norm_p, dtype=torch.float32).permute(2, 0, 1))

            batch_stack = torch.stack(batch_tensors)
            batch_preds = self._predict(batch_stack)[:, target_class]

            for idx, k in enumerate(range(b_start, b_end)):
                delta = batch_preds[idx] - base_pred
                for sp_i in range(num_sp):
                    if coalitions[k, sp_i] == 1:
                        shap_values[sp_i] += delta
                        counts[sp_i] += 1

        # Normalize Shapley values
        counts = np.maximum(counts, 1)
        shap_values = shap_values / counts

        # Map back to 2D image
        shap_map = np.zeros((224, 224), dtype=np.float32)
        for sp_i in range(num_sp):
            shap_map[segments == sp_i] = shap_values[sp_i]

        # Smooth map
        shap_map_smooth = cv2.GaussianBlur(shap_map, (15, 15), 0)

        # Normalize around zero for coolwarm / seismic colormap
        max_abs = max(float(np.abs(shap_map_smooth).max()), 1e-5)
        norm_shap = shap_map_smooth / max_abs  # range [-1, 1]

        # Convert to colormap (0.0 = Blue, 0.5 = White, 1.0 = Red)
        colormap_vals = (norm_shap + 1.0) / 2.0  # range [0, 1]
        colored = cm.coolwarm(colormap_vals)[:, :, :3]  # RGB in [0, 1]
        colored_uint8 = np.uint8(colored * 255.0)

        # Blend with original leaf image
        alpha = 0.5
        blended = np.float32(img_rgb) * (1 - alpha) + np.float32(colored_uint8) * alpha
        blended_uint8 = np.uint8(np.clip(blended, 0, 255))

        def to_b64(arr):
            pil = Image.fromarray(arr)
            buf = io.BytesIO()
            pil.save(buf, format="PNG")
            return base64.b64encode(buf.getvalue()).decode("utf-8")

        return {
            "shap_heatmap_base64": to_b64(colored_uint8),
            "shap_overlay_base64": to_b64(blended_uint8),
            "target_class": int(target_class),
            "confidence": float(target_score),
            "max_importance": float(max_abs)
        }
