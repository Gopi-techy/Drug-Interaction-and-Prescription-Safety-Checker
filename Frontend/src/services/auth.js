import apiClient from './api';

// Login function
export const loginUser = async (credentials) => {
  try {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    // Return mock auth data for demo
    return getMockAuth(credentials);
  }
};

// Mock authentication for development
const getMockAuth = (credentials) => {
  // Simple demo authentication
  if (credentials.email === 'demo@doctor.com' && credentials.password === 'demo123') {
    return {
      user: {
        id: 'DOC001',
        name: 'Dr. Sarah Mitchell',
        email: 'demo@doctor.com',
        role: 'Physician',
        specialization: 'Internal Medicine',
        licenseNumber: 'MD-12345'
      },
      token: 'mock_jwt_token_' + Date.now()
    };
  }
  
  throw new Error('Invalid credentials');
};

// Validate JWT token
export const validateToken = async (token) => {
  try {
    const response = await apiClient.post('/auth/validate', { token });
    return response.data;
  } catch (error) {
    console.error('Token validation error:', error);
    return null;
  }
};

// Refresh token
export const refreshToken = async () => {
  try {
    const response = await apiClient.post('/auth/refresh');
    return response.data;
  } catch (error) {
    console.error('Token refresh error:', error);
    throw error;
  }
};

export default {
  loginUser,
  validateToken,
  refreshToken
};
