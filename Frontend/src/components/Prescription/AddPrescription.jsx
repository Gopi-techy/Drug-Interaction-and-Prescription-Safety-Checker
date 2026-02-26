import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPatientById, analyzePrescription, searchDrugs } from '../../services/api';
import RiskDashboard from './RiskDashboard';
import './AddPrescription.css';

const AddPrescription = () => {
  const { patientId } = useParams();
  const navigate = useNavigate();
  
  const [patient, setPatient] = useState(null);
  const [medications, setMedications] = useState([
    { drugName: '', dosage: '', frequency: '', duration: '' }
  ]);
  const [drugSuggestions, setDrugSuggestions] = useState([]);
  const [searchingIndex, setSearchingIndex] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [riskAnalysis, setRiskAnalysis] = useState(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    loadPatient();
  }, [patientId]);

  const loadPatient = async () => {
    try {
      const data = await getPatientById(patientId);
      setPatient(data);
    } catch (error) {
      console.error('Failed to load patient:', error);
    }
  };

  const handleDrugSearch = async (value, index) => {
    if (value.length < 2) {
      setDrugSuggestions([]);
      return;
    }

    setSearchingIndex(index);
    try {
      const results = await searchDrugs(value);
      setDrugSuggestions(results);
    } catch (error) {
      console.error('Drug search failed:', error);
    }
  };

  const selectDrug = (drugName, index) => {
    const updatedMeds = [...medications];
    updatedMeds[index].drugName = drugName;
    setMedications(updatedMeds);
    setDrugSuggestions([]);
    setSearchingIndex(null);
  };

  const updateMedication = (index, field, value) => {
    const updatedMeds = [...medications];
    updatedMeds[index][field] = value;
    setMedications(updatedMeds);
  };

  const addMedicationField = () => {
    setMedications([...medications, { drugName: '', dosage: '', frequency: '', duration: '' }]);
  };

  const removeMedicationField = (index) => {
    if (medications.length > 1) {
      setMedications(medications.filter((_, i) => i !== index));
    }
  };

  const handleAnalyze = async () => {
    const validMeds = medications.filter(m => m.drugName && m.dosage);
    
    if (validMeds.length === 0) {
      alert('Please add at least one medication with name and dosage');
      return;
    }

    setAnalyzing(true);
    try {
      const result = await analyzePrescription({
        patientId: patientId,
        medications: validMeds,
        patientData: patient
      });
      setRiskAnalysis(result);
      setShowResults(true);
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze prescription. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleSavePrescription = async () => {
    // Save prescription logic would go here
    alert('Prescription saved successfully!');
    navigate(`/patients/${patientId}`);
  };

  if (!patient) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading patient data...</p>
      </div>
    );
  }

  return (
    <div className="add-prescription-container">
      <button className="back-button" onClick={() => navigate(`/patients/${patientId}`)}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M19 12H5M12 19l-7-7 7-7"/>
        </svg>
        Back to Patient
      </button>

      <div className="prescription-layout">
        <div className="prescription-form-section">
          <div className="section-header">
            <h2>New Prescription</h2>
            <p className="patient-name-small">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
              {patient.name}
            </p>
          </div>

          <div className="patient-summary-card">
            <h3>Patient Summary</h3>
            <div className="summary-grid">
              <div className="summary-item">
                <span className="summary-label">Age</span>
                <span className="summary-value">{patient.age} years</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Gender</span>
                <span className="summary-value">{patient.gender}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Conditions</span>
                <span className="summary-value">{patient.conditions?.length || 0}</span>
              </div>
              <div className="summary-item">
                <span className="summary-label">Current Meds</span>
                <span className="summary-value">{patient.currentMedications?.length || 0}</span>
              </div>
            </div>
            
            {patient.allergies && patient.allergies.length > 0 && (
              <div className="allergy-warning">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <div>
                  <strong>Known Allergies:</strong>
                  <p>{patient.allergies.join(', ')}</p>
                </div>
              </div>
            )}
          </div>

          <div className="medications-section">
            <h3>Medications to Prescribe</h3>
            
            {medications.map((med, index) => (
              <div key={index} className="medication-input-group">
                <div className="medication-row-header">
                  <span className="med-number">#{index + 1}</span>
                  {medications.length > 1 && (
                    <button
                      type="button"
                      className="remove-med-btn"
                      onClick={() => removeMedicationField(index)}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  )}
                </div>

                <div className="input-field">
                  <label>Drug Name*</label>
                  <div className="autocomplete-wrapper">
                    <input
                      type="text"
                      value={med.drugName}
                      onChange={(e) => {
                        updateMedication(index, 'drugName', e.target.value);
                        handleDrugSearch(e.target.value, index);
                      }}
                      placeholder="Start typing drug name..."
                      required
                    />
                    {searchingIndex === index && drugSuggestions.length > 0 && (
                      <div className="autocomplete-dropdown">
                        {drugSuggestions.map((drug, idx) => (
                          <div
                            key={idx}
                            className="autocomplete-item"
                            onClick={() => selectDrug(drug.name, index)}
                          >
                            <span className="drug-name">{drug.name}</span>
                            <span className="drug-generic">{drug.generic}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="input-row">
                  <div className="input-field">
                    <label>Dosage*</label>
                    <input
                      type="text"
                      value={med.dosage}
                      onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                      placeholder="e.g., 500mg"
                      required
                    />
                  </div>

                  <div className="input-field">
                    <label>Frequency</label>
                    <select
                      value={med.frequency}
                      onChange={(e) => updateMedication(index, 'frequency', e.target.value)}
                    >
                      <option value="">Select frequency</option>
                      <option value="once daily">Once daily</option>
                      <option value="twice daily">Twice daily</option>
                      <option value="three times daily">Three times daily</option>
                      <option value="four times daily">Four times daily</option>
                      <option value="as needed">As needed</option>
                    </select>
                  </div>

                  <div className="input-field">
                    <label>Duration</label>
                    <input
                      type="text"
                      value={med.duration}
                      onChange={(e) => updateMedication(index, 'duration', e.target.value)}
                      placeholder="e.g., 7 days"
                    />
                  </div>
                </div>
              </div>
            ))}

            <button type="button" className="add-med-button" onClick={addMedicationField}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
              Add Another Medication
            </button>
          </div>

          <div className="action-buttons">
            <button
              className="analyze-button"
              onClick={handleAnalyze}
              disabled={analyzing}
            >
              {analyzing ? (
                <>
                  <div className="button-spinner"></div>
                  Analyzing...
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                  Analyze Prescription
                </>
              )}
            </button>
          </div>
        </div>

        {showResults && riskAnalysis && (
          <div className="risk-analysis-section">
            <RiskDashboard 
              analysis={riskAnalysis} 
              onSave={handleSavePrescription}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default AddPrescription;
