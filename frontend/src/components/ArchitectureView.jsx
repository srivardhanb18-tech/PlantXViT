import React from 'react';
import { Cpu, Layers, Trophy, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function ArchitectureView({ modelInfo }) {
  const benchmarks = modelInfo?.benchmarks || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 1. Header Banner */}
      <div className="clean-card" style={{ padding: 24, background: '#ffffff' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div style={{ background: '#ecfdf5', border: '1px solid #bbf7d0', padding: 10, borderRadius: 12, color: '#15803d' }}>
            <Cpu size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              PlantXViT Architecture & Performance Benchmarks
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
              Lightweight Hybrid CNN and Vision Transformer for Edge Agricultural Diagnostics • Thakur et al. (2022)
            </p>
          </div>
        </div>

        <p style={{ fontSize: '0.85rem', color: '#334155', lineHeight: 1.6, margin: 0 }}>
          PlantXViT extends traditional convolutional networks by inserting multi-scale receptive field convolutions before patch tokenization, followed by 4 Transformer Encoder blocks. This enables fine-grained local lesion extraction combined with long-range foliar contextual reasoning at a tiny parameter footprint of <strong>892,629 parameters</strong>.
        </p>
      </div>

      {/* 2. Parameter Budget Breakdown */}
      <div className="clean-card" style={{ padding: 22, background: '#ffffff' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#15803d', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Layers size={18} />
          <span>Layer Architecture & Trainable Parameter Breakdown</span>
        </h4>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 14 }}>
          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 10, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>VGG-16 Front-End</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', marginTop: 2 }}>305,632</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>Blocks 1 & 2 (Conv 64 & 128 + MaxPool)</div>
          </div>

          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 10, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Inception & ViT</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0284c7', marginTop: 2 }}>584,584</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>4-Branch Inception + 4x ViT Encoders</div>
          </div>

          <div style={{ background: '#f8fafc', padding: 16, borderRadius: 10, border: '1px solid #e2e8f0' }}>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Classification Head</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#b45309', marginTop: 2 }}>2,413</div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 4 }}>LayerNorm + Linear (21 Classes)</div>
          </div>

          <div style={{ background: '#ecfdf5', padding: 16, borderRadius: 10, border: '1px solid #bbf7d0' }}>
            <div style={{ fontSize: '0.72rem', color: '#166534', textTransform: 'uppercase', fontWeight: 800 }}>Total Parameters</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#15803d', marginTop: 2 }}>892,629 (~0.89M)</div>
            <div style={{ fontSize: '0.72rem', color: '#166534', marginTop: 4 }}>✓ Meets strict &lt; 1M Model Budget</div>
          </div>
        </div>
      </div>

      {/* 3. Published Literature Benchmark Table */}
      <div className="clean-card" style={{ padding: 22, background: '#ffffff' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#b45309', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Trophy size={18} />
          <span>Comparative Benchmark Table (Published Agriculture Literature)</span>
        </h4>

        <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #e2e8f0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: '#f1f5f9', color: '#475569', textTransform: 'uppercase', fontSize: '0.72rem' }}>
                <th style={{ padding: '10px 14px' }}>Model Architecture</th>
                <th style={{ padding: '10px 14px' }}>Architecture Type</th>
                <th style={{ padding: '10px 14px' }}>Params</th>
                <th style={{ padding: '10px 14px' }}>Apple Acc</th>
                <th style={{ padding: '10px 14px' }}>Maize Acc</th>
                <th style={{ padding: '10px 14px' }}>Avg Accuracy</th>
                <th style={{ padding: '10px 14px' }}>F1-Score</th>
                <th style={{ padding: '10px 14px' }}>Kappa</th>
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
                  <td style={{ padding: '10px 14px', color: b.is_proposed ? '#15803d' : '#0f172a' }}>
                    {b.is_proposed && '⭐ '}
                    {b.model}
                  </td>
                  <td style={{ padding: '10px 14px', color: '#64748b' }}>{b.type}</td>
                  <td style={{ padding: '10px 14px', color: b.is_proposed ? '#15803d' : '#475569', fontWeight: b.is_proposed ? 800 : 500 }}>
                    {b.parameters}
                  </td>
                  <td style={{ padding: '10px 14px' }}>{b.apple_acc}%</td>
                  <td style={{ padding: '10px 14px' }}>{b.maize_acc}%</td>
                  <td style={{ padding: '10px 14px', color: b.is_proposed ? '#15803d' : '#0f172a', fontWeight: 800 }}>
                    {b.avg_acc}%
                  </td>
                  <td style={{ padding: '10px 14px' }}>{b.f1_score}</td>
                  <td style={{ padding: '10px 14px' }}>{b.kappa}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ marginTop: 14, padding: 14, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0', fontSize: '0.8rem', color: '#334155', lineHeight: 1.6 }}>
          💡 <strong>Key Literature Takeaway:</strong> PlantXViT delivers <strong>94.82% average accuracy</strong> while requiring only <strong>0.89M parameters</strong>. In comparison to VGG-16 (138.3M parameters), PlantXViT achieves a <strong>155x reduction</strong> in parameter size while boosting classification accuracy by <strong>+6.25%</strong>.
        </div>
      </div>
    </div>
  );
}
