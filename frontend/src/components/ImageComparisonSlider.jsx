import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Sliders, Flame, Target, Eye, Sparkles } from 'lucide-react';

export default function ImageComparisonSlider({
  originalImgUrl,
  gradcamOverlayUrl,
  lesionOverlayUrl,
  shapOverlayUrl
}) {
  const [sliderPos, setSliderPos] = useState(50); // percentage 0 to 100
  const [revealLayer, setRevealLayer] = useState('gradcam'); // 'gradcam', 'lesion', 'shap'
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  // Pick active underlying overlay image
  const getRevealedImage = () => {
    switch (revealLayer) {
      case 'lesion':
        return lesionOverlayUrl;
      case 'shap':
        return shapOverlayUrl;
      case 'gradcam':
      default:
        return gradcamOverlayUrl;
    }
  };

  const revealedSrc = getRevealedImage();

  // Mouse & Touch position handler
  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const width = rect.width;
    const newPos = Math.max(0, Math.min(100, (x / width) * 100));
    setSliderPos(newPos);
  }, []);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (isDragging) handleMove(e.clientX);
    };
    const onMouseUp = () => setIsDragging(false);
    const onTouchMove = (e) => {
      if (isDragging && e.touches[0]) handleMove(e.touches[0].clientX);
    };

    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove);
      window.addEventListener('touchend', onMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onMouseUp);
    };
  }, [isDragging, handleMove]);

  return (
    <div className="clean-card" style={{ padding: 22, background: '#ffffff' }}>
      {/* Header & Mode Switcher */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ background: '#ecfdf5', border: '1px solid #bbf7d0', padding: 7, borderRadius: 8, color: '#15803d' }}>
            <Sliders size={18} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
              Interactive XAI Split-Curtain Comparison Slider
              <span style={{ fontSize: '0.68rem', color: '#15803d', background: '#ecfdf5', border: '1px solid #bbf7d0', padding: '1px 6px', borderRadius: 4, fontWeight: 700 }}>
                INTERACTIVE
              </span>
            </h4>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
              Drag the center slider left and right to peel away the raw leaf and reveal AI feature grounding
            </p>
          </div>
        </div>

        {/* Reveal Layer Toggle Buttons */}
        <div style={{
          display: 'flex',
          background: '#f1f5f9',
          padding: 3,
          borderRadius: 8,
          border: '1px solid #e2e8f0',
          gap: 4
        }}>
          <button
            onClick={() => setRevealLayer('gradcam')}
            style={{
              padding: '5px 11px',
              borderRadius: 6,
              fontSize: '0.75rem',
              fontWeight: 700,
              background: revealLayer === 'gradcam' ? '#ffffff' : 'transparent',
              color: revealLayer === 'gradcam' ? '#ea580c' : '#64748b',
              boxShadow: revealLayer === 'gradcam' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <Flame size={13} color="#ea580c" />
            <span>Grad-CAM++</span>
          </button>

          <button
            onClick={() => setRevealLayer('lesion')}
            style={{
              padding: '5px 11px',
              borderRadius: 6,
              fontSize: '0.75rem',
              fontWeight: 700,
              background: revealLayer === 'lesion' ? '#ffffff' : 'transparent',
              color: revealLayer === 'lesion' ? '#b91c1c' : '#64748b',
              boxShadow: revealLayer === 'lesion' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <Target size={13} color="#b91c1c" />
            <span>Lesion Mask</span>
          </button>

          <button
            onClick={() => setRevealLayer('shap')}
            style={{
              padding: '5px 11px',
              borderRadius: 6,
              fontSize: '0.75rem',
              fontWeight: 700,
              background: revealLayer === 'shap' ? '#ffffff' : 'transparent',
              color: revealLayer === 'shap' ? '#0284c7' : '#64748b',
              boxShadow: revealLayer === 'shap' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <Eye size={13} color="#0284c7" />
            <span>SHAP</span>
          </button>
        </div>
      </div>

      {/* The Slider Canvas Container */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
        onClick={(e) => handleMove(e.clientX)}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 680,
          margin: '0 auto',
          height: 380,
          borderRadius: 14,
          overflow: 'hidden',
          border: '1px solid #cbd5e1',
          background: '#f8fafc',
          cursor: 'ew-resize',
          userSelect: 'none',
          boxShadow: '0 4px 12px -2px rgba(0,0,0,0.06)'
        }}
      >
        {/* Layer 1 (Underneath / Left Side): Raw Original Leaf */}
        <img
          src={originalImgUrl}
          alt="Raw Leaf"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            pointerEvents: 'none'
          }}
        />

        {/* Layer 2 (Revealed / Right Side): AI Explanation Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            overflow: 'hidden',
            clipPath: `inset(0 0 0 ${sliderPos}%)`,
            pointerEvents: 'none'
          }}
        >
          <img
            src={revealedSrc}
            alt="Revealed XAI Overlay"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Draggable Divider Bar */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${sliderPos}%`,
            width: 3,
            background: '#ffffff',
            boxShadow: '0 0 10px rgba(0,0,0,0.4)',
            transform: 'translateX(-50%)',
            pointerEvents: 'none'
          }}
        >
          {/* Round Center Handle */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 38,
            height: 38,
            borderRadius: '50%',
            background: '#15803d',
            border: '3px solid #ffffff',
            boxShadow: '0 2px 10px rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            fontSize: '0.75rem',
            fontWeight: 800
          }}>
            ⇄
          </div>
        </div>

        {/* On-canvas Labels */}
        <div style={{
          position: 'absolute',
          top: 12,
          left: 12,
          background: 'rgba(15, 23, 42, 0.75)',
          color: '#ffffff',
          padding: '3px 9px',
          borderRadius: 6,
          fontSize: '0.72rem',
          fontWeight: 700,
          backdropFilter: 'blur(4px)',
          pointerEvents: 'none'
        }}>
          ◀ Raw Leaf ({Math.round(sliderPos)}%)
        </div>

        <div style={{
          position: 'absolute',
          top: 12,
          right: 12,
          background: 'rgba(15, 23, 42, 0.75)',
          color: '#ffffff',
          padding: '3px 9px',
          borderRadius: 6,
          fontSize: '0.72rem',
          fontWeight: 700,
          backdropFilter: 'blur(4px)',
          pointerEvents: 'none'
        }}>
          {revealLayer === 'gradcam' ? '🔥 Grad-CAM++' : revealLayer === 'lesion' ? '🎯 Lesion Mask' : '👁️ SHAP'} ({Math.round(100 - sliderPos)}%) ▶
        </div>
      </div>

      {/* Footer Instructions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, fontSize: '0.75rem', color: '#64748b' }}>
        <span>💡 <em>Click anywhere or drag the handle to inspect alignment</em></span>
        <span>Reveal: <strong>{revealLayer.toUpperCase()}</strong></span>
      </div>
    </div>
  );
}
