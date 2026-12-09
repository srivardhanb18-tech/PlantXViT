import React from 'react';
import { CheckCircle, ShieldAlert, Sprout } from 'lucide-react';

export default function DiagnosisCard({ diagnosis, pathogen, severityStage }) {
  if (!diagnosis) return null;

  const isHealthy = diagnosis.is_healthy;
  const confidence = diagnosis.confidence_percentage;

  // Status configuration
  let badgeStyle = {
    bg: '#ecfdf5',
    text: '#15803d',
    border: '#bbf7d0',
    label: isHealthy ? 'HEALTHY FOLIAGE' : `${severityStage.toUpperCase()} INFECTION`
  };

  if (!isHealthy) {
    if (severityStage === 'Moderate') {
      badgeStyle = { bg: '#fffbeb', text: '#b45309', border: '#fde68a', label: 'MODERATE INFECTION' };
    } else if (severityStage === 'Severe') {
      badgeStyle = { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca', label: 'SEVERE INFECTION' };
    }
  }

  return (
    <div className="clean-card" style={{
      padding: 24,
      position: 'relative',
      borderLeft: `5px solid ${isHealthy ? '#15803d' : severityStage === 'Severe' ? '#dc2626' : '#d97706'}`
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, alignItems: 'center' }}>
        {/* Left: Main Verdict */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{
              background: '#f0f9ff',
              color: '#0369a1',
              border: '1px solid #bae6fd',
              padding: '3px 10px',
              borderRadius: 6,
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase'
            }}>
              CROP: {diagnosis.crop}
            </span>

            <span style={{
              background: badgeStyle.bg,
              color: badgeStyle.text,
              border: `1px solid ${badgeStyle.border}`,
              padding: '3px 10px',
              borderRadius: 6,
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase'
            }}>
              {badgeStyle.label}
            </span>
          </div>

          <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#0f172a', marginBottom: 6, lineHeight: 1.2 }}>
            {diagnosis.disease}
          </h2>

          <p style={{ fontSize: '0.85rem', color: '#475569', display: 'flex', alignItems: 'center', gap: 6, margin: 0 }}>
            {isHealthy ? <CheckCircle size={16} color="#15803d" /> : <ShieldAlert size={16} color="#d97706" />}
            <span>Pathogen: <strong style={{ color: '#0f172a' }}>{pathogen || 'None Detected'}</strong></span>
          </p>
        </div>

        {/* Right: Confidence Metric Card */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          background: '#f8fafc',
          padding: '16px 20px',
          borderRadius: 12,
          border: '1px solid #e2e8f0'
        }}>
          {/* Percentage */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, color: '#15803d', lineHeight: 1 }}>
              {confidence}%
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700, marginTop: 4 }}>
              Diagnostic Confidence
            </div>
          </div>

          {/* Model info */}
          <div style={{ textAlign: 'right', borderLeft: '1px solid #e2e8f0', paddingLeft: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#0f172a', fontSize: '0.8rem', fontWeight: 700 }}>
              <Sprout size={15} color="#15803d" />
              <span>PlantXViT Model</span>
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: 2 }}>
              ~0.89M Parameters
            </div>
            <div style={{ fontSize: '0.75rem', color: '#15803d', fontWeight: 600, marginTop: 2 }}>
              Near Real-Time
            </div>
          </div>
        </div>
      </div>

      {/* Top Candidates Probability Bar */}
      {diagnosis.top_predictions && diagnosis.top_predictions.length > 0 && (
        <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid #f1f5f9' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 8 }}>
            Top Candidate Probabilities
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            {diagnosis.top_predictions.map((item, idx) => (
              <div key={idx} style={{
                background: idx === 0 ? '#ecfdf5' : '#f8fafc',
                padding: '8px 12px',
                borderRadius: 8,
                border: idx === 0 ? '1px solid #bbf7d0' : '1px solid #e2e8f0'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: 4 }}>
                  <span style={{ fontWeight: 600, color: '#0f172a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '75%' }}>
                    {item.disease}
                  </span>
                  <strong style={{ color: idx === 0 ? '#15803d' : '#64748b' }}>{item.probability}%</strong>
                </div>
                <div style={{ width: '100%', height: 4, background: '#e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
                  <div style={{
                    width: `${item.probability}%`,
                    height: '100%',
                    background: idx === 0 ? '#15803d' : '#94a3b8',
                    borderRadius: 2
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
