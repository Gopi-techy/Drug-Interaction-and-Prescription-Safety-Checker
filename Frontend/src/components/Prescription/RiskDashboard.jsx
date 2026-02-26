import React from 'react';
import AlertPanel from '../Alerts/AlertPanel';
import './RiskDashboard.css';

const RiskDashboard = ({ analysis, onSave }) => {
  const getRiskColor = (level) => {
    switch (level) {
      case 'Critical': return '#dc2626';
      case 'High': return '#ea580c';
      case 'Moderate': return '#eab308';
      case 'Low': return '#16a34a';
      default: return '#6b7280';
    }
  };

  const getRiskGradient = (level) => {
    switch (level) {
      case 'Critical': return 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)';
      case 'High': return 'linear-gradient(135deg, #ea580c 0%, #c2410c 100%)';
      case 'Moderate': return 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)';
      case 'Low': return 'linear-gradient(135deg, #16a34a 0%, #15803d 100%)';
      default: return 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)';
    }
  };

  const getRiskIcon = (level) => {
    switch (level) {
      case 'Critical':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        );
      case 'High':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        );
      case 'Moderate':
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <path d="M12 9v4"/>
            <path d="M12 17h.01"/>
          </svg>
        );
      default:
        return (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        );
    }
  };

  return (
    <div className="risk-dashboard">
      <div className="risk-header-card" style={{ background: getRiskGradient(analysis.riskLevel) }}>
        <div className="risk-icon">
          {getRiskIcon(analysis.riskLevel)}
        </div>
        <div className="risk-level-text">
          <h2>Risk Assessment</h2>
          <h1>{analysis.riskLevel} Risk</h1>
          <p className="risk-score">Risk Score: {analysis.riskScore}/100</p>
        </div>
      </div>

      <div className="risk-metrics-card">
        <h3>Risk Factors</h3>
        <div className="metrics-grid">
          <div className="metric-item">
            <div className="metric-icon" style={{ background: '#dbeafe', color: '#1e40af' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                <rect x="9" y="9" width="6" height="6"/>
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Drug Interactions</span>
              <span className="metric-value">{analysis.interactionCount || 0}</span>
            </div>
          </div>

          <div className="metric-item">
            <div className="metric-icon" style={{ background: '#fef3c7', color: '#92400e' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Contraindications</span>
              <span className="metric-value">{analysis.contraindicationCount || 0}</span>
            </div>
          </div>

          <div className="metric-item">
            <div className="metric-icon" style={{ background: '#fce7f3', color: '#9f1239' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Dosage Warnings</span>
              <span className="metric-value">{analysis.dosageWarnings || 0}</span>
            </div>
          </div>

          <div className="metric-item">
            <div className="metric-icon" style={{ background: '#dcfce7', color: '#166534' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
                <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
              </svg>
            </div>
            <div className="metric-info">
              <span className="metric-label">Patient Factors</span>
              <span className="metric-value">{analysis.patientFactors || 0}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="risk-breakdown-card">
        <h3>Risk Breakdown</h3>
        <div className="risk-bars">
          <div className="risk-bar-item">
            <div className="risk-bar-header">
              <span>Drug-Drug Interactions</span>
              <span className="risk-percentage">{analysis.interactionRisk || 0}%</span>
            </div>
            <div className="risk-bar-track">
              <div 
                className="risk-bar-fill"
                style={{ 
                  width: `${analysis.interactionRisk || 0}%`,
                  background: getRiskGradient(analysis.interactionSeverity || 'Low')
                }}
              />
            </div>
          </div>

          <div className="risk-bar-item">
            <div className="risk-bar-header">
              <span>Contraindications</span>
              <span className="risk-percentage">{analysis.contraindicationRisk || 0}%</span>
            </div>
            <div className="risk-bar-track">
              <div 
                className="risk-bar-fill"
                style={{ 
                  width: `${analysis.contraindicationRisk || 0}%`,
                  background: getRiskGradient(analysis.contraindicationSeverity || 'Low')
                }}
              />
            </div>
          </div>

          <div className="risk-bar-item">
            <div className="risk-bar-header">
              <span>Dosage Safety</span>
              <span className="risk-percentage">{analysis.dosageRisk || 0}%</span>
            </div>
            <div className="risk-bar-track">
              <div 
                className="risk-bar-fill"
                style={{ 
                  width: `${analysis.dosageRisk || 0}%`,
                  background: getRiskGradient(analysis.dosageSeverity || 'Low')
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {analysis.alerts && analysis.alerts.length > 0 && (
        <AlertPanel alerts={analysis.alerts} />
      )}

      <div className="dashboard-actions">
        <button className="cancel-button" onClick={() => window.location.reload()}>
          Revise Prescription
        </button>
        <button 
          className="save-button"
          onClick={onSave}
          disabled={analysis.riskLevel === 'Critical'}
        >
          {analysis.riskLevel === 'Critical' ? 'Cannot Save - Critical Risk' : 'Save Prescription'}
        </button>
      </div>

      {analysis.recommendations && analysis.recommendations.length > 0 && (
        <div className="recommendations-card">
          <h3>Clinical Recommendations</h3>
          <ul className="recommendations-list">
            {analysis.recommendations.map((rec, index) => (
              <li key={index}>{rec}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default RiskDashboard;
