import React, { useState } from 'react';
import { FlaskConical, Sprout, Tractor, CheckCircle, Clock, ShieldCheck, AlertOctagon, Calculator, Volume2 } from 'lucide-react';

export default function TreatmentPlan({ treatment, diagnosis }) {
  const [tankSize, setTankSize] = useState(16); // default 16L knapsack sprayer
  const [fieldAcreage, setFieldAcreage] = useState(1);
  const [isSpeaking, setIsSpeaking] = useState(false);

  if (!treatment) return null;

  const urgencyColors = {
    Low: { bg: '#ecfdf5', text: '#15803d', border: '#bbf7d0' },
    Moderate: { bg: '#fffbeb', text: '#b45309', border: '#fde68a' },
    High: { bg: '#fff7ed', text: '#c2410c', border: '#fed7aa' },
    Critical: { bg: '#fef2f2', text: '#b91c1c', border: '#fecaca' },
    Emergency: { bg: '#fff1f2', text: '#be123c', border: '#fecdd3' }
  }[treatment.urgency] || { bg: '#fffbeb', text: '#b45309', border: '#fde68a' };

  // Calculate chemical dosage based on tank capacity
  const primaryChem = treatment.chemical && treatment.chemical.length > 0 ? treatment.chemical[0] : null;
  let doseRate = 2.0; // default 2g per liter
  if (primaryChem && primaryChem.dosage) {
    const match = primaryChem.dosage.match(/([\d\.]+)/);
    if (match) doseRate = parseFloat(match[1]);
  }

  const calculatedChemicalGrams = Math.round(tankSize * doseRate * 10) / 10;
  const estimatedTotalWaterLiters = Math.round(tankSize * fieldAcreage * 12); // ~180-200L per acre

  // Text-to-Speech Voice Reader
  const speakPrescription = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported in this browser.');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const textToSpeak = `Agronomic diagnosis for ${treatment.disease} at ${treatment.severity} severity stage. Urgency is ${treatment.urgency}. ${treatment.summary}. Recommended chemical treatment: ${primaryChem ? primaryChem.name : 'No chemical required'}. Application dosage: ${primaryChem ? primaryChem.dosage : 'Standard bio-control'}. Recommended spray interval: ${primaryChem ? primaryChem.interval : '7 to 10 days'}. Cultural recommendation: ${treatment.cultural && treatment.cultural[0] ? treatment.cultural[0] : 'Maintain proper drainage'}.`;

    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* 1. Header Banner with Voice Reader */}
      <div className="clean-card" style={{ padding: 22, background: '#ffffff' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ background: '#ecfdf5', border: '1px solid #bbf7d0', padding: 8, borderRadius: 10, color: '#15803d' }}>
              <FlaskConical size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                Agronomic Prescription & Dosage Plan
              </h3>
              <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>
                Tailored agronomic protocols for ({treatment.disease}, Severity: {treatment.severity})
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* Audio Voice Reader Button */}
            <button
              onClick={speakPrescription}
              style={{
                background: isSpeaking ? '#fee2e2' : '#ecfdf5',
                color: isSpeaking ? '#b91c1c' : '#15803d',
                border: isSpeaking ? '1px solid #fca5a5' : '1px solid #bbf7d0',
                padding: '6px 14px',
                borderRadius: 8,
                fontSize: '0.8rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                gap: 6
              }}
              title="Read prescription aloud"
            >
              <Volume2 size={16} />
              <span>{isSpeaking ? 'Stop Voice' : '🔊 Listen to Prescription'}</span>
            </button>

            {/* Urgency Badge */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: urgencyColors.bg,
              border: `1px solid ${urgencyColors.border}`,
              padding: '6px 14px',
              borderRadius: 8,
              color: urgencyColors.text,
              fontWeight: 700,
              fontSize: '0.78rem',
              textTransform: 'uppercase'
            }}>
              <AlertOctagon size={15} />
              <span>Urgency: {treatment.urgency}</span>
            </div>
          </div>
        </div>

        {/* Summary Banner */}
        {treatment.summary && (
          <div style={{
            background: '#f8fafc',
            borderLeft: `4px solid ${urgencyColors.text}`,
            borderTop: '1px solid #e2e8f0',
            borderRight: '1px solid #e2e8f0',
            borderBottom: '1px solid #e2e8f0',
            padding: '12px 16px',
            borderRadius: 8,
            fontSize: '0.85rem',
            color: '#334155'
          }}>
            {treatment.summary}
          </div>
        )}
      </div>

      {/* 2. Interactive Field Spray Tank & Chemical Dosage Calculator */}
      <div className="clean-card" style={{ padding: 22, background: '#ffffff', borderLeft: '5px solid #0284c7' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
          <div style={{ background: '#f0f9ff', border: '1px solid #bae6fd', padding: 6, borderRadius: 8, color: '#0284c7' }}>
            <Calculator size={18} />
          </div>
          <div>
            <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
              Field Spray Tank & Dosage Calculator
            </h4>
            <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0 }}>
              Calculate precise chemical formulation needed based on your sprayer equipment
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 18, alignItems: 'center' }}>
          {/* Controls */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: 6 }}>
              Select Sprayer Tank Capacity:
            </label>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
              {[5, 16, 50, 200, 500].map((liters) => (
                <button
                  key={liters}
                  onClick={() => setTankSize(liters)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: 6,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    background: tankSize === liters ? '#0284c7' : '#f1f5f9',
                    color: tankSize === liters ? '#ffffff' : '#475569',
                    border: tankSize === liters ? '1px solid #0284c7' : '1px solid #cbd5e1'
                  }}
                >
                  {liters === 16 ? '16L (Backpack)' : `${liters}L`}
                </button>
              ))}
            </div>

            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#334155', display: 'block', marginBottom: 4 }}>
              Farm Acreage to Spray:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <input
                type="number"
                min="0.25"
                max="50"
                step="0.25"
                value={fieldAcreage}
                onChange={(e) => setFieldAcreage(Math.max(0.1, parseFloat(e.target.value) || 1))}
                style={{
                  width: 90,
                  padding: '6px 10px',
                  borderRadius: 6,
                  border: '1px solid #cbd5e1',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: '#0f172a'
                }}
              />
              <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Acres</span>
            </div>
          </div>

          {/* Computed Results Card */}
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: 10,
            padding: 16,
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 12
          }}>
            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                Formulation Required per Tank
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0284c7' }}>
                {calculatedChemicalGrams} <span style={{ fontSize: '0.78rem', color: '#64748b' }}>grams / ml</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
                @ {doseRate} g/L for {tankSize}L water
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>
                Total Water Needed
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#15803d' }}>
                ~{estimatedTotalWaterLiters} <span style={{ fontSize: '0.78rem', color: '#64748b' }}>Liters</span>
              </div>
              <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: 2 }}>
                Estimated for {fieldAcreage} acre(s)
              </div>
            </div>

            <div style={{ gridColumn: 'span 2', paddingTop: 8, borderTop: '1px solid #e2e8f0', fontSize: '0.75rem', color: '#475569' }}>
              ⚠️ <strong>Tank-Mix Safety:</strong> Never tank-mix copper-based fungicides with acidic foliar fertilizers. Always conduct a 1-liter jar compatibility test first.
            </div>
          </div>
        </div>
      </div>

      {/* 3. Treatment Categories Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 18 }}>
        {/* Chemical Controls */}
        <div className="clean-card" style={{ padding: 18, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#0284c7' }}>
            <FlaskConical size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
              Chemical Control (Fungicides / Formulations)
            </h4>
          </div>

          {treatment.chemical && treatment.chemical.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {treatment.chemical.map((chem, idx) => (
                <div key={idx} style={{
                  background: '#f8fafc',
                  padding: 12,
                  borderRadius: 8,
                  border: '1px solid #e2e8f0'
                }}>
                  <div style={{ fontWeight: 700, color: '#0369a1', fontSize: '0.88rem', marginBottom: 4 }}>
                    {chem.name}
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4, fontSize: '0.76rem', color: '#475569' }}>
                    <div>💧 <strong>Dosage:</strong> {chem.dosage}</div>
                    <div>⏱️ <strong>Interval:</strong> {chem.interval}</div>
                    <div style={{ gridColumn: 'span 2', color: '#64748b' }}>
                      🛡️ <strong>PHI:</strong> {chem.phi}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ fontSize: '0.82rem', color: '#64748b', fontStyle: 'italic', padding: '10px 0' }}>
              ✓ No synthetic chemical intervention required for this diagnosis.
            </div>
          )}
        </div>

        {/* Biological & Organic Alternatives */}
        <div className="clean-card" style={{ padding: 18, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#15803d' }}>
            <Sprout size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
              Biological & Organic Interventions
            </h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {treatment.organic && treatment.organic.length > 0 ? (
              treatment.organic.map((org, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  fontSize: '0.82rem',
                  color: '#334155'
                }}>
                  <CheckCircle size={15} color="#15803d" style={{ marginTop: 3, flexShrink: 0 }} />
                  <span>{org}</span>
                </div>
              ))
            ) : (
              <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Routine organic monitoring.</div>
            )}
          </div>
        </div>

        {/* Cultural Management Practices */}
        <div className="clean-card" style={{ padding: 18, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#b45309' }}>
            <Tractor size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
              Cultural & Sanitation Practices
            </h4>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {treatment.cultural && treatment.cultural.length > 0 ? (
              treatment.cultural.map((cult, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  fontSize: '0.82rem',
                  color: '#334155'
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#d97706', marginTop: 6, flexShrink: 0 }} />
                  <span>{cult}</span>
                </div>
              ))
            ) : (
              <div style={{ fontSize: '0.82rem', color: '#64748b' }}>Standard agronomic practices.</div>
            )}
          </div>
        </div>

        {/* Prognosis & Recovery Outlook */}
        <div className="clean-card" style={{ padding: 18, background: '#ffffff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12, color: '#7c3aed' }}>
            <ShieldCheck size={18} />
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
              Agronomic Prognosis & Outlook
            </h4>
          </div>

          <div style={{
            background: '#ecfdf5',
            border: '1px solid #bbf7d0',
            padding: 12,
            borderRadius: 8,
            fontSize: '0.82rem',
            color: '#166534',
            lineHeight: 1.5
          }}>
            {treatment.prognosis || 'Favorable recovery if management practices are executed promptly.'}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, fontSize: '0.75rem', color: '#64748b' }}>
            <Clock size={14} />
            <span>Follow-up foliar inspection recommended within 7 to 10 days.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
