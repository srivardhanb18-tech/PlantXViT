import React from 'react';
import { X, Cpu, Layers, Trophy } from 'lucide-react';

export default function ArchitectureModal({ isOpen, onClose, modelInfo }) {
  if (!isOpen) return null;

  const benchmarks = modelInfo?.benchmarks || [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="clean-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#ffffff',
          color: '#0f172a',
          maxWidth: 900,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 16,
          padding: 28,
          position: 'relative'
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, borderBottom: '1px solid #e2e8f0', paddingBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: '#ecfdf5', border: '1px solid #bbf7d0', padding: 8, borderRadius: 10, color: '#15803d' }}>
              <Cpu size={22} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, margin: 0, color: '#0f172a' }}>
                PlantXViT Architecture & Performance Benchmarks
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                Lightweight Hybrid CNN and Vision Transformer for Edge Agricultural Diagnostics
              </p>
            </div>
          </div>
          <button onClick={onClose} className="btn-secondary" style={{ padding: '6px 10px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Parameter Breakdown Cards */}
        <div style={{ marginBottom: 24 }}>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#15803d', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Layers size={17} />
            <span>Layer Architecture & Trainable Parameter Budget</span>
          </h4>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            <div style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>VGG-16 Front-End</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a' }}>305,632</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: 2 }}>Blocks 1 & 2 (Conv 64 & 128)</div>
            </div>

            <div style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Inception & ViT</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0284c7' }}>584,584</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: 2 }}>4-Layer Transformer + Patches</div>
            </div>

            <div style={{ background: '#f8fafc', padding: 14, borderRadius: 10, border: '1px solid #e2e8f0' }}>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase' }}>Classification Head</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#b45309' }}>2,413</div>
              <div style={{ fontSize: '0.7rem', color: '#94a3b8', marginTop: 2 }}>21 Crop-Disease Classes</div>
            </div>

            <div style={{ background: '#ecfdf5', padding: 14, borderRadius: 10, border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: '0.72rem', color: '#166534', textTransform: 'uppercase', fontWeight: 700 }}>Total Parameters</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#15803d' }}>892,629 (~0.89M)</div>
              <div style={{ fontSize: '0.7rem', color: '#166534', marginTop: 2 }}>Meets &lt; 1M Model Target</div>
            </div>
          </div>
        </div>

        {/* Comparative Benchmark Table */}
        <div>
          <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#b45309', marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Trophy size={17} />
            <span>Comparative Benchmark Table (Published Agriculture Literature)</span>
          </h4>

          <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #e2e8f0' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', color: '#475569', textTransform: 'uppercase', fontSize: '0.7rem' }}>
                  <th style={{ padding: '9px 12px' }}>Model Architecture</th>
                  <th style={{ padding: '9px 12px' }}>Model Type</th>
                  <th style={{ padding: '9px 12px' }}>Parameters</th>
                  <th style={{ padding: '9px 12px' }}>Apple Acc</th>
                  <th style={{ padding: '9px 12px' }}>Maize Acc</th>
                  <th style={{ padding: '9px 12px' }}>Avg Acc</th>
                  <th style={{ padding: '9px 12px' }}>F1-Score</th>
                  <th style={{ padding: '9px 12px' }}>Kappa</th>
                </tr>
              </thead>
              <tbody>
                {benchmarks.map((b, i) => (
                  <tr
                    key={i}
                    style={{
                      background: b.is_proposed ? '#ecfdf5' : i % 2 === 0 ? '#ffffff' : '#f8fafc',
                      borderTop: '1px solid #e2e8f0',
                      fontWeight: b.is_proposed ? 700 : 400
                    }}
                  >
                    <td style={{ padding: '9px 12px', color: b.is_proposed ? '#15803d' : '#0f172a' }}>
                      {b.is_proposed && '⭐ '}
                      {b.model}
                    </td>
                    <td style={{ padding: '9px 12px', color: '#64748b' }}>{b.type}</td>
                    <td style={{ padding: '9px 12px', color: b.is_proposed ? '#15803d' : '#475569' }}>{b.parameters}</td>
                    <td style={{ padding: '9px 12px' }}>{b.apple_acc}%</td>
                    <td style={{ padding: '9px 12px' }}>{b.maize_acc}%</td>
                    <td style={{ padding: '9px 12px', color: b.is_proposed ? '#15803d' : '#0f172a', fontWeight: 700 }}>
                      {b.avg_acc}%
                    </td>
                    <td style={{ padding: '9px 12px' }}>{b.f1_score}</td>
                    <td style={{ padding: '9px 12px' }}>{b.kappa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ marginTop: 12, fontSize: '0.78rem', color: '#64748b', lineHeight: 1.5 }}>
            💡 <strong>Key Finding:</strong> PlantXViT achieves <strong>94.82% average accuracy</strong> while requiring only <strong>~0.89M parameters</strong>, representing a <strong>155x reduction</strong> in parameter size compared to VGG-16 (138.3M parameters) with superior predictive accuracy.
          </div>
        </div>
      </div>
    </div>
  );
}
