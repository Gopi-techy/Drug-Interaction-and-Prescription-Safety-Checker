import React, { useState } from 'react';
import { analyzePrescription, searchDrugs } from '../../services/api';
import RiskDashboard from './RiskDashboard';
import './PrescriptionChecker.css';

const PrescriptionChecker = () => {
  const [patientInfo, setPatientInfo] = useState({
    name: '',
    age: '',
    gender: '',
    weight: '',
    conditions: '',
    allergies: ''
  });

  const [medications, setMedications] = useState([
    { drugName: '', dosage: '', frequency: 'Once daily', duration: '', notes: '' }
  ]);

  const [drugSuggestions, setDrugSuggestions] = useState([]);
  const [searchingIndex, setSearchingIndex] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [riskAnalysis, setRiskAnalysis] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const frequencies = [
    'Once daily',
    'Twice daily',
    'Three times daily',
    'Four times daily',
    'Every 4 hours',
    'Every 6 hours',
    'Every 8 hours',
    'Every 12 hours',
    'As needed',
    'Before meals',
    'After meals',
    'At bedtime'
  ];

  const handlePatientInfoChange = (e) => {
    setPatientInfo({
      ...patientInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleMedicationChange = (index, field, value) => {
    const updatedMeds = [...medications];
    updatedMeds[index][field] = value;
    setMedications(updatedMeds);

    // Trigger drug search for drugName field
    if (field === 'drugName') {
      handleDrugSearch(value, index);
    }
  };

  const handleDrugSearch = async (value, index) => {
    if (value.length < 2) {
      setDrugSuggestions([]);
      setSearchingIndex(null);
      return;
    }

    setSearchingIndex(index);
    try {
      const results = await searchDrugs(value);
      setDrugSuggestions(results);
    } catch (error) {
      console.error('Drug search failed:', error);
      setDrugSuggestions([]);
    }
  };

  const selectDrug = (drugName, index) => {
    const updatedMeds = [...medications];
    updatedMeds[index].drugName = drugName;
    setMedications(updatedMeds);
    setDrugSuggestions([]);
    setSearchingIndex(null);
  };

  const addMedication = () => {
    setMedications([
      ...medications,
      { drugName: '', dosage: '', frequency: 'Once daily', duration: '', notes: '' }
    ]);
  };

  const removeMedication = (index) => {
    if (medications.length > 1) {
      setMedications(medications.filter((_, i) => i !== index));
    }
  };

  const analyzePrescriptions = async () => {
    // Validate inputs
    const validMeds = medications.filter(med => med.drugName && med.dosage);
    
    if (validMeds.length === 0) {
      alert('Please enter at least one medication with dosage');
      return;
    }

    if (!patientInfo.age || !patientInfo.gender) {
      alert('Please enter patient age and gender');
      return;
    }

    setAnalyzing(true);
    setShowResults(false);

    try {
      const analysis = await analyzePrescription({
        patient: {
          age: parseInt(patientInfo.age),
          gender: patientInfo.gender,
          weight: patientInfo.weight ? parseFloat(patientInfo.weight) : null,
          conditions: patientInfo.conditions.split(',').map(c => c.trim()).filter(c => c),
          allergies: patientInfo.allergies.split(',').map(a => a.trim()).filter(a => a)
        },
        medications: validMeds
      });

      setRiskAnalysis(analysis);
      setShowResults(true);
    } catch (error) {
      console.error('Analysis failed:', error);
      alert('Failed to analyze prescription. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const resetForm = () => {
    setPatientInfo({
      name: '',
      age: '',
      gender: '',
      weight: '',
      conditions: '',
      allergies: ''
    });
    setMedications([
      { drugName: '', dosage: '', frequency: 'Once daily', duration: '', notes: '' }
    ]);
    setRiskAnalysis(null);
    setShowResults(false);
  };

  return (
    <div className="prescription-checker-container">
      <div className="checker-header">
        <div className="header-content">
          <div className="header-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
              <rect x="9" y="9" width="6" height="6"/>
              <path d="M9 1v6M15 1v6M9 17v6M15 17v6M1 9h6M1 15h6M17 9h6M17 15h6"/>
            </svg>
          </div>
          <div>
            <h1>Prescription Safety Checker</h1>
            <p>AI-powered drug interaction and safety analysis</p>
          </div>
        </div>
      </div>

      <div className="checker-content">
        <div className="checker-form-section">
          {/* Patient Information */}
          <div className="form-card">
            <div className="card-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="9" cy="7" r="4"/>
              </svg>
              <h3>Patient Information</h3>
            </div>

            <div className="form-grid">
              <div className="form-field">
                <label>Patient Name (Optional)</label>
                <input
                  type="text"
                  name="name"
                  value={patientInfo.name}
                  onChange={handlePatientInfoChange}
                  placeholder="Enter patient name"
                />
              </div>

              <div className="form-field">
                <label>Age <span className="required">*</span></label>
                <input
                  type="number"
                  name="age"
                  value={patientInfo.age}
                  onChange={handlePatientInfoChange}
                  placeholder="Enter age"
                  required
                />
              </div>

              <div className="form-field">
                <label>Gender <span className="required">*</span></label>
                <select
                  name="gender"
                  value={patientInfo.gender}
                  onChange={handlePatientInfoChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-field">
                <label>Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  value={patientInfo.weight}
                  onChange={handlePatientInfoChange}
                  placeholder="Enter weight in kg"
                  step="0.1"
                />
              </div>

              <div className="form-field full-width">
                <label>Medical Conditions</label>
                <input
                  type="text"
                  name="conditions"
                  value={patientInfo.conditions}
                  onChange={handlePatientInfoChange}
                  placeholder="e.g., Diabetes, Hypertension, Kidney Disease (separate with commas)"
                />
              </div>

              <div className="form-field full-width">
                <label>Known Allergies</label>
                <input
                  type="text"
                  name="allergies"
                  value={patientInfo.allergies}
                  onChange={handlePatientInfoChange}
                  placeholder="e.g., Penicillin, Aspirin (separate with commas)"
                />
              </div>
            </div>
          </div>

          {/* Medications */}
          <div className="form-card">
            <div className="card-header">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2"/>
                <rect x="9" y="9" width="6" height="6"/>
              </svg>
              <h3>Medications to Check</h3>
              <button className="btn-add-med" onClick={addMedication}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="12" y1="5" x2="12" y2="19"/>
                  <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
                Add Medication
              </button>
            </div>

            <div className="medications-list">
              {medications.map((med, index) => (
                <div key={index} className="medication-item">
                  <div className="med-number">{index + 1}</div>
                  
                  <div className="med-fields">
                    <div className="form-field">
                      <label>Drug Name <span className="required">*</span></label>
                      <div className="autocomplete-wrapper">
                        <input
                          type="text"
                          value={med.drugName}
                          onChange={(e) => handleMedicationChange(index, 'drugName', e.target.value)}
                          placeholder="Start typing drug name..."
                          required
                        />
                        {searchingIndex === index && drugSuggestions.length > 0 && (
                          <div className="drug-suggestions">
                            {drugSuggestions.map((drug, idx) => (
                              <div
                                key={idx}
                                className="suggestion-item"
                                onClick={() => selectDrug(drug.name, index)}
                              >
                                <strong>{drug.name}</strong>
                                {drug.genericName && (
                                  <span className="generic-name">({drug.genericName})</span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Dosage <span className="required">*</span></label>
                      <input
                        type="text"
                        value={med.dosage}
                        onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                        placeholder="e.g., 500mg"
                        required
                      />
                    </div>

                    <div className="form-field">
                      <label>Frequency</label>
                      <select
                        value={med.frequency}
                        onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                      >
                        {frequencies.map((freq, idx) => (
                          <option key={idx} value={freq}>{freq}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-field">
                      <label>Duration</label>
                      <input
                        type="text"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                        placeholder="e.g., 7 days"
                      />
                    </div>

                    <div className="form-field full-width">
                      <label>Notes</label>
                      <input
                        type="text"
                        value={med.notes}
                        onChange={(e) => handleMedicationChange(index, 'notes', e.target.value)}
                        placeholder="Additional instructions or notes"
                      />
                    </div>
                  </div>

                  {medications.length > 1 && (
                    <button
                      className="btn-remove-med"
                      onClick={() => removeMedication(index)}
                      title="Remove medication"
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"/>
                        <line x1="6" y1="6" x2="18" y2="18"/>
                      </svg>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="action-buttons">
            <button className="btn-reset" onClick={resetForm}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1 4 1 10 7 10"/>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>
              </svg>
              Reset Form
            </button>
            
            <button
              className="btn-analyze"
              onClick={analyzePrescriptions}
              disabled={analyzing}
            >
              {analyzing ? (
                <>
                  <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="2" x2="12" y2="6"/>
                    <line x1="12" y1="18" x2="12" y2="22"/>
                    <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/>
                    <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
                    <line x1="2" y1="12" x2="6" y2="12"/>
                    <line x1="18" y1="12" x2="22" y2="12"/>
                    <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/>
                    <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
                  </svg>
                  Analyzing...
                </>
              ) : (
                <>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                  Check for Interactions
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Section */}
        {showResults && riskAnalysis && (
          <div className="checker-results-section">
            <RiskDashboard analysis={riskAnalysis} />
          </div>
        )}
      </div>
    </div>
  );
};

export default PrescriptionChecker;
