import React, { useState, useEffect } from 'react';
import { getMedicationHistory } from '../../services/api';
import './MedicationHistory.css';

const MedicationHistory = ({ patientId }) => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [patientId]);

  const loadHistory = async () => {
    try {
      const data = await getMedicationHistory(patientId);
      setHistory(data);
    } catch (error) {
      console.error('Failed to load medication history:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Critical': return '#dc2626';
      case 'High': return '#ea580c';
      case 'Moderate': return '#eab308';
      case 'Low': return '#16a34a';
      default: return '#6b7280';
    }
  };

  const getRiskIcon = (riskLevel) => {
    switch (riskLevel) {
      case 'Critical':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
            <line x1="12" y1="9" x2="12" y2="13"/>
            <line x1="12" y1="17" x2="12.01" y2="17"/>
          </svg>
        );
      case 'High':
      case 'Moderate':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
        );
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
            <polyline points="22 4 12 14.01 9 11.01"/>
          </svg>
        );
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading medication history...</p>
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="empty-history">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
          <rect x="9" y="9" width="6" height="6"/>
          <path d="M9 1v6M15 1v6M9 17v6M15 17v6M1 9h6M1 15h6M17 9h6M17 15h6"/>
        </svg>
        <h3>No Medication History</h3>
        <p>No prescriptions have been recorded for this patient yet.</p>
      </div>
    );
  }

  return (
    <div className="medication-history">
      <div className="history-timeline">
        {history.map((record, index) => (
          <div key={record.id || index} className="history-record">
            <div className="timeline-marker" style={{ background: getRiskColor(record.riskLevel) }} />
            
            <div className="history-card">
              <div className="history-header">
                <div className="history-date">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                    <line x1="16" y1="2" x2="16" y2="6"/>
                    <line x1="8" y1="2" x2="8" y2="6"/>
                    <line x1="3" y1="10" x2="21" y2="10"/>
                  </svg>
                  <span>{new Date(record.date).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}</span>
                </div>
                
                <div 
                  className="risk-indicator"
                  style={{ 
                    backgroundColor: `${getRiskColor(record.riskLevel)}15`, 
                    color: getRiskColor(record.riskLevel) 
                  }}
                >
                  {getRiskIcon(record.riskLevel)}
                  <span>{record.riskLevel} Risk</span>
                </div>
              </div>

              <div className="prescribed-medications">
                <h4>Prescribed Medications</h4>
                <div className="medication-grid">
                  {record.medications.map((med, idx) => (
                    <div key={idx} className="med-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                        <rect x="9" y="9" width="6" height="6"/>
                      </svg>
                      <div className="med-details">
                        <span className="med-name">{med.name}</span>
                        <span className="med-dosage">{med.dosage}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {record.alerts && record.alerts.length > 0 && (
                <div className="alerts-section">
                  <h4>Clinical Alerts</h4>
                  <div className="alerts-list">
                    {record.alerts.map((alert, idx) => (
                      <div 
                        key={idx} 
                        className="alert-item"
                        style={{ borderLeftColor: getRiskColor(alert.severity) }}
                      >
                        <div className="alert-header-small">
                          <span className="alert-type">{alert.type}</span>
                          <span 
                            className="alert-severity"
                            style={{ color: getRiskColor(alert.severity) }}
                          >
                            {alert.severity}
                          </span>
                        </div>
                        <p className="alert-description">{alert.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="history-footer">
                <span className="prescribed-by">
                  Prescribed by: Dr. {record.prescribedBy || 'Unknown'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicationHistory;
