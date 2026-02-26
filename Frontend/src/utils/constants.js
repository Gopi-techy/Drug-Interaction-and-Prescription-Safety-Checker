// Risk Level Constants
export const RISK_LEVELS = {
  LOW: 'Low',
  MODERATE: 'Moderate',
  HIGH: 'High',
  CRITICAL: 'Critical'
};

// Risk Colors
export const RISK_COLORS = {
  [RISK_LEVELS.LOW]: '#16a34a',
  [RISK_LEVELS.MODERATE]: '#eab308',
  [RISK_LEVELS.HIGH]: '#ea580c',
  [RISK_LEVELS.CRITICAL]: '#dc2626'
};

// Alert Types
export const ALERT_TYPES = {
  DRUG_INTERACTION: 'Drug-Drug Interaction',
  DISEASE_CONTRAINDICATION: 'Drug-Disease Contraindication',
  DOSAGE_WARNING: 'Dosage Warning',
  ALLERGY_ALERT: 'Allergy Alert',
  AGE_WARNING: 'Age-Related Warning',
  PREGNANCY_WARNING: 'Pregnancy Warning'
};

// Severity Levels
export const SEVERITY_LEVELS = {
  LOW: 'Low',
  MODERATE: 'Moderate',
  HIGH: 'High',
  CRITICAL: 'Critical'
};

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    VALIDATE: '/auth/validate',
    REFRESH: '/auth/refresh'
  },
  PATIENTS: {
    LIST: '/patients',
    GET: (id) => `/patients/${id}`,
    CREATE: '/patients',
    UPDATE: (id) => `/patients/${id}`,
    DELETE: (id) => `/patients/${id}`,
    MEDICATIONS: (id) => `/patients/${id}/medications`,
    HISTORY: (id) => `/patients/${id}/medications/history`
  },
  PRESCRIPTIONS: {
    LIST: '/prescriptions',
    GET: (id) => `/prescriptions/${id}`,
    CREATE: '/prescriptions',
    ANALYZE: '/prescriptions/analyze',
    UPDATE: (id) => `/prescriptions/${id}`
  },
  DRUGS: {
    SEARCH: '/drugs/search',
    GET: (id) => `/drugs/${id}`,
    INTERACTIONS: (drugA, drugB) => `/drug-interactions/${drugA}/${drugB}`
  },
  DASHBOARD: {
    STATS: '/dashboard/stats',
    ANALYTICS: '/dashboard/analytics'
  }
};

// Medication Frequencies
export const MEDICATION_FREQUENCIES = [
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

// Common Medical Conditions
export const COMMON_CONDITIONS = [
  'Hypertension',
  'Type 2 Diabetes',
  'Type 1 Diabetes',
  'Asthma',
  'COPD',
  'Heart Failure',
  'Atrial Fibrillation',
  'Coronary Artery Disease',
  'Chronic Kidney Disease',
  'Chronic Liver Disease',
  'Hyperlipidemia',
  'Depression',
  'Anxiety',
  'Arthritis',
  'Osteoporosis',
  'Hypothyroidism',
  'Hyperthyroidism',
  'GERD',
  'Migraine',
  'Epilepsy'
];

// Blood Types
export const BLOOD_TYPES = [
  'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'
];

// Local Storage Keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  LANGUAGE: 'language'
};

// Date Formats
export const DATE_FORMATS = {
  DISPLAY: 'MMM DD, YYYY',
  DISPLAY_LONG: 'MMMM DD, YYYY',
  DISPLAY_WITH_TIME: 'MMM DD, YYYY HH:mm',
  ISO: 'YYYY-MM-DD',
  TIME: 'HH:mm'
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 20,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100]
};

// Feature Flags
export const FEATURES = {
  ML_PREDICTIONS: true,
  DRUG_INTERACTIONS: true,
  CONTRAINDICATIONS: true,
  DOSAGE_VALIDATION: true,
  ALLERGIES_CHECK: true,
  ANALYTICS: true,
  REPORTS: true
};

// System Messages
export const MESSAGES = {
  SUCCESS: {
    LOGIN: 'Successfully logged in',
    LOGOUT: 'Successfully logged out',
    SAVE: 'Saved successfully',
    DELETE: 'Deleted successfully',
    UPDATE: 'Updated successfully'
  },
  ERROR: {
    GENERIC: 'An error occurred. Please try again.',
    NETWORK: 'Network error. Please check your connection.',
    UNAUTHORIZED: 'Unauthorized. Please log in again.',
    NOT_FOUND: 'Resource not found',
    VALIDATION: 'Please check your input and try again'
  },
  WARNING: {
    UNSAVED_CHANGES: 'You have unsaved changes. Are you sure you want to leave?',
    DELETE_CONFIRM: 'Are you sure you want to delete this item?',
    CRITICAL_RISK: 'This prescription has critical risk factors!'
  }
};

export default {
  RISK_LEVELS,
  RISK_COLORS,
  ALERT_TYPES,
  SEVERITY_LEVELS,
  API_ENDPOINTS,
  MEDICATION_FREQUENCIES,
  COMMON_CONDITIONS,
  BLOOD_TYPES,
  STORAGE_KEYS,
  DATE_FORMATS,
  PAGINATION,
  FEATURES,
  MESSAGES
};
