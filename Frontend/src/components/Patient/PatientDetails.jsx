import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPatientById } from '../../services/api';
import MedicationHistory from './MedicationHistory';
import './PatientDetails.css';

const PatientDetails = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadPatient();
  }, [patientId]);

  const loadPatient = async () => {
    try {
      const data = await getPatientById(patientId);
      setPatient(data);
    } catch (error) {
      console.error('Failed to load patient:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading patient details...</p>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="error-container">
        <h3>Patient not found</h3>
        <button onClick={() => navigate('/patients')}>Back to Patients</button>
      </div>
    );
  }

  return (
    <div className="patient-details-container">
      <button className="back-button" onClick={() => navigate('/patients')}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Back to Patients
      </button>

      <div className="patient-header">
        <div className="patient-header-avatar">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <div className="patient-header-info">
          <h1>{patient.name}</h1>
          <p>Patient ID: {patient.id}</p>
          <div className="patient-header-meta">
            <span>{patient.age} years old</span>
            <span>•</span>
            <span>{patient.gender}</span>
            <span>•</span>
            <span>Blood Type: {patient.bloodType || 'O+'}</span>
          </div>
        </div>
        <button 
          className="add-prescription-btn"
          onClick={() => navigate(`/patients/${patientId}/prescribe`)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Add Prescription
        </button>
      </div>

      <div className="tabs">
        <button 
          className={activeTab === 'overview' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('overview')}
        >
          Overview
        </button>
        <button 
          className={activeTab === 'medications' ? 'tab active' : 'tab'}
          onClick={() => setActiveTab('medications')}
        >
          Medication History
        </button>
      </div>

      {activeTab === 'overview' && (
        <div className="overview-content">
          <div className="info-cards">
            <div className="info-card">
              <h3>Medical Conditions</h3>
              <div className="condition-list">
                {patient.conditions && patient.conditions.length > 0 ? (
                  patient.conditions.map((condition, index) => (
                    <span key={index} className="condition-tag">{condition}</span>
                  ))
                ) : (
                  <p className="empty-text">No recorded conditions</p>
                )}
              </div>
            </div>

            <div className="info-card">
              <h3>Current Medications</h3>
              <div className="medication-list">
                {patient.currentMedications && patient.currentMedications.length > 0 ? (
                  patient.currentMedications.map((med, index) => (
                    <div key={index} className="medication-item">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                        <rect x="9" y="9" width="6" height="6"/>
                        <path d="M9 1v6M15 1v6M9 17v6M15 17v6M1 9h6M1 15h6M17 9h6M17 15h6"/>
                      </svg>
                      <span>{med}</span>
                    </div>
                  ))
                ) : (
                  <p className="empty-text">No current medications</p>
                )}
              </div>
            </div>

            <div className="info-card">
              <h3>Allergies</h3>
              <div className="allergy-list">
                {patient.allergies && patient.allergies.length > 0 ? (
                  patient.allergies.map((allergy, index) => (
                    <span key={index} className="allergy-tag">{allergy}</span>
                  ))
                ) : (
                  <p className="empty-text">No known allergies</p>
                )}
              </div>
            </div>

            <div className="info-card">
              <h3>Contact Information</h3>
              <div className="contact-info">
                <div className="contact-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span>{patient.phone || '(555) 123-4567'}</span>
                </div>
                <div className="contact-item">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                  <span>{patient.email || 'patient@email.com'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'medications' && (
        <MedicationHistory patientId={patientId} />
      )}
    </div>
  );
};

export default PatientDetails;
