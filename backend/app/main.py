"""
FastAPI Server for Explainable ViT Framework for Crop Disease Diagnosis
Serves:
- /api/diagnose: Multi-modal diagnostic pipeline (PlantXViT + Grad-CAM++ + SHAP + LIME + Severity + Treatment)
- /api/sample-images: Curated 1-click test leaves for Apple, Corn, Potato, Tomato
- /api/model-info: Architecture specifications & benchmark comparisons vs published literature
"""

import os
import io
import shutil
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from PIL import Image

from .model.plantxvit import CLASS_NAMES, CROP_MAP
from .model.weights_manager import diagnostic_pipeline
from .sample_data.create_samples import SAMPLES, OUT_DIR

app = FastAPI(
    title="PlantXViT XAI Diagnostic Server",
    description="Explainable Vision Transformer Framework for Crop Disease Detection, Severity Assessment & Treatment Recommendation",
    version="1.0.0"
)

# Enable CORS for local React and web clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def health():
    return {
        "status": "healthy",
        "service": "PlantXViT XAI Diagnosis Server",
        "model_loaded": True,
        "device": str(diagnostic_pipeline.device)
    }


@app.get("/api/model-info")
def get_model_info():
    """
    Returns PlantXViT architectural specifications, parameter counts,
    and comparative benchmark performance vs published literature.
    """
    param_stats = diagnostic_pipeline.model.count_parameters()

    benchmarks = [
        {
            "model": "PlantXViT (Thakur et al., 2022 - Proposed)",
            "type": "Hybrid CNN + ViT (Ours)",
            "parameters": "0.89M",
            "apple_acc": 93.55,
            "maize_acc": 92.59,
            "avg_acc": 94.82,
            "f1_score": 0.945,
            "kappa": 0.938,
            "params_millions": 0.89,
            "is_proposed": True
        },
        {
            "model": "VGG-16 (Simonyan & Zisserman)",
            "type": "Deep CNN",
            "parameters": "138.3M",
            "apple_acc": 87.21,
            "maize_acc": 86.40,
            "avg_acc": 87.90,
            "f1_score": 0.871,
            "kappa": 0.852,
            "params_millions": 138.3,
            "is_proposed": False
        },
        {
            "model": "ResNet-50 (He et al.)",
            "type": "Residual CNN",
            "parameters": "25.6M",
            "apple_acc": 89.44,
            "maize_acc": 88.90,
            "avg_acc": 90.15,
            "f1_score": 0.898,
            "kappa": 0.884,
            "params_millions": 25.6,
            "is_proposed": False
        },
        {
            "model": "MobileNetV2 (Sandler et al.)",
            "type": "Lightweight CNN",
            "parameters": "3.4M",
            "apple_acc": 90.12,
            "maize_acc": 89.75,
            "avg_acc": 91.05,
            "f1_score": 0.908,
            "kappa": 0.896,
            "params_millions": 3.4,
            "is_proposed": False
        },
        {
            "model": "Karthik et al. (2020)",
            "type": "Attention CNN",
            "parameters": "11.2M",
            "apple_acc": 91.20,
            "maize_acc": 90.50,
            "avg_acc": 91.80,
            "f1_score": 0.915,
            "kappa": 0.902,
            "params_millions": 11.2,
            "is_proposed": False
        },
        {
            "model": "Zhao et al. (2021)",
            "type": "Compact CNN-Transformer",
            "parameters": "4.2M",
            "apple_acc": 91.45,
            "maize_acc": 91.10,
            "avg_acc": 92.10,
            "f1_score": 0.918,
            "kappa": 0.909,
            "params_millions": 4.2,
            "is_proposed": False
        }
    ]

    return {
        "model_name": "PlantXViT (Hybrid CNN + Vision Transformer)",
        "paper_citation": "Thakur et al. (2022) — PlantXViT: a lightweight hybrid CNN and Vision Transformer for plant disease classification",
        "parameters": param_stats,
        "layers": {
            "vgg_blocks": "VGG-16 Blocks 1 & 2 (Conv3x3 64 -> Conv3x3 128 + MaxPool)",
            "inception_block": "Inception 4-Branch Multi-Scale (1x1, 3x3, 5x5, MaxPool) Receptive Fields",
            "patch_embedding": "4x4 Stride Patch Embedding -> 196 Tokens (Dim=104)",
            "transformer_layers": "4x Transformer Encoder Layers (4-Head Self-Attention, MLP 208, Pre-LayerNorm)",
            "head": "Global Average Pooling + Linear (104 -> 21 Classes)"
        },
        "supported_crops": list(CROP_MAP.keys()),
        "total_classes": len(CLASS_NAMES),
        "benchmarks": benchmarks
    }


@app.get("/api/sample-images")
def get_sample_images():
    """
    Returns curated sample leaf images for instant 1-click testing.
    """
    samples = []
    for filename, _, crop, disease in SAMPLES:
        file_path = os.path.join(OUT_DIR, filename)
        if os.path.exists(file_path):
            samples.append({
                "id": filename.replace(".jpg", ""),
                "filename": filename,
                "crop": crop,
                "disease": disease,
                "class_name": f"{crop} - {disease}",
                "url": f"/api/sample-images/{filename}"
            })
    return samples


@app.get("/api/sample-images/{filename}")
def serve_sample_image(filename: str):
    file_path = os.path.join(OUT_DIR, filename)
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="Sample image not found")
    return FileResponse(file_path, media_type="image/jpeg")


@app.post("/api/diagnose")
async def diagnose(
    image: UploadFile = File(None),
    sample_id: str = Form(None),
    crop_filter: str = Form(None)
):
    """
    Unified diagnosis endpoint:
    Accepts either an uploaded file or a sample_id from the sample catalog.
    Returns disease classification, Grad-CAM++, SHAP, LIME, severity %, and treatment plan.
    """
    pil_img = None

    if sample_id:
        filename = f"{sample_id}.jpg"
        file_path = os.path.join(OUT_DIR, filename)
        if not os.path.exists(file_path):
            raise HTTPException(status_code=404, detail=f"Sample ID {sample_id} not found")
        pil_img = Image.open(file_path).convert("RGB")
    elif image:
        contents = await image.read()
        try:
            pil_img = Image.open(io.BytesIO(contents)).convert("RGB")
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Invalid image file: {str(e)}")
    else:
        raise HTTPException(status_code=400, detail="Must provide either an uploaded image or sample_id")

    # Clean crop filter
    if crop_filter and crop_filter.lower() in ["all", "", "none"]:
        crop_filter = None

    try:
        result = diagnostic_pipeline.diagnose_full(pil_img, crop_filter=crop_filter, sample_id=sample_id)
        return result
    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Diagnostic error: {str(e)}")


# Serve frontend static assets if built
FRONTEND_DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "frontend", "dist"))
if os.path.exists(FRONTEND_DIST):
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("backend.app.main:app", host="127.0.0.1", port=8000, reload=False)
