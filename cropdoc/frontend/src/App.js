import React, { useState, useCallback, useRef } from 'react';
import axios from 'axios';
import { t } from './translations';
import './styles/App.css';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const CROPS_INFO = [
  { name: 'Apple', emoji: '🍎', te: 'యాపిల్' },
  { name: 'Corn', emoji: '🌽', te: 'మొక్కజొన్న' },
  { name: 'Tomato', emoji: '🍅', te: 'టమాటో' },
  { name: 'Potato', emoji: '🥔', te: 'బంగాళాదుంప' },
  { name: 'Grape', emoji: '🍇', te: 'ద్రాక్ష' },
  { name: 'Rice', emoji: '🌾', te: 'వరి' },
];

/* ============ LANGUAGE SELECT ============ */
function LanguageSelect({ onSelect }) {
  const [selected, setSelected] = useState('en');

  return (
    <div className="lang-select-screen">
      <div className="lang-card">
        <div className="lang-logo">
          <div className="lang-logo-icon">🌿</div>
          <div className="lang-logo-text">CropDoc</div>
        </div>

        <h1 className="lang-title">Select Your Language</h1>
        <p className="lang-subtitle">మీ భాష ఎంచుకోండి</p>

        <div className="lang-options">
          <div
            className={`lang-option ${selected === 'en' ? 'selected' : ''}`}
            onClick={() => setSelected('en')}
          >
            <span className="lang-flag">🇬🇧</span>
            <span className="lang-name">English</span>
            <span className="lang-native">English</span>
          </div>
          <div
            className={`lang-option ${selected === 'te' ? 'selected' : ''}`}
            onClick={() => setSelected('te')}
          >
            <span className="lang-flag">🇮🇳</span>
            <span className="lang-name">తెలుగు</span>
            <span className="lang-native">Telugu</span>
          </div>
        </div>

        <button className="lang-continue-btn" onClick={() => onSelect(selected)}>
          {selected === 'en' ? 'Continue →' : 'కొనసాగించండి →'}
        </button>
      </div>
    </div>
  );
}

/* ============ HEADER ============ */
function Header({ lang, onChangeLang }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <div className="header-brand">
          <div className="header-icon">🌿</div>
          <div>
            <div className="header-title">{t(lang, 'appName')}</div>
            <div className="header-subtitle">{t(lang, 'tagline')}</div>
          </div>
        </div>
        <button className="header-lang-btn" onClick={onChangeLang}>
          🌐 {lang === 'en' ? 'తెలుగు' : 'English'}
        </button>
      </div>
    </header>
  );
}

/* ============ UPLOAD PANEL ============ */
function UploadPanel({ lang, image, preview, onImageSelect, onDiagnose, loading, error }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/jpg', 'image/webp'].includes(file.type)) {
      alert('Please upload a JPEG, PNG, or WebP image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => onImageSelect(file, e.target.result);
    reader.readAsDataURL(file);
  }, [onImageSelect]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  return (
    <div>
      {/* Upload Card */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-header-icon">📷</div>
          <div className="card-header-title">{t(lang, 'uploadTitle')}</div>
        </div>
        <div className="card-body">
          <p style={{ fontSize: 14, color: 'var(--text-light)', marginBottom: 16 }}>
            {t(lang, 'uploadSubtitle')}
          </p>

          {!preview ? (
            <div
              className={`upload-zone ${dragActive ? 'drag-active' : ''}`}
              onClick={() => fileInputRef.current.click()}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <span className="upload-zone-icon">🌾</span>
              <p className="upload-zone-text">{t(lang, 'dragDrop')}</p>
              <p className="upload-zone-sub">{t(lang, 'orClick')}</p>
              <p className="upload-zone-sub" style={{ marginTop: 8, color: 'var(--green-light)' }}>
                {t(lang, 'supportedFormats')}
              </p>
            </div>
          ) : (
            <div className="upload-preview">
              <img src={preview} alt="Plant" />
              <div className="preview-overlay">
                <button
                  className="preview-overlay-btn"
                  onClick={() => fileInputRef.current.click()}
                >
                  {t(lang, 'changeImage')}
                </button>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            style={{ display: 'none' }}
            onChange={(e) => handleFile(e.target.files?.[0])}
          />

          {error && (
            <div className="error-banner">
              ⚠️ {error}
            </div>
          )}

          <button
            className="diagnose-btn"
            onClick={onDiagnose}
            disabled={!image || loading}
          >
            {loading ? (
              <>
                <div className="spinner" />
                {t(lang, 'diagnosing')}
              </>
            ) : (
              <>🔍 {t(lang, 'diagnoseBtn')}</>
            )}
          </button>
        </div>
      </div>

      {/* Tips Card */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <div className="card-header-icon">💡</div>
          <div className="card-header-title">{t(lang, 'tipsTitle')}</div>
        </div>
        <div className="card-body">
          <div className="tips-list">
            {[
              t(lang, 'tip1'),
              t(lang, 'tip2'),
              t(lang, 'tip3'),
              t(lang, 'tip4'),
            ].map((tip, i) => (
              <div key={i} className="tip-item">
                <span className="tip-icon">
                  {['📸', '🍃', '☀️', '🔬'][i]}
                </span>
                <span className="tip-text">{tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Supported Crops */}
      <div className="card">
        <div className="card-header">
          <div className="card-header-icon">🌱</div>
          <div className="card-header-title">{t(lang, 'supportedCrops')}</div>
        </div>
        <div className="card-body">
          <div className="crops-grid">
            {CROPS_INFO.map((crop) => (
              <div key={crop.name} className="crop-chip">
                <span className="crop-chip-emoji">{crop.emoji}</span>
                {lang === 'te' ? crop.te : crop.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============ RESULT PANEL ============ */
function ResultPanel({ lang, result, onNewScan, onDownload }) {
  if (!result) {
    return (
      <div className="card" style={{ height: '100%' }}>
        <div className="card-header">
          <div className="card-header-icon">📊</div>
          <div className="card-header-title">{t(lang, 'diagnosisResult')}</div>
        </div>
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-title">
            {lang === 'te' ? 'ఫలితాల కోసం వేచి ఉంది' : 'Awaiting Analysis'}
          </div>
          <div className="empty-state-sub">
            {lang === 'te'
              ? 'మొక్క చిత్రాన్ని అప్‌లోడ్ చేసి నిర్ధారించు నొక్కండి'
              : 'Upload a plant image and click Diagnose'}
          </div>
        </div>
      </div>
    );
  }

  const info = result.disease_info;
  const isHealthy = info.severity === 'None' || info.severity === 'లేదు';
  const severityClass = (info.severity || '').toLowerCase().replace(' ', '');

  return (
    <div className="results-container">
      {/* Disease Header */}
      {isHealthy ? (
        <div className="healthy-banner">
          <span className="healthy-icon">✅</span>
          <div className="healthy-title">{info.name}</div>
          <div className="healthy-sub">
            {lang === 'te'
              ? 'మీ పంట ఆరోగ్యంగా కనిపిస్తోంది!'
              : 'Your crop appears healthy!'}
          </div>
        </div>
      ) : (
        <div className="result-disease-header">
          <div className="result-plant-label">
            {lang === 'te' ? 'మొక్క' : 'PLANT'}: {info.plant}
          </div>
          <div className="result-disease-name">{info.name}</div>
          <div className="result-badges">
            <span className="badge badge-confidence">
              {t(lang, 'confidence')}: {result.confidence}%
            </span>
            <span className={`badge badge-severity ${severityClass}`}>
              {t(lang, 'severity')}: {info.severity}
            </span>
          </div>
        </div>
      )}

      {/* Visual Observations */}
      {result.visual_observations && (
        <div className="result-section">
          <div className="result-section-title">🔭 {t(lang, 'visualObservations')}</div>
          <div className="observations-text">{result.visual_observations}</div>
        </div>
      )}

      {/* Symptoms */}
      {info.symptoms?.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">🩺 {t(lang, 'symptoms')}</div>
          <ul className="result-list">
            {info.symptoms.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {/* Treatment */}
      {info.treatment?.length > 0 && !isHealthy && (
        <div className="result-section">
          <div className="result-section-title">💊 {t(lang, 'treatment')}</div>
          <ul className="result-list treatment">
            {info.treatment.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {/* Organic Treatment */}
      {info.organic_treatment?.length > 0 && !isHealthy && (
        <div className="result-section">
          <div className="result-section-title">🌿 {t(lang, 'organicTreatment')}</div>
          <ul className="result-list organic">
            {info.organic_treatment.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {/* Prevention */}
      {info.prevention?.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">🛡️ {t(lang, 'prevention')}</div>
          <ul className="result-list prevention">
            {info.prevention.map((s, i) => <li key={i}>{s}</li>)}
          </ul>
        </div>
      )}

      {/* Top Predictions */}
      {result.top_3?.length > 0 && (
        <div className="result-section">
          <div className="result-section-title">📈 {t(lang, 'topPredictions')}</div>
          <div className="top-predictions">
            {result.top_3.map((item, i) => (
              <div key={i} className="prediction-item">
                <div className="prediction-rank">{i + 1}</div>
                <div className="prediction-info">
                  <div className="prediction-name">{item.display_name || item.class}</div>
                  <div className="prediction-bar-wrap">
                    <div
                      className="prediction-bar"
                      style={{ width: `${item.confidence}%` }}
                    />
                  </div>
                </div>
                <div className="prediction-pct">{item.confidence}%</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="action-buttons">
        <button className="action-btn action-btn-primary" onClick={onNewScan}>
          📷 {t(lang, 'newScan')}
        </button>
        <button className="action-btn action-btn-secondary" onClick={onDownload}>
          📄 {t(lang, 'downloadReport')}
        </button>
      </div>
    </div>
  );
}

/* ============ MAIN APP ============ */
export default function App() {
  const [lang, setLang] = useState(null);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLangSelect = (selectedLang) => {
    setLang(selectedLang);
  };

  const handleImageSelect = (file, previewUrl) => {
    setImage(file);
    setPreview(previewUrl);
    setResult(null);
    setError(null);
  };

  const handleDiagnose = async () => {
    if (!image) {
      setError(t(lang, 'errorNoImage'));
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append('image', image);
      formData.append('language', lang);

      const response = await axios.post(`${API_BASE}/predict/`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 60000,
      });
      setResult(response.data);
    } catch (err) {
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.code === 'ECONNABORTED') {
        setError(t(lang, 'errorServer'));
      } else {
        setError(t(lang, 'errorUpload'));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNewScan = () => {
    setImage(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  const handleDownloadReport = () => {
    if (!result) return;
    const info = result.disease_info;
    const report = `
CropDoc Disease Detection Report
==================================
Generated: ${new Date().toLocaleString()}
Language: ${lang === 'te' ? 'Telugu' : 'English'}

DIAGNOSIS
---------
Disease: ${info.name}
Plant: ${info.plant}
Confidence: ${result.confidence}%
Severity: ${info.severity}

DESCRIPTION
-----------
${info.description}

AI OBSERVATIONS
---------------
${result.visual_observations || 'N/A'}

SYMPTOMS
--------
${info.symptoms?.map(s => `• ${s}`).join('\n') || 'N/A'}

TREATMENT
---------
${info.treatment?.map(s => `• ${s}`).join('\n') || 'N/A'}

ORGANIC TREATMENT
-----------------
${info.organic_treatment?.map(s => `• ${s}`).join('\n') || 'N/A'}

PREVENTION
----------
${info.prevention?.map(s => `• ${s}`).join('\n') || 'N/A'}

----------------------------------
Powered by CropDoc AI
Disclaimer: Consult an agricultural expert for critical decisions.
    `.trim();

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cropdoc-report-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!lang) {
    return <LanguageSelect onSelect={handleLangSelect} />;
  }

  return (
    <div>
      <Header lang={lang} onChangeLang={() => setLang(null)} />

      <div className="app-container">
        <div className="main-content">
          {/* Left: Upload */}
          <UploadPanel
            lang={lang}
            image={image}
            preview={preview}
            onImageSelect={handleImageSelect}
            onDiagnose={handleDiagnose}
            loading={loading}
            error={error}
          />

          {/* Right: Results */}
          <ResultPanel
            lang={lang}
            result={result}
            onNewScan={handleNewScan}
            onDownload={handleDownloadReport}
          />
        </div>
      </div>

      <footer className="app-footer">
        <p>{t(lang, 'disclaimer')}</p>
        <p style={{ marginTop: 6, color: 'var(--green-light)', fontWeight: 600 }}>
          {t(lang, 'poweredBy')} 🌿
        </p>
      </footer>
    </div>
  );
}
