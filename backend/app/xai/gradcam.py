"""
Grad-CAM++ Implementation for PlantXViT Crop Disease Diagnosis
Generates high-resolution class-discriminative localization maps highlighting
exact lesion regions that triggered the model's decision.
"""

import torch
import numpy as np
import cv2
from PIL import Image
import base64
import io


class PlantGradCAMPlusPlus:
    """
    Grad-CAM++ engine targeting convolutional feature maps of PlantXViT.
    """
    def __init__(self, model, target_layer=None):
        self.model = model
        self.model.eval()
        # Default to the inception block before patch embedding
        self.target_layer = target_layer if target_layer is not None else self.model.inception

        self.gradients = None
        self.activations = None
        self.hook_handles = []
        self._register_hooks()

    def _register_hooks(self):
        def forward_hook(module, input, output):
            self.activations = output

        def backward_hook(module, grad_in, grad_out):
            self.gradients = grad_out[0]

        h1 = self.target_layer.register_forward_hook(forward_hook)
        h2 = self.target_layer.register_full_backward_hook(backward_hook)
        self.hook_handles.extend([h1, h2])

    def generate(self, input_tensor: torch.Tensor, target_class: int = None) -> np.ndarray:
        """
        Generate Grad-CAM++ heatmap for input_tensor (1, 3, 224, 224).
        Returns normalized 2D numpy array [0, 1] of shape (224, 224).
        """
        self.model.zero_grad()
        output = self.model(input_tensor)

        if target_class is None:
            target_class = output.argmax(dim=1).item()

        score = output[0, target_class]
        score.backward(retain_graph=True)

        # Gradients: (1, C, H, W), Activations: (1, C, H, W)
        grads = self.gradients[0].detach()      # (C, H, W)
        acts = self.activations[0].detach()     # (C, H, W)

        # Grad-CAM++ formula: alpha_k = (grad^2) / (2*grad^2 + sum(A_k * grad^3))
        grads_power_2 = grads.pow(2)
        grads_power_3 = grads.pow(3)

        # Sum over spatial dimensions (H, W)
        sum_acts = acts.sum(dim=(1, 2), keepdim=True)
        aij = grads_power_2 / (2.0 * grads_power_2 + sum_acts * grads_power_3 + 1e-7)

        # ReLU on gradients * aij
        weights = (aij * torch.clamp(grads, min=0.0)).sum(dim=(1, 2))  # (C,)

        # Linear combination of feature maps weighted by alpha
        cam = torch.zeros(acts.shape[1:], dtype=torch.float32, device=acts.device)
        for i, w in enumerate(weights):
            cam += w * acts[i]

        cam = torch.clamp(cam, min=0.0)
        cam_np = cam.cpu().numpy()

        # Normalize to [0, 1]
        cam_min, cam_max = cam_np.min(), cam_np.max()
        if cam_max - cam_min > 1e-7:
            cam_np = (cam_np - cam_min) / (cam_max - cam_min)
        else:
            cam_np = np.zeros_like(cam_np)

        # Resize to 224x224
        cam_resized = cv2.resize(cam_np, (224, 224), interpolation=cv2.INTER_CUBIC)
        cam_resized = np.clip(cam_resized, 0.0, 1.0)
        return cam_resized

    def overlay(self, cam: np.ndarray, original_rgb: np.ndarray, colormap: int = cv2.COLORMAP_JET, alpha: float = 0.55) -> np.ndarray:
        """
        Overlay heatmap onto RGB leaf image.
        """
        heatmap_uint8 = np.uint8(255 * cam)
        heatmap_color = cv2.applyColorMap(heatmap_uint8, colormap)
        heatmap_rgb = cv2.cvtColor(heatmap_color, cv2.COLOR_BGR2RGB)

        blended = np.float32(heatmap_rgb) * alpha + np.float32(original_rgb) * (1.0 - alpha)
        blended = np.uint8(np.clip(blended, 0, 255))
        return blended

    def generate_base64(self, input_tensor: torch.Tensor, original_rgb: np.ndarray, target_class: int = None) -> dict:
        """
        Convenience wrapper returning base64 encoded PNGs of heatmap and blended overlay.
        """
        cam = self.generate(input_tensor, target_class)
        overlay_img = self.overlay(cam, original_rgb)
        heatmap_colored = cv2.applyColorMap(np.uint8(255 * cam), cv2.COLORMAP_JET)
        heatmap_rgb = cv2.cvtColor(heatmap_colored, cv2.COLOR_BGR2RGB)

        def to_b64(arr):
            pil = Image.fromarray(arr)
            buf = io.BytesIO()
            pil.save(buf, format="PNG")
            return base64.b64encode(buf.getvalue()).decode("utf-8")

        return {
            "cam_raw": cam.tolist(),
            "heatmap_base64": to_b64(heatmap_rgb),
            "overlay_base64": to_b64(overlay_img)
        }

    def close(self):
        for h in self.hook_handles:
            h.remove()
        self.hook_handles.clear()
