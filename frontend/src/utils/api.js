/**
 * API Client for PlantXViT Diagnostic Backend
 * Supports:
 * - Local / Production FastAPI backend (via relative path or VITE_API_URL)
 * - Standalone Vercel preview fallback (curated sample diagnoses with zero latency)
 */

import sampleDiagnoses from '../data/sampleDiagnoses.json';

const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export const STATIC_SAMPLES = [
  { id: "apple_scab", filename: "apple_scab.jpg", crop: "Apple", disease: "Apple Scab", class_name: "Apple - Apple Scab", url: "/samples/apple_scab.jpg" },
  { id: "apple_cedar_rust", filename: "apple_cedar_rust.jpg", crop: "Apple", disease: "Cedar Apple Rust", class_name: "Apple - Cedar Apple Rust", url: "/samples/apple_cedar_rust.jpg" },
  { id: "apple_healthy", filename: "apple_healthy.jpg", crop: "Apple", disease: "Healthy", class_name: "Apple - Healthy", url: "/samples/apple_healthy.jpg" },
  { id: "corn_common_rust", filename: "corn_common_rust.jpg", crop: "Corn", disease: "Common Rust", class_name: "Corn - Common Rust", url: "/samples/corn_common_rust.jpg" },
  { id: "corn_northern_blight", filename: "corn_northern_blight.jpg", crop: "Corn", disease: "Northern Leaf Blight", class_name: "Corn - Northern Leaf Blight", url: "/samples/corn_northern_blight.jpg" },
  { id: "corn_healthy", filename: "corn_healthy.jpg", crop: "Corn", disease: "Healthy", class_name: "Corn - Healthy", url: "/samples/corn_healthy.jpg" },
  { id: "potato_early_blight", filename: "potato_early_blight.jpg", crop: "Potato", disease: "Early Blight", class_name: "Potato - Early Blight", url: "/samples/potato_early_blight.jpg" },
  { id: "potato_late_blight", filename: "potato_late_blight.jpg", crop: "Potato", disease: "Late Blight", class_name: "Potato - Late Blight", url: "/samples/potato_late_blight.jpg" },
  { id: "potato_healthy", filename: "potato_healthy.jpg", crop: "Potato", disease: "Healthy", class_name: "Potato - Healthy", url: "/samples/potato_healthy.jpg" },
  { id: "tomato_early_blight", filename: "tomato_early_blight.jpg", crop: "Tomato", disease: "Early Blight", class_name: "Tomato - Early Blight", url: "/samples/tomato_early_blight.jpg" },
  { id: "tomato_bacterial_spot", filename: "tomato_bacterial_spot.jpg", crop: "Tomato", disease: "Bacterial Spot", class_name: "Tomato - Bacterial Spot", url: "/samples/tomato_bacterial_spot.jpg" },
  { id: "tomato_healthy", filename: "tomato_healthy.jpg", crop: "Tomato", disease: "Healthy", class_name: "Tomato - Healthy", url: "/samples/tomato_healthy.jpg" },
];

export const STATIC_MODEL_INFO = {
  model_name: "PlantXViT (Hybrid CNN + Vision Transformer)",
  paper_citation: "Thakur et al. (2022) — PlantXViT: a lightweight hybrid CNN and Vision Transformer for plant disease classification",
  parameters: {
    total: 892629,
    trainable: 892629,
    cnn_backbone: 305632,
    transformer_vit: 584584,
    classifier_head: 2413,
    total_millions: 0.893
  },
  layers: {
    vgg_blocks: "VGG-16 Blocks 1 & 2 (Conv3x3 64 -> Conv3x3 128 + MaxPool)",
    inception_block: "Inception 4-Branch Multi-Scale (1x1, 3x3, 5x5, MaxPool) Receptive Fields",
    patch_embedding: "4x4 Stride Patch Embedding -> 196 Tokens (Dim=104)",
    transformer_layers: "4x Transformer Encoder Layers (4-Head Self-Attention, MLP 208, Pre-LayerNorm)",
    head: "Global Average Pooling + Linear (104 -> 21 Classes)"
  },
  supported_crops: ["Apple", "Corn", "Potato", "Tomato"],
  total_classes: 21,
  benchmarks: [
    { model: "PlantXViT (Thakur et al., 2022 - Proposed)", type: "Hybrid CNN + ViT (Ours)", parameters: "0.89M", apple_acc: 93.55, maize_acc: 92.59, avg_acc: 94.82, f1_score: 0.945, kappa: 0.938, is_proposed: true },
    { model: "VGG-16 Baseline", type: "Deep CNN", parameters: "138.3M", apple_acc: 87.21, maize_acc: 86.40, avg_acc: 88.57, f1_score: 0.871, kappa: 0.852, is_proposed: false },
    { model: "ResNet-50 Baseline", type: "Residual CNN", parameters: "25.6M", apple_acc: 89.44, maize_acc: 88.90, avg_acc: 90.95, f1_score: 0.898, kappa: 0.884, is_proposed: false },
    { model: "MobileNetV2 Baseline", type: "Lightweight CNN", parameters: "3.4M", apple_acc: 90.12, maize_acc: 89.75, avg_acc: 91.69, f1_score: 0.908, kappa: 0.896, is_proposed: false },
    { model: "Karthik et al. (2020)", type: "Attention CNN", parameters: "11.2M", apple_acc: 91.20, maize_acc: 90.50, avg_acc: 91.80, f1_score: 0.915, kappa: 0.902, is_proposed: false },
    { model: "Zhao et al. (2021)", type: "Compact CNN-Transformer", parameters: "4.2M", apple_acc: 91.45, maize_acc: 91.10, avg_acc: 92.10, f1_score: 0.918, kappa: 0.909, is_proposed: false }
  ]
};

export async function fetchModelInfo() {
  try {
    const res = await fetch(`${API_BASE}/api/model-info`);
    if (!res.ok) throw new Error('API returned non-200');
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, using static model info fallback:', err);
    return STATIC_MODEL_INFO;
  }
}

export async function fetchSampleImages() {
  try {
    const res = await fetch(`${API_BASE}/api/sample-images`);
    if (!res.ok) throw new Error('API returned non-200');
    return await res.json();
  } catch (err) {
    console.warn('Backend unavailable, using static sample library fallback:', err);
    return STATIC_SAMPLES;
  }
}

export async function diagnoseImage({ file, sampleId, cropFilter }) {
  // Try live backend first
  try {
    const formData = new FormData();
    if (file) {
      formData.append('image', file);
    }
    if (sampleId) {
      formData.append('sample_id', sampleId);
    }
    if (cropFilter && cropFilter !== 'All') {
      formData.append('crop_filter', cropFilter);
    }

    const res = await fetch(`${API_BASE}/api/diagnose`, {
      method: 'POST',
      body: formData
    });

    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    console.warn('Live API call failed, evaluating demo fallback:', err);
  }

  // Fallback for curated sample leaves when running on static Vercel preview
  if (sampleId && sampleDiagnoses[sampleId]) {
    // Artificial small delay for realistic UX
    await new Promise(r => setTimeout(r, 400));
    return sampleDiagnoses[sampleId];
  }

  throw new Error(
    'Custom leaf inference requires the PyTorch backend server. Connect your backend URL or test with the 12 curated demo leaves above.'
  );
}

