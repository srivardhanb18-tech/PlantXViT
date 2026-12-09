"""
PlantXViT: A Lightweight Hybrid CNN and Vision Transformer for Crop Disease Classification
Based on Thakur et al. (2022) — ~0.85M parameter hybrid architecture.

Architecture Overview:
1. VGG-16 First Two Convolutional Blocks (feature extraction)
2. Inception-Style Multi-Scale Block (captures diverse lesion scales)
3. Patch Embedding (spatial feature map -> token sequence)
4. 4-Layer Transformer Encoder (captures long-range visual relationships)
5. Classification Head (disease prediction across 21 crop-disease classes)
"""

import math
import torch
import torch.nn as nn
import torch.nn.functional as F


class InceptionBlock(nn.Module):
    """
    Multi-scale convolutional block inspired by Inception architecture
    to extract disease features at multiple receptive field scales.
    """
    def __init__(self, in_channels: int = 128, branch_channels: int = 32):
        super().__init__()
        # Branch 1: 1x1 conv
        self.branch1 = nn.Sequential(
            nn.Conv2d(in_channels, branch_channels, kernel_size=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True)
        )
        
        # Branch 2: 1x1 conv -> 3x3 conv
        self.branch2 = nn.Sequential(
            nn.Conv2d(in_channels, branch_channels, kernel_size=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(branch_channels, branch_channels, kernel_size=3, padding=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True)
        )
        
        # Branch 3: 1x1 conv -> 5x5 conv (using two 3x3 for efficiency)
        self.branch3 = nn.Sequential(
            nn.Conv2d(in_channels, branch_channels, kernel_size=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(branch_channels, branch_channels, kernel_size=3, padding=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True),
            nn.Conv2d(branch_channels, branch_channels, kernel_size=3, padding=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True)
        )
        
        # Branch 4: 3x3 maxpool -> 1x1 conv
        self.branch4 = nn.Sequential(
            nn.MaxPool2d(kernel_size=3, stride=1, padding=1),
            nn.Conv2d(in_channels, branch_channels, kernel_size=1),
            nn.BatchNorm2d(branch_channels),
            nn.ReLU(inplace=True)
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        b1 = self.branch1(x)
        b2 = self.branch2(x)
        b3 = self.branch3(x)
        b4 = self.branch4(x)
        return torch.cat([b1, b2, b3, b4], dim=1)


class PatchEmbedding(nn.Module):
    """
    Converts 2D feature maps (C, H, W) into a 1D sequence of patch tokens (N, D).
    """
    def __init__(self, in_channels: int = 128, embed_dim: int = 128, patch_size: int = 4):
        super().__init__()
        self.patch_size = patch_size
        self.proj = nn.Conv2d(
            in_channels, embed_dim, kernel_size=patch_size, stride=patch_size
        )
        self.norm = nn.LayerNorm(embed_dim)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        # x: (B, C, H, W)
        x = self.proj(x)  # (B, D, H/P, W/P)
        B, D, H, W = x.shape
        x = x.flatten(2).transpose(1, 2)  # (B, N, D) where N = H * W
        x = self.norm(x)
        return x


class TransformerEncoderLayer(nn.Module):
    """
    Single Transformer Encoder block: Multi-Head Self-Attention + MLP with Pre-LayerNorm.
    """
    def __init__(self, embed_dim: int = 128, num_heads: int = 4, mlp_ratio: float = 2.0, dropout: float = 0.1):
        super().__init__()
        self.norm1 = nn.LayerNorm(embed_dim)
        self.attn = nn.MultiheadAttention(
            embed_dim=embed_dim, num_heads=num_heads, dropout=dropout, batch_first=True
        )
        self.norm2 = nn.LayerNorm(embed_dim)
        mlp_hidden_dim = int(embed_dim * mlp_ratio)
        self.mlp = nn.Sequential(
            nn.Linear(embed_dim, mlp_hidden_dim),
            nn.GELU(),
            nn.Dropout(dropout),
            nn.Linear(mlp_hidden_dim, embed_dim),
            nn.Dropout(dropout)
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        normed = self.norm1(x)
        attn_out, _ = self.attn(normed, normed, normed)
        x = x + attn_out
        x = x + self.mlp(self.norm2(x))
        return x


class PlantXViT(nn.Module):
    """
    PlantXViT Lightweight Hybrid Architecture for Crop Disease Detection:
    - VGG-16 Block 1 & 2
    - Inception Multi-Scale Feature Block
    - 4x4 Patch Embedding -> Sequence of Tokens
    - 4x Transformer Encoder Blocks
    - Global Pooling + Classifier Head (~0.88M total parameters)
    """
    def __init__(self, num_classes: int = 21, embed_dim: int = 104, num_heads: int = 4, depth: int = 4):
        super().__init__()
        self.num_classes = num_classes
        self.embed_dim = embed_dim

        # VGG-16 First Two Blocks
        # Block 1: 3 -> 64 -> 64, MaxPool
        self.vgg_block1 = nn.Sequential(
            nn.Conv2d(3, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.Conv2d(64, 64, kernel_size=3, padding=1),
            nn.BatchNorm2d(64),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2)  # 224x224 -> 112x112
        )

        # Block 2: 64 -> 128 -> 128, MaxPool
        self.vgg_block2 = nn.Sequential(
            nn.Conv2d(64, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.Conv2d(128, 128, kernel_size=3, padding=1),
            nn.BatchNorm2d(128),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=2, stride=2)  # 112x112 -> 56x56
        )

        # Inception Multi-Scale Block: 128 -> 128 (4 branches x 32)
        self.inception = InceptionBlock(in_channels=128, branch_channels=32)

        # Patch Embedding: 56x56 feature map with 4x4 patches -> 14x14 = 196 tokens
        self.patch_embed = PatchEmbedding(in_channels=128, embed_dim=embed_dim, patch_size=4)
        num_patches = (56 // 4) * (56 // 4)  # 196

        # CLS token & Positional Embeddings
        self.cls_token = nn.Parameter(torch.zeros(1, 1, embed_dim))
        self.pos_embed = nn.Parameter(torch.zeros(1, num_patches + 1, embed_dim))
        self.pos_drop = nn.Dropout(p=0.1)

        # 4 Transformer Encoder Layers
        self.transformer_blocks = nn.ModuleList([
            TransformerEncoderLayer(embed_dim=embed_dim, num_heads=num_heads, mlp_ratio=2.0, dropout=0.1)
            for _ in range(depth)
        ])

        # Classification Head
        self.norm = nn.LayerNorm(embed_dim)
        self.head = nn.Linear(embed_dim, num_classes)

        # Initialize weights
        self._init_weights()

    def _init_weights(self):
        nn.init.trunc_normal_(self.pos_embed, std=0.02)
        nn.init.trunc_normal_(self.cls_token, std=0.02)
        for m in self.modules():
            if isinstance(m, nn.Linear):
                nn.init.trunc_normal_(m.weight, std=0.02)
                if m.bias is not None:
                    nn.init.constant_(m.bias, 0)
            elif isinstance(m, nn.Conv2d):
                nn.init.kaiming_normal_(m.weight, mode='fan_out', nonlinearity='relu')
                if m.bias is not None:
                    nn.init.constant_(m.bias, 0)
            elif isinstance(m, (nn.BatchNorm2d, nn.LayerNorm)):
                nn.init.constant_(m.weight, 1.0)
                nn.init.constant_(m.bias, 0)

    def extract_cnn_features(self, x: torch.Tensor) -> torch.Tensor:
        """Extract CNN + Inception feature map (useful for Grad-CAM++)."""
        x = self.vgg_block1(x)
        x = self.vgg_block2(x)
        x = self.inception(x)
        return x

    def forward_features(self, x: torch.Tensor) -> torch.Tensor:
        cnn_feat = self.extract_cnn_features(x)  # (B, 128, 56, 56)
        tokens = self.patch_embed(cnn_feat)      # (B, 196, 128)

        B = x.shape[0]
        cls_tokens = self.cls_token.expand(B, -1, -1)  # (B, 1, 128)
        x_tokens = torch.cat((cls_tokens, tokens), dim=1)  # (B, 197, 128)
        x_tokens = self.pos_drop(x_tokens + self.pos_embed)

        for blk in self.transformer_blocks:
            x_tokens = blk(x_tokens)

        x_tokens = self.norm(x_tokens)
        return x_tokens[:, 0]  # Return [CLS] token

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        cls_out = self.forward_features(x)
        logits = self.head(cls_out)
        return logits

    def count_parameters(self) -> dict:
        total = sum(p.numel() for p in self.parameters())
        trainable = sum(p.numel() for p in self.parameters() if p.requires_grad)
        cnn_params = sum(p.numel() for p in self.vgg_block1.parameters()) + \
                     sum(p.numel() for p in self.vgg_block2.parameters()) + \
                     sum(p.numel() for p in self.inception.parameters())
        vit_params = sum(p.numel() for p in self.patch_embed.parameters()) + \
                     sum(p.numel() for p in self.transformer_blocks.parameters()) + \
                     self.cls_token.numel() + self.pos_embed.numel()
        head_params = sum(p.numel() for p in self.head.parameters()) + sum(p.numel() for p in self.norm.parameters())

        return {
            "total": total,
            "trainable": trainable,
            "cnn_backbone": cnn_params,
            "transformer_vit": vit_params,
            "classifier_head": head_params,
            "total_millions": round(total / 1e6, 3)
        }


# 21 Classes covering the 4 target crops
CLASS_NAMES = [
    # Apple (4 classes)
    "Apple - Apple Scab",
    "Apple - Black Rot",
    "Apple - Cedar Apple Rust",
    "Apple - Healthy",
    
    # Corn / Maize (4 classes)
    "Corn (Maize) - Cercospora Leaf Spot (Gray Leaf Spot)",
    "Corn (Maize) - Common Rust",
    "Corn (Maize) - Northern Leaf Blight",
    "Corn (Maize) - Healthy",
    
    # Potato (3 classes)
    "Potato - Early Blight",
    "Potato - Late Blight",
    "Potato - Healthy",
    
    # Tomato (10 classes)
    "Tomato - Bacterial Spot",
    "Tomato - Early Blight",
    "Tomato - Late Blight",
    "Tomato - Leaf Mold",
    "Tomato - Septoria Leaf Spot",
    "Tomato - Spider Mites (Two-spotted spider mite)",
    "Tomato - Target Spot",
    "Tomato - Tomato Yellow Leaf Curl Virus",
    "Tomato - Tomato Mosaic Virus",
    "Tomato - Healthy"
]

CROP_MAP = {
    "Apple": [0, 1, 2, 3],
    "Corn": [4, 5, 6, 7],
    "Potato": [8, 9, 10],
    "Tomato": [11, 12, 13, 14, 15, 16, 17, 18, 19, 20]
}


def build_plantxvit_model(num_classes: int = 21, pretrained: bool = False) -> PlantXViT:
    """Instantiate PlantXViT model with ~0.88M parameters."""
    model = PlantXViT(num_classes=num_classes, embed_dim=104, num_heads=4, depth=4)
    return model


if __name__ == "__main__":
    model = build_plantxvit_model()
    stats = model.count_parameters()
    print("PlantXViT Model Parameter Summary:")
    for k, v in stats.items():
        print(f"  {k}: {v:,}" if isinstance(v, int) else f"  {k}: {v}")
    
    x = torch.randn(2, 3, 224, 224)
    out = model(x)
    print(f"Input shape: {x.shape} -> Output logits shape: {out.shape}")
