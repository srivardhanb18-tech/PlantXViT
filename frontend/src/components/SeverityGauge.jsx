import React, { useState } from 'react';
import { Target } from 'lucide-react';

export default function SeverityGauge({ severity, originalImgUrl }) {
  const [viewMode, setViewMode] = useState('overlay'); // 'overlay', 'mask', 'original'

  if (!severity) return null;

  const pct = severity.severity_percentage;
  const stage = severity.severity_stage;

  // Stage styles
  const stageConfig = {
    Mild: {
      badgeClass: 'badge-mild',
      label: 'Mild Stage (< 15%)',
      color: '#15803d',
      advice: 'Early onset. Localized spot treatments and biological protectants highly effective.'
    },
    Moderate: {
      badgeClass: 'badge-mod',
      label: 'Moderate Stage (15% - 40%)',
      color: '#b45309',
      advice: 'Established disease spread. Curative systemic fungicides recommended immediately.'
    },
    Severe: {
      badgeClass: 'badge-sev',
      label: 'Severe Stage (> 40%)',
      color: '#b91c1c',
      advice: 'Critical defoliation & necrosis risk. Immediate emergency intervention and sanitation required.'
    }
  }[stage] || {
    badgeClass: 'badge-mild',
    label: stage,
    color: '#15803d',
    advice: ''
  };

  let activeImageSrc = `data:image/png;base64,${severity.overlay_base64}`;
  if (viewMode === 'mask') {
    activeImageSrc = `data:image/png;base64,${severity.mask_base64}`;
  } else if (viewMode === 'original' && originalImgUrl) {
    activeImageSrc = originalImgUrl;
  }

  return (
    <div className="clean-card" style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ background: '#ecfdf5', border: '1px solid #bbf7d0', padding: 8, borderRadius: 10, color: '#15803d' }}>
            <Target size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              Disease Severity Assessment
            </h3>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
              OpenCV HSV Color-Space Segmentation isolating diseased lesion pixels
            </p>
          </div>
        </div>

        <span className={`badge ${stageConfig.badgeClass}`} style={{ fontSize: '0.78rem', padding: '5px 14px' }}>
          {stageConfig.label}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
        {/* Left: Interactive Visual Segmentation Viewer */}
        <div>
          {/* Segmented control buttons */}
          <div style={{
            display: 'flex',
            background: '#f1f5f9',
            padding: 3,
            borderRadius: 8,
            marginBottom: 10,
            border: '1px solid #e2e8f0'
          }}>
            <button
              onClick={() => setViewMode('overlay')}
              style={{
                flex: 1,
                padding: '6px 10px',
                borderRadius: 6,
                fontSize: '0.78rem',
                fontWeight: 700,
                background: viewMode === 'overlay' ? '#ffffff' : 'transparent',
                color: viewMode === 'overlay' ? '#0f172a' : '#64748b',
                boxShadow: viewMode === 'overlay' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
              }}
            >
              Lesion Overlay
            </button>
            <button
              onClick={() => setViewMode('mask')}
              style={{
                flex: 1,
                padding: '6px 10px',
                borderRadius: 6,
                fontSize: '0.78rem',
                fontWeight: 700,
                background: viewMode === 'mask' ? '#ffffff' : 'transparent',
                color: viewMode === 'mask' ? '#b91c1c' : '#64748b',
                boxShadow: viewMode === 'mask' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
              }}
            >
              Binary Mask
            </button>
            {originalImgUrl && (
              <button
                onClick={() => setViewMode('original')}
                style={{
                  flex: 1,
                  padding: '6px 10px',
                  borderRadius: 6,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  background: viewMode === 'original' ? '#ffffff' : 'transparent',
                  color: viewMode === 'original' ? '#15803d' : '#64748b',
                  boxShadow: viewMode === 'original' ? '0 1px 3px rgba(0,0,0,0.08)' : 'none'
                }}
              >
                Original Leaf
              </button>
            )}
          </div>

          {/* Image Display */}
          <div style={{
            borderRadius: 12,
            overflow: 'hidden',
            border: '1px solid #e2e8f0',
            background: '#f8fafc',
            maxHeight: 270,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <img
              src={activeImageSrc}
              alt="Severity Segmentation"
              style={{
                width: '100%',
                maxHeight: 270,
                objectFit: 'contain',
                display: 'block'
              }}
            />
          </div>
          <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 6, textAlign: 'center' }}>
            {viewMode === 'overlay' && '🔴 Crimson tint = Infected Lesions | 🟡 Amber = Boundaries | 🔵 Cyan = Leaf Contour'}
            {viewMode === 'mask' && 'Slate = Foliar Tissue | Crimson = Lesion Pixels | Black = Suppressed Background'}
            {viewMode === 'original' && 'Raw input leaf photograph'}
          </div>
        </div>

        {/* Right: Quantitative Area Metrics & Gauge */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Progress Bar Gauge */}
          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 12, border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
              <span style={{ fontSize: '0.82rem', color: '#475569', fontWeight: 600 }}>
                Infected Leaf Surface Ratio:
              </span>
              <span style={{ fontSize: '1.7rem', fontWeight: 800, color: stageConfig.color }}>
                {pct}%
              </span>
            </div>

            {/* Visual Multi-zone Gauge */}
            <div style={{ width: '100%', height: 8, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{
                width: `${Math.min(100, pct)}%`,
                height: '100%',
                background: stageConfig.color,
                borderRadius: 4,
                transition: 'width 0.8s ease'
              }} />
            </div>

            {/* Threshold Markers */}
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.68rem', color: '#94a3b8', marginTop: 4 }}>
              <span>0% (Healthy)</span>
              <span style={{ color: '#15803d' }}>15% (Mild)</span>
              <span style={{ color: '#b45309' }}>40% (Moderate)</span>
              <span style={{ color: '#b91c1c' }}>100% (Severe)</span>
            </div>
          </div>

          {/* Pixel Area Breakdown Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div style={{ background: '#ffffff', padding: '12px 14px', borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Lesion Area</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#dc2626' }}>
                {severity.lesion_pixels.toLocaleString()} <span style={{ fontSize: '0.72rem', color: '#64748b' }}>px</span>
              </div>
            </div>

            <div style={{ background: '#ffffff', padding: '12px 14px', borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Total Leaf Area</div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0284c7' }}>
                {severity.total_leaf_pixels.toLocaleString()} <span style={{ fontSize: '0.72rem', color: '#64748b' }}>px</span>
              </div>
            </div>
          </div>

          {/* Advice callout */}
          <div style={{
            background: '#ffffff',
            padding: 12,
            borderRadius: 8,
            borderLeft: `4px solid ${stageConfig.color}`,
            borderTop: '1px solid #e2e8f0',
            borderRight: '1px solid #e2e8f0',
            borderBottom: '1px solid #e2e8f0',
            fontSize: '0.8rem',
            color: '#334155'
          }}>
            <strong>Agronomic Impact:</strong> {stageConfig.advice}
          </div>
        </div>
      </div>
    </div>
  );
}
