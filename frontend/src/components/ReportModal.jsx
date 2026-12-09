import React from 'react';
import { Printer, X, CheckCircle2, ShieldAlert, Award } from 'lucide-react';

export default function ReportModal({ isOpen, onClose, diagnosis, severity, treatment, xai, originalImgUrl }) {
  if (!isOpen || !diagnosis) return null;

  const handlePrint = () => {
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="printable-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#ffffff',
          color: '#0f172a',
          maxWidth: 850,
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
          borderRadius: 16,
          padding: 36,
          position: 'relative',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
        }}
      >
        {/* Close & Print Buttons (hidden in print) */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 16 }}>
          <button onClick={handlePrint} className="btn-primary" style={{ fontSize: '0.85rem' }}>
            <Printer size={16} />
            <span>Print / Save as PDF</span>
          </button>
          <button onClick={onClose} className="btn-secondary" style={{ padding: '8px 12px' }}>
            <X size={18} />
          </button>
        </div>

        {/* Certificate / Clinic Header */}
        <div style={{ borderBottom: '2px solid #059669', paddingBottom: 16, marginBottom: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Award size={24} color="#059669" />
                <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#064e3b', letterSpacing: '-0.02em', margin: 0 }}>
                  PLANT CLINIC DIAGNOSTIC CERTIFICATE & PRESCRIPTION
                </h2>
              </div>
              <p style={{ fontSize: '0.85rem', color: '#475569', margin: '4px 0 0 0' }}>
                Issued by PlantXViT Explainable AI Agricultural Diagnostics • Team No: 7
              </p>
            </div>
            <div style={{ textAlign: 'right', fontSize: '0.8rem', color: '#64748b' }}>
              <div><strong>Date:</strong> {currentDate}</div>
              <div><strong>Certificate ID:</strong> AGRI-XAI-{Math.floor(100000 + Math.random() * 900000)}</div>
            </div>
          </div>
        </div>

        {/* Patient / Sample Information */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, background: '#f8fafc', padding: 16, borderRadius: 10, marginBottom: 20, border: '1px solid #e2e8f0' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Host Crop</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>{diagnosis.crop}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Diagnosed Disease</div>
            <div style={{ fontSize: '1rem', fontWeight: 800, color: '#dc2626' }}>{diagnosis.disease}</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Confidence Score</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: '#059669' }}>{diagnosis.confidence_percentage}%</div>
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Severity Stage</div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: severity.severity_stage === 'Severe' ? '#dc2626' : '#d97706' }}>
              {severity.severity_stage} ({severity.severity_percentage}%)
            </div>
          </div>
        </div>

        {/* Visual Proof: Leaf & Grad-CAM++ */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
          <div style={{ textAlign: 'center', border: '1px solid #e2e8f0', borderRadius: 8, padding: 8 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Raw Leaf Sample</div>
            <img src={originalImgUrl} alt="Leaf" style={{ width: '100%', height: 160, objectFit: 'contain' }} />
          </div>
          <div style={{ textAlign: 'center', border: '1px solid #e2e8f0', borderRadius: 8, padding: 8 }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', marginBottom: 4 }}>Grad-CAM++ Verification</div>
            <img src={`data:image/png;base64,${xai.gradcam.overlay_base64}`} alt="GradCAM" style={{ width: '100%', height: 160, objectFit: 'contain' }} />
          </div>
        </div>

        {/* Prescription Details */}
        <div style={{ marginBottom: 20 }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#064e3b', marginBottom: 8 }}>
            Prescribed Chemical Interventions:
          </h4>
          {treatment.chemical && treatment.chemical.length > 0 ? (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
                  <th style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>Fungicide / Formulation</th>
                  <th style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>Dosage per Liter</th>
                  <th style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>Application Interval</th>
                  <th style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>Pre-Harvest Interval (PHI)</th>
                </tr>
              </thead>
              <tbody>
                {treatment.chemical.map((c, i) => (
                  <tr key={i}>
                    <td style={{ padding: '8px 10px', border: '1px solid #cbd5e1', fontWeight: 600 }}>{c.name}</td>
                    <td style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>{c.dosage}</td>
                    <td style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>{c.interval}</td>
                    <td style={{ padding: '8px 10px', border: '1px solid #cbd5e1' }}>{c.phi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p style={{ fontSize: '0.85rem', color: '#475569' }}>No chemical fungicides needed for healthy/minor condition.</p>
          )}
        </div>

        {/* Organic & Cultural */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20, fontSize: '0.85rem' }}>
          <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
            <strong style={{ color: '#059669' }}>Biological / Organic Interventions:</strong>
            <ul style={{ paddingLeft: 18, marginTop: 6, color: '#334155' }}>
              {treatment.organic && treatment.organic.map((o, i) => <li key={i}>{o}</li>)}
            </ul>
          </div>

          <div style={{ background: '#f8fafc', padding: 12, borderRadius: 8, border: '1px solid #e2e8f0' }}>
            <strong style={{ color: '#d97706' }}>Cultural Management:</strong>
            <ul style={{ paddingLeft: 18, marginTop: 6, color: '#334155' }}>
              {treatment.cultural && treatment.cultural.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        </div>

        {/* Signature & Disclaimer Footer */}
        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: '0.78rem', color: '#64748b' }}>
          <div>
            <p style={{ margin: 0 }}>System: PlantXViT (0.89M Parameters, Hybrid CNN + Transformer)</p>
            <p style={{ margin: 0 }}>Validated via Grad-CAM++, SHAP & LIME Visual Explainers</p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ borderBottom: '1px solid #94a3b8', width: 180, marginBottom: 4, height: 30 }} />
            <span>Agronomic Specialist Signature</span>
          </div>
        </div>
      </div>
    </div>
  );
}
