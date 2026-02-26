import axios from 'axios';

// API base URL - will connect to FastAPI backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==================== PATIENT APIs ====================

export const getPatients = async () => {
  try {
    const response = await apiClient.get('/patients');
    return response.data;
  } catch (error) {
    console.error('Error fetching patients:', error);
    // Return mock data for demo
    return getMockPatients();
  }
};

export const getPatientById = async (patientId) => {
  try {
    const response = await apiClient.get(`/patients/${patientId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching patient:', error);
    // Return mock data for demo
    return getMockPatientById(patientId);
  }
};

export const getMedicationHistory = async (patientId) => {
  try {
    const response = await apiClient.get(`/patients/${patientId}/medications/history`);
    return response.data;
  } catch (error) {
    console.error('Error fetching medication history:', error);
    // Return mock data for demo
    return getMockMedicationHistory(patientId);
  }
};

// ==================== PRESCRIPTION APIs ====================

export const analyzePrescription = async (prescriptionData) => {
  try {
    const response = await apiClient.post('/prescriptions/analyze', prescriptionData);
    return response.data;
  } catch (error) {
    console.error('Error analyzing prescription:', error);
    // Return mock analysis for demo
    return getMockPrescriptionAnalysis(prescriptionData);
  }
};

export const searchDrugs = async (query) => {
  try {
    const response = await apiClient.get(`/drugs/search?q=${query}`);
    return response.data;
  } catch (error) {
    console.error('Error searching drugs:', error);
    // Return mock drug data for demo
    return getMockDrugSearch(query);
  }
};

// ==================== DASHBOARD APIs ====================

export const getDashboardStats = async () => {
  try {
    const response = await apiClient.get('/dashboard/stats');
    return response.data;
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    // Return mock stats for demo
    return getMockDashboardStats();
  }
};

// ==================== MOCK DATA (for development/demo) ====================

const getMockPatients = () => {
  return [
    {
      id: 'P001',
      name: 'John Anderson',
      age: 65,
      gender: 'Male',
      conditions: ['Hypertension', 'Type 2 Diabetes'],
      currentMedications: ['Metformin', 'Lisinopril', 'Atorvastatin'],
      allergies: ['Penicillin'],
      riskLevel: 'Moderate',
      bloodType: 'O+',
      phone: '(555) 123-4567',
      email: 'john.anderson@email.com'
    },
    {
      id: 'P002',
      name: 'Sarah Williams',
      age: 45,
      gender: 'Female',
      conditions: ['Asthma'],
      currentMedications: ['Albuterol'],
      allergies: [],
      riskLevel: 'Low',
      bloodType: 'A+',
      phone: '(555) 234-5678',
      email: 'sarah.williams@email.com'
    },
    {
      id: 'P003',
      name: 'Robert Johnson',
      age: 72,
      gender: 'Male',
      conditions: ['Atrial Fibrillation', 'Hypertension', 'Chronic Kidney Disease'],
      currentMedications: ['Warfarin', 'Metoprolol', 'Furosemide'],
      allergies: ['Sulfa drugs'],
      riskLevel: 'High',
      bloodType: 'B-',
      phone: '(555) 345-6789',
      email: 'robert.johnson@email.com'
    },
    {
      id: 'P004',
      name: 'Emily Davis',
      age: 38,
      gender: 'Female',
      conditions: ['Migraine'],
      currentMedications: ['Sumatriptan'],
      allergies: [],
      riskLevel: 'Low',
      bloodType: 'AB+',
      phone: '(555) 456-7890',
      email: 'emily.davis@email.com'
    }
  ];
};

const getMockPatientById = (id) => {
  const patients = getMockPatients();
  return patients.find(p => p.id === id) || patients[0];
};

const getMockMedicationHistory = (patientId) => {
  return [
    {
      id: 'RX001',
      date: '2026-02-20',
      medications: [
        { name: 'Metformin', dosage: '500mg twice daily' },
        { name: 'Lisinopril', dosage: '10mg once daily' }
      ],
      riskLevel: 'Low',
      prescribedBy: 'Smith',
      alerts: []
    },
    {
      id: 'RX002',
      date: '2026-02-10',
      medications: [
        { name: 'Atorvastatin', dosage: '20mg once daily' }
      ],
      riskLevel: 'Moderate',
      prescribedBy: 'Johnson',
      alerts: [
        {
          type: 'Drug-Drug Interaction',
          severity: 'Moderate',
          description: 'Potential interaction with existing medication monitoring required'
        }
      ]
    },
    {
      id: 'RX003',
      date: '2026-01-15',
      medications: [
        { name: 'Aspirin', dosage: '81mg once daily' }
      ],
      riskLevel: 'Low',
      prescribedBy: 'Williams',
      alerts: []
    }
  ];
};

const getMockDrugSearch = (query) => {
  const drugs = [
    { name: 'Metformin', generic: 'Metformin HCl' },
    { name: 'Lisinopril', generic: 'Lisinopril' },
    { name: 'Atorvastatin', generic: 'Atorvastatin Calcium' },
    { name: 'Warfarin', generic: 'Warfarin Sodium' },
    { name: 'Aspirin', generic: 'Acetylsalicylic Acid' },
    { name: 'Metoprolol', generic: 'Metoprolol Tartrate' },
    { name: 'Amlodipine', generic: 'Amlodipine Besylate' },
    { name: 'Omeprazole', generic: 'Omeprazole' },
    { name: 'Levothyroxine', generic: 'Levothyroxine Sodium' },
    { name: 'Albuterol', generic: 'Albuterol Sulfate' }
  ];

  return drugs.filter(drug => 
    drug.name.toLowerCase().includes(query.toLowerCase()) ||
    drug.generic.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);
};

const getMockPrescriptionAnalysis = (prescriptionData) => {
  const { medications, patientData } = prescriptionData;
  
  // Simulate risk calculation
  let riskScore = 20;
  let interactionCount = 0;
  let contraindicationCount = 0;
  const alerts = [];

  // Simulate checking for dangerous combinations
  const drugNames = medications.map(m => m.drugName.toLowerCase());
  
  if (drugNames.includes('warfarin') && drugNames.includes('aspirin')) {
    riskScore += 40;
    interactionCount++;
    alerts.push({
      type: 'Drug-Drug Interaction',
      severity: 'High',
      description: 'Warfarin and Aspirin together significantly increase bleeding risk',
      drugA: 'Warfarin',
      drugB: 'Aspirin',
      mechanism: 'Both medications affect blood clotting, additive anticoagulant effect',
      recommendation: 'Consider alternative therapy or close INR monitoring. Reduce aspirin dose or use alternative antiplatelet agent.',
      references: ['DrugBank DB00682', 'DrugBank DB00945']
    });
  }

  if (patientData.conditions?.includes('Chronic Kidney Disease') && 
      drugNames.includes('metformin')) {
    riskScore += 30;
    contraindicationCount++;
    alerts.push({
      type: 'Drug-Disease Contraindication',
      severity: 'Critical',
      description: 'Metformin is contraindicated in patients with significant renal impairment',
      recommendation: 'Check renal function. Consider alternative diabetes medication if eGFR < 30 mL/min/1.73m²',
      references: ['FDA Drug Safety Communication']
    });
  }

  // Determine overall risk level
  let riskLevel = 'Low';
  if (riskScore > 70) riskLevel = 'Critical';
  else if (riskScore > 50) riskLevel = 'High';
  else if (riskScore > 30) riskLevel = 'Moderate';

  return {
    riskLevel,
    riskScore: Math.min(riskScore, 100),
    interactionCount,
    contraindicationCount,
    dosageWarnings: 0,
    patientFactors: patientData.conditions?.length || 0,
    interactionRisk: interactionCount > 0 ? 75 : 10,
    interactionSeverity: interactionCount > 0 ? 'High' : 'Low',
    contraindicationRisk: contraindicationCount > 0 ? 85 : 5,
    contraindicationSeverity: contraindicationCount > 0 ? 'Critical' : 'Low',
    dosageRisk: 15,
    dosageSeverity: 'Low',
    alerts,
    recommendations: [
      'Monitor patient closely for adverse effects',
      'Schedule follow-up appointment within 2 weeks',
      'Educate patient on potential side effects and warning signs'
    ]
  };
};

const getMockDashboardStats = () => {
  return {
    totalPatients: 247,
    newPatients: 12,
    totalPrescriptions: 1834,
    newPrescriptions: 8,
    criticalAlerts: 3,
    safePrescriptions: 1745,
    safePercentage: 95,
    riskDistribution: {
      low: 65,
      moderate: 25,
      high: 8,
      critical: 2
    },
    recentActivity: [
      {
        type: 'prescription',
        message: 'New prescription created for John Anderson',
        time: '5 minutes ago'
      },
      {
        type: 'alert',
        message: 'Critical drug interaction detected for Robert Johnson',
        time: '15 minutes ago'
      },
      {
        type: 'prescription',
        message: 'Prescription updated for Sarah Williams',
        time: '1 hour ago'
      },
      {
        type: 'prescription',
        message: 'New patient Emily Davis registered',
        time: '2 hours ago'
      }
    ]
  };
};

export default apiClient;
