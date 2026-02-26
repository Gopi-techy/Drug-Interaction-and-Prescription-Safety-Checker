import React, { useState } from 'react';
import './AlertPanel.css';

const AlertPanel = ({ alerts }) => {
  const [expandedAlerts, setExpandedAlerts] = useState(new Set());

  const toggleAlert = (index) => {
    const newExpanded = new Set(expandedAlerts);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedAlerts(newExpanded);
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical': return '#dc2626';
      case 'High': return '#ea580c';
      case 'Moderate': return '#eab308';
      case 'Low': return '#16a34a';
      default: return '#6b7280';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'Critical':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        );
      case 'High':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        );
      case 'Moderate':
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
            <path d="M12 9v4"/>
            <path d="M12 17h.01"/>
          </svg>
        );
      default:
        return (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        );
    }
  };

  if (!alerts || alerts.length === 0) {
    return null;
  }

  return (
    <div className="alert-panel">
      <div className="alert-panel-header">
        <h3>Clinical Alerts</h3>
        <span className="alert-count">{alerts.length} Alert{alerts.length > 1 ? 's' : ''}</span>
      </div>

      <div className="alerts-container">
        {alerts.map((alert, index) => (
          <div
            key={index}
            className={`alert-card ${expandedAlerts.has(index) ? 'expanded' : ''}`}
            style={{ borderLeftColor: getSeverityColor(alert.severity) }}
          >
            <div className="alert-header" onClick={() => toggleAlert(index)}>
              <div className="alert-title-section">
                <div 
                  className="alert-severity-icon"
                  style={{ color: getSeverityColor(alert.severity) }}
                >
                  {getSeverityIcon(alert.severity)}
                </div>
                <div className="alert-title-text">
                  <h4>{alert.type}</h4>
                  <span 
                    className="severity-badge"
                    style={{ 
                      backgroundColor: `${getSeverityColor(alert.severity)}15`,
                      color: getSeverityColor(alert.severity)
                    }}
                  >
                    {alert.severity}
                  </span>
                </div>
              </div>
              <button className="expand-button">
                <svg 
                  width="20" 
                  height="20" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  style={{ transform: expandedAlerts.has(index) ? 'rotate(180deg)' : 'rotate(0deg)' }}
                >
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </button>
            </div>

            <div className="alert-body">
              <p className="alert-description">{alert.description}</p>

              {expandedAlerts.has(index) && (
                <div className="alert-details">
                  {alert.drugA && alert.drugB && (
                    <div className="alert-detail-item">
                      <span className="detail-label">Interaction:</span>
                      <span className="detail-value">{alert.drugA} + {alert.drugB}</span>
                    </div>
                  )}

                  {alert.mechanism && (
                    <div className="alert-detail-item">
                      <span className="detail-label">Mechanism:</span>
                      <span className="detail-value">{alert.mechanism}</span>
                    </div>
                  )}

                  {alert.recommendation && (
                    <div className="alert-recommendation">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 16v-4"/>
                        <path d="M12 8h.01"/>
                      </svg>
                      <span>{alert.recommendation}</span>
                    </div>
                  )}

                  {alert.references && alert.references.length > 0 && (
                    <div className="alert-references">
                      <span className="references-label">References:</span>
                      <ul>
                        {alert.references.map((ref, idx) => (
                          <li key={idx}>{ref}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertPanel;
