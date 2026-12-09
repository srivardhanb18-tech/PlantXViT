import React from 'react';
import { Leaf, Cpu, Activity, FileText, Target, FlaskConical, Stethoscope } from 'lucide-react';

export default function Navbar({
  activeTab,
  onSelectTab,
  onOpenReportModal,
  hasResults
}) {
  const navItems = [
    { id: 'studio', label: 'Diagnostic Studio', icon: Stethoscope, shortLabel: 'Diagnosis' },
    { id: 'xai', label: 'XAI Visual Lab', icon: Activity, shortLabel: 'XAI Lab', badge: 'Interactive' },
    { id: 'severity', label: 'Severity Analytics', icon: Target, shortLabel: 'Severity' },
    { id: 'treatment', label: 'Prescriptions & Dosage', icon: FlaskConical, shortLabel: 'Treatments' },
    { id: 'architecture', label: 'Model Benchmarks', icon: Cpu, shortLabel: 'Benchmarks' },
  ];

  return (
    <header style={{
      borderBottom: '1px solid #e2e8f0',
      background: '#ffffff',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.04)'
    }}>
      {/* Top Bar: Brand & Report Action */}
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '10px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
        borderBottom: '1px solid #f1f5f9'
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            padding: 7,
            borderRadius: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#15803d'
          }}>
            <Leaf size={20} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em', margin: 0 }}>
                PlantXViT <span style={{ color: '#15803d', fontWeight: 700 }}>XAI Studio</span>
              </h1>
              <span style={{
                background: '#ecfdf5',
                color: '#166534',
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: 9999,
                border: '1px solid #bbf7d0'
              }}>
                TEAM 7
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: '#64748b', margin: 0 }}>
              Explainable ViT for Crop Disease Detection, Severity & Treatment
            </p>
          </div>
        </div>

        {/* Top Badges & Print Report */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: '#f8fafc',
            padding: '4px 10px',
            borderRadius: 6,
            border: '1px solid #e2e8f0',
            fontSize: '0.75rem',
            color: '#334155'
          }}>
            <Cpu size={13} color="#0284c7" />
            <span>PlantXViT: <strong>~0.89M params</strong></span>
          </div>

          {hasResults && (
            <button
              onClick={onOpenReportModal}
              className="btn-primary"
              style={{ fontSize: '0.78rem', padding: '6px 14px' }}
            >
              <FileText size={14} />
              <span>Prescription Report (PDF)</span>
            </button>
          )}
        </div>
      </div>

      {/* Navigation Bar (Multi-Page Tabs) */}
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        overflowX: 'auto'
      }}>
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                padding: '11px 16px',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: isActive ? '#15803d' : '#475569',
                background: 'transparent',
                border: 'none',
                borderBottom: isActive ? '3px solid #15803d' : '3px solid transparent',
                borderRadius: '0',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s ease'
              }}
            >
              <IconComponent size={15} color={isActive ? '#15803d' : '#64748b'} />
              <span>{item.label}</span>
              {item.badge && (
                <span style={{
                  background: isActive ? '#15803d' : '#f1f5f9',
                  color: isActive ? '#ffffff' : '#64748b',
                  fontSize: '0.62rem',
                  padding: '1px 6px',
                  borderRadius: 9999,
                  fontWeight: 800
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}
