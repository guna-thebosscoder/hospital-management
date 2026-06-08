// API Configuration
// Update these endpoints to match your actual API routes

export const API_ENDPOINTS = {
  // Authentication
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',

  // Patients
  PATIENTS: '/patients',
  PATIENT_BY_ID: (id) => `/patients/${id}`,
  PATIENT_SEARCH: '/patients/search',

  // Doctors
  DOCTORS: '/doctors',
  DOCTOR_BY_ID: (id) => `/doctors/${id}`,
  DOCTOR_SEARCH: '/doctors/search',

  // Appointments
  APPOINTMENTS: '/appointments',
  APPOINTMENT_BY_ID: (id) => `/appointments/${id}`,
  APPOINTMENT_STATUS: (id) => `/appointments/${id}/status`,

  // Dashboard
  DASHBOARD_STATS: '/dashboard/stats',
  RECENT_PATIENTS: '/dashboard/recent-patients',
  RECENT_APPOINTMENTS: '/dashboard/recent-appointments',
  DEPARTMENT_STATS: '/dashboard/department-stats',
};

// You can customize these based on your API response structure
export const API_CONFIG = {
  // If your API returns data in a nested structure, specify the path
  // e.g., { data: { patients: [...] } } -> dataPath: 'data.patients'
  dataPath: 'data', // Default path to actual data in response
  
  // If your API uses different field names, map them here
  fieldMapping: {
    // Example: if your API uses 'patient_id' instead of 'patientId'
    // patientId: 'patient_id',
    // doctorId: 'doctor_id',
  },
};

export default API_ENDPOINTS;
