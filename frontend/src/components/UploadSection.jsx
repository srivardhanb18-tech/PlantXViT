import React, { useState, useRef } from 'react';
import { UploadCloud, Sparkles, Filter, CheckCircle2 } from 'lucide-react';

export default function UploadSection({
  onSelectSample,
  onUploadFile,
  selectedCrop,
  onSelectCrop,
  sampleImages,
  activeSampleId,
  isLoading
}) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onUploadFile(e.target.files[0]);
    }
  };

  const crops = ['All', 'Apple', 'Corn', 'Potato', 'Tomato'];

  const filteredSamples = selectedCrop === 'All'
    ? sampleImages
    : sampleImages.filter(s => s.crop.toLowerCase() === selectedCrop.toLowerCase());

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Crop Filter Bar */}
      <div className="clean-card" style={{ padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#475569', fontSize: '0.85rem', fontWeight: 600 }}>
          <Filter size={16} color="#15803d" />
          <span>Filter by Crop Species:</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {crops.map((c) => {
            const isSelected = selectedCrop === c;
            return (
              <button
                key={c}
                onClick={() => onSelectCrop(c)}
                style={{
                  padding: '6px 14px',
                  borderRadius: 9999,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  transition: 'all 0.15s ease',
                  background: isSelected ? '#15803d' : '#f1f5f9',
                  color: isSelected ? '#ffffff' : '#475569',
                  border: isSelected ? '1px solid #15803d' : '1px solid #e2e8f0',
                  boxShadow: isSelected ? '0 2px 6px 0 rgba(21, 128, 61, 0.25)' : 'none'
                }}
              >
                {c === 'All' ? '🌿 All 4 Crops' : c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Upload Zone & Quick Samples Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 18 }}>
        {/* Upload Zone */}
        <div
          className="clean-card"
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current && fileInputRef.current.click()}
          style={{
            padding: '24px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            border: dragActive ? '2px dashed #15803d' : '2px dashed #cbd5e1',
            background: dragActive ? '#ecfdf5' : '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: 180,
            transition: 'all 0.2s ease'
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleChange}
          />
          <div style={{
            background: '#ecfdf5',
            border: '1px solid #bbf7d0',
            padding: 12,
            borderRadius: '50%',
            marginBottom: 10,
            color: '#15803d'
          }}>
            <UploadCloud size={26} />
          </div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#0f172a', marginBottom: 3 }}>
            Upload Leaf Photograph
          </h3>
          <p style={{ fontSize: '0.8rem', color: '#64748b', maxWidth: 260, margin: '0 auto 10px auto' }}>
            Drag & drop or click to browse (JPG, PNG, WEBP)
          </p>
          <button
            type="button"
            className="btn-secondary"
            style={{ fontSize: '0.78rem', padding: '5px 14px', pointerEvents: 'none' }}
          >
            Select Image
          </button>
        </div>

        {/* 1-Click Interactive Test Samples */}
        <div className="clean-card" style={{ padding: 18, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={16} color="#d97706" />
              <h3 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                1-Click Demo Leaf Library
              </h3>
            </div>
            <span style={{ fontSize: '0.72rem', color: '#64748b' }}>
              Instant zero-upload testing
            </span>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(125px, 1fr))',
            gap: 10,
            overflowY: 'auto',
            maxHeight: 210,
            paddingRight: 4
          }}>
            {filteredSamples.map((sample) => {
              const isActive = activeSampleId === sample.id;
              const isHealthy = sample.disease.toLowerCase().includes('healthy');
              return (
                <div
                  key={sample.id}
                  onClick={() => onSelectSample(sample)}
                  style={{
                    borderRadius: 10,
                    overflow: 'hidden',
                    background: isActive ? '#ecfdf5' : '#ffffff',
                    border: isActive ? '2px solid #15803d' : '1px solid #e2e8f0',
                    boxShadow: isActive ? '0 2px 8px 0 rgba(21, 128, 61, 0.2)' : '0 1px 2px 0 rgba(0,0,0,0.04)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    position: 'relative',
                    textAlign: 'left'
                  }}
                >
                  <img
                    src={sample.url}
                    alt={sample.class_name}
                    style={{
                      width: '100%',
                      height: 72,
                      objectFit: 'cover',
                      display: 'block'
                    }}
                  />
                  <div style={{ padding: '6px 8px' }}>
                    <div style={{ fontSize: '0.65rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                      {sample.crop}
                    </div>
                    <div style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: isHealthy ? '#15803d' : '#0f172a',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }} title={sample.disease}>
                      {sample.disease}
                    </div>
                  </div>
                  {isActive && (
                    <div style={{
                      position: 'absolute',
                      top: 4,
                      right: 4,
                      background: '#15803d',
                      borderRadius: '50%',
                      padding: 2,
                      display: 'flex'
                    }}>
                      <CheckCircle2 size={13} color="#ffffff" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
