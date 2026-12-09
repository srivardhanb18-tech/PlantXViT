import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import UploadSection from './components/UploadSection';
import DiagnosisCard from './components/DiagnosisCard';
import SeverityGauge from './components/SeverityGauge';
import XaiViewer from './components/XaiViewer';
import TreatmentPlan from './components/TreatmentPlan';
import ArchitectureView from './components/ArchitectureView';
import ReportModal from './components/ReportModal';
import ArchitectureModal from './components/ArchitectureModal';
import { fetchModelInfo, fetchSampleImages, diagnoseImage } from './utils/api';
import { Loader2, AlertCircle, ArrowRight, Eye, Target, FlaskConical, Cpu, Sparkles, RefreshCw } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('studio'); // 'studio', 'xai', 'severity', 'treatment', 'architecture'
  const [selectedCrop, setSelectedCrop] = useState('All');
  const [sampleImages, setSampleImages] = useState([]);
  const [modelInfo, setModelInfo] = useState(null);
  const [activeSampleId, setActiveSampleId] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState('');
  const [diagnosticResult, setDiagnosticResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [isArchModalOpen, setIsArchModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Load initial model info and sample images
  useEffect(() => {
    async function init() {
      try {
        const [info, samples] = await Promise.all([
          fetchModelInfo(),
          fetchSampleImages()
        ]);
        setModelInfo(info);
        setSampleImages(samples);

        // Auto-diagnose first sample leaf on initial load for instant clean preview
        if (samples && samples.length > 0) {
          handleSelectSample(samples[0]);
        }
      } catch (err) {
        console.error('Initial load error:', err);
        setError('Failed to connect to PlantXViT diagnostic server.');
      }
    }
    init();
  }, []);

  // Handle selecting a curated demo sample
  const handleSelectSample = async (sample) => {
    setActiveSampleId(sample.id);
    setImagePreviewUrl(sample.url);
    setIsLoading(true);
    setError(null);

    try {
      const result = await diagnoseImage({
        sampleId: sample.id,
        cropFilter: selectedCrop
      });
      setDiagnosticResult(result);
    } catch (err) {
      console.error('Diagnosis error:', err);
      setError(err.message || 'Failed to complete diagnosis.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle uploading a custom file
  const handleUploadFile = async (file) => {
    setActiveSampleId(null);
    const localUrl = URL.createObjectURL(file);
    setImagePreviewUrl(localUrl);
    setIsLoading(true);
    setError(null);

    try {
      const result = await diagnoseImage({
        file,
        cropFilter: selectedCrop
      });
      setDiagnosticResult(result);
    } catch (err) {
      console.error('Diagnosis error:', err);
      setError(err.message || 'Failed to complete diagnosis.');
    } finally {
      setIsLoading(false);
    }
  };

  // Render quick empty state when on an analysis tab without a loaded leaf
  const renderEmptyState = (tabTitle, targetIcon) => {
    const Icon = targetIcon;
    return (
      <div className="clean-card" style={{ padding: 36, textAlign: 'center', background: '#ffffff' }}>
        <div style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          background: '#ecfdf5',
          border: '1px solid #bbf7d0',
          color: '#15803d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 16px auto'
        }}>
          <Icon size={28} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f172a', marginBottom: 6 }}>
          No Active Leaf Diagnosed for {tabTitle}
        </h3>
        <p style={{ fontSize: '0.85rem', color: '#64748b', maxWidth: 460, margin: '0 auto 20px auto' }}>
          Please select a sample leaf below or upload your own leaf image to explore full visual explanations and analytics.
        </p>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          {sampleImages.slice(0, 4).map((sample) => (
            <button
              key={sample.id}
              onClick={() => handleSelectSample(sample)}
              className="btn-secondary"
              style={{ fontSize: '0.8rem', padding: '7px 14px', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              <Sparkles size={14} color="#15803d" />
              <span>Load {sample.crop} {sample.disease}</span>
            </button>
          ))}
          <button
            onClick={() => setActiveTab('studio')}
            className="btn-primary"
            style={{ fontSize: '0.8rem', padding: '7px 16px' }}
          >
            Go to Diagnostic Studio
          </button>
        </div>
      </div>
    );
  };

  // Quick persistent leaf status bar for sub-pages
  const renderActiveLeafStatusBar = () => {
    if (!diagnosticResult) return null;
    const isHealthy = diagnosticResult.diagnosis?.is_healthy;

    return (
      <div className="clean-card" style={{
        padding: '12px 20px',
        background: '#ffffff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
        borderLeft: '4px solid #15803d'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img
            src={imagePreviewUrl}
            alt="Current Leaf"
            style={{
              width: 48,
              height: 48,
              borderRadius: 8,
              objectFit: 'cover',
              border: '1px solid #e2e8f0',
              background: '#f8fafc'
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: '0.7rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                Active Leaf
              </span>
              <span style={{
                background: isHealthy ? '#ecfdf5' : '#fef2f2',
                color: isHealthy ? '#15803d' : '#b91c1c',
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '1px 6px',
                borderRadius: 4
              }}>
                {diagnosticResult.diagnosis?.crop}
              </span>
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a' }}>
              {diagnosticResult.diagnosis?.disease}
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#15803d', marginLeft: 8 }}>
                ({diagnosticResult.diagnosis?.confidence_percentage}% confidence)
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            padding: '5px 12px',
            borderRadius: 6,
            fontSize: '0.76rem',
            color: '#334155'
          }}>
            Severity: <strong>{diagnosticResult.severity?.severity_stage}</strong> ({diagnosticResult.severity?.severity_percentage}%)
          </div>

          <button
            onClick={() => setActiveTab('studio')}
            className="btn-secondary"
            style={{ fontSize: '0.75rem', padding: '5px 12px', display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <RefreshCw size={13} />
            <span>Switch / Upload Leaf</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation Bar with Interactive Page Tabs */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tabId) => setActiveTab(tabId)}
        onOpenArchModal={() => setIsArchModalOpen(true)}
        onOpenReportModal={() => setIsReportModalOpen(true)}
        hasResults={!!diagnosticResult}
      />

      {/* Main Content Workspace */}
      <main style={{ flex: 1, maxWidth: 1350, width: '100%', margin: '0 auto', padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Error Alert */}
        {error && (
          <div style={{
            background: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: 12,
            padding: '12px 18px',
            color: '#b91c1c',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: '0.88rem'
          }}>
            <AlertCircle size={18} color="#dc2626" />
            <span>{error}</span>
          </div>
        )}

        {/* Global Loading Spinner for In-Flight Diagnostics */}
        {isLoading && (
          <div className="clean-card" style={{
            padding: 36,
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            background: '#ffffff'
          }}>
            <Loader2 size={32} color="#15803d" style={{ animation: 'spin 1s linear infinite' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
              Analyzing Leaf Morphology & Computing XAI Heatmaps...
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#64748b', margin: 0 }}>
              Extracting Grad-CAM++ activations, SHAP Shapley values, LIME superpixels, and HSV severity.
            </p>
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 1: DIAGNOSTIC STUDIO */}
        {/* ========================================================================= */}
        {activeTab === 'studio' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Upload & Demo Sample Selector */}
            <UploadSection
              onSelectSample={handleSelectSample}
              onUploadFile={handleUploadFile}
              selectedCrop={selectedCrop}
              onSelectCrop={setSelectedCrop}
              sampleImages={sampleImages}
              activeSampleId={activeSampleId}
              isLoading={isLoading}
            />

            {/* Primary Diagnosis Verdict */}
            {!isLoading && diagnosticResult && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <DiagnosisCard
                  diagnosis={diagnosticResult.diagnosis}
                  pathogen={diagnosticResult.treatment?.pathogen}
                  severityStage={diagnosticResult.severity?.severity_stage}
                />

                {/* Interactive Multi-Page Navigation Hub Cards */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                  gap: 16
                }}>
                  {/* Card 1: XAI Visual Lab */}
                  <div
                    onClick={() => setActiveTab('xai')}
                    className="clean-card"
                    style={{
                      padding: 20,
                      cursor: 'pointer',
                      borderLeft: '4px solid #15803d',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div style={{ background: '#ecfdf5', color: '#15803d', padding: 8, borderRadius: 8 }}>
                          <Eye size={20} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, background: '#ecfdf5', color: '#15803d', padding: '2px 8px', borderRadius: 9999 }}>
                          FEATURED
                        </span>
                      </div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                        XAI Visual Lab
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                        Interactive comparison slider (peel raw leaf to reveal Grad-CAM++/lesion masks) & academic Faithfulness IoU proof.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#15803d', fontWeight: 700, fontSize: '0.82rem', marginTop: 14 }}>
                      <span>Open XAI Lab</span>
                      <ArrowRight size={15} />
                    </div>
                  </div>

                  {/* Card 2: Severity Analytics */}
                  <div
                    onClick={() => setActiveTab('severity')}
                    className="clean-card"
                    style={{
                      padding: 20,
                      cursor: 'pointer',
                      borderLeft: '4px solid #b45309',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div style={{ background: '#fffbeb', color: '#b45309', padding: 8, borderRadius: 8 }}>
                          <Target size={20} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, background: '#fffbeb', color: '#b45309', padding: '2px 8px', borderRadius: 9999 }}>
                          {diagnosticResult.severity?.severity_stage || 'Analytics'}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                        Severity Analytics
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                        Automated necrotic lesion quantification, HSV pixel segmentation, and foliar canopy loss assessment.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#b45309', fontWeight: 700, fontSize: '0.82rem', marginTop: 14 }}>
                      <span>View Severity</span>
                      <ArrowRight size={15} />
                    </div>
                  </div>

                  {/* Card 3: Prescriptions & Dosage */}
                  <div
                    onClick={() => setActiveTab('treatment')}
                    className="clean-card"
                    style={{
                      padding: 20,
                      cursor: 'pointer',
                      borderLeft: '4px solid #0284c7',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div style={{ background: '#f0f9ff', color: '#0284c7', padding: 8, borderRadius: 8 }}>
                          <FlaskConical size={20} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, background: '#f0f9ff', color: '#0284c7', padding: '2px 8px', borderRadius: 9999 }}>
                          Audio & Calculator
                        </span>
                      </div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                        Prescriptions & Dosage
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                        Interactive sprayer tank dosage calculator, organic/chemical treatment plans, and audio voice reader.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#0284c7', fontWeight: 700, fontSize: '0.82rem', marginTop: 14 }}>
                      <span>Calculate Dosage</span>
                      <ArrowRight size={15} />
                    </div>
                  </div>

                  {/* Card 4: Model Benchmarks */}
                  <div
                    onClick={() => setActiveTab('architecture')}
                    className="clean-card"
                    style={{
                      padding: 20,
                      cursor: 'pointer',
                      borderLeft: '4px solid #7c3aed',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                        <div style={{ background: '#f3e8ff', color: '#7c3aed', padding: 8, borderRadius: 8 }}>
                          <Cpu size={20} />
                        </div>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, background: '#f3e8ff', color: '#7c3aed', padding: '2px 8px', borderRadius: 9999 }}>
                          ~0.89M PARAMS
                        </span>
                      </div>
                      <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: '0 0 6px 0' }}>
                        Model Benchmarks
                      </h4>
                      <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.5 }}>
                        Hybrid CNN + ViT parameter budget breakdown and comparative accuracy vs VGG-16, ResNet-50, and ViT-Base.
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#7c3aed', fontWeight: 700, fontSize: '0.82rem', marginTop: 14 }}>
                      <span>Explore Architecture</span>
                      <ArrowRight size={15} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 2: XAI VISUAL LAB */}
        {/* ========================================================================= */}
        {activeTab === 'xai' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {renderActiveLeafStatusBar()}
            {!diagnosticResult ? (
              renderEmptyState('XAI Visual Lab', Eye)
            ) : (
              <XaiViewer
                xai={diagnosticResult.xai}
                severity={diagnosticResult.severity}
                originalImgUrl={imagePreviewUrl}
              />
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 3: SEVERITY ANALYTICS */}
        {/* ========================================================================= */}
        {activeTab === 'severity' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {renderActiveLeafStatusBar()}
            {!diagnosticResult ? (
              renderEmptyState('Severity Analytics', Target)
            ) : (
              <SeverityGauge
                severity={diagnosticResult.severity}
                originalImgUrl={imagePreviewUrl}
              />
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 4: PRESCRIPTIONS & DOSAGE */}
        {/* ========================================================================= */}
        {activeTab === 'treatment' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {renderActiveLeafStatusBar()}
            {!diagnosticResult ? (
              renderEmptyState('Prescriptions & Dosage', FlaskConical)
            ) : (
              <TreatmentPlan
                treatment={diagnosticResult.treatment}
                diagnosis={diagnosticResult.diagnosis}
              />
            )}
          </div>
        )}

        {/* ========================================================================= */}
        {/* PAGE 5: MODEL BENCHMARKS & ARCHITECTURE */}
        {/* ========================================================================= */}
        {activeTab === 'architecture' && (
          <ArchitectureView modelInfo={modelInfo} />
        )}
      </main>

      {/* Architecture Modal (can be triggered from navbar top badge) */}
      <ArchitectureModal
        isOpen={isArchModalOpen}
        onClose={() => setIsArchModalOpen(false)}
        modelInfo={modelInfo}
      />

      {/* Printable Prescription Report Modal */}
      {diagnosticResult && (
        <ReportModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
          diagnosis={diagnosticResult.diagnosis}
          severity={diagnosticResult.severity}
          treatment={diagnosticResult.treatment}
          xai={diagnosticResult.xai}
          originalImgUrl={imagePreviewUrl}
        />
      )}

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid #e2e8f0',
        background: '#ffffff',
        padding: '16px 24px',
        textAlign: 'center',
        fontSize: '0.8rem',
        color: '#64748b',
        marginTop: 20
      }}>
        <div style={{ maxWidth: 1350, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <strong style={{ color: '#0f172a' }}>PlantXViT XAI Diagnostic System</strong> • Team No: 7 • AI in Agriculture
          </div>
          <div>
            Hybrid CNN + Vision Transformer (~0.89M Trainable Parameters) • Thakur et al. (2022)
          </div>
        </div>
      </footer>

      {/* CSS Animation keyframe for spinner */}
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

