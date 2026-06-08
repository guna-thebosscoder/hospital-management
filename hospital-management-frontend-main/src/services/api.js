import axios from 'axios';

// Configure your API base URL here
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8086';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Always send cookies (JWT) with requests
});

// Add request interceptor to include auth token
api.interceptors.request.use(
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

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('currentUser');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Authentication APIs
export const authAPI = {
  login: (credentials) => api.post('/api/auth/login', credentials),
  register: (userData) => api.post('/api/auth/register', userData),
  logout: () => api.post('/api/auth/logout'),
  getCurrentUser: () => api.get('/api/auth/me'),
};

// Patient APIs
export const patientAPI = {
  getAll: (params) => api.get('/api/patients', { params }),
  getById: (id) => api.get(`/api/patients/${id}`),
  create: (patientData) => api.post('/api/patients', patientData),
  update: (id, patientData) => api.put(`/api/patients/${id}`, patientData),
  delete: (id) => api.delete(`/api/patients/${id}`),
  search: (searchTerm) => api.get(`/api/patients/search?q=${searchTerm}`),
  getByStatus: (status) => api.get(`/api/patients?status=${status}`),
};

// Doctor APIs
export const doctorAPI = {
  getAll: (params) => api.get('/api/doctors', { params }),
  getById: (id) => api.get(`/api/doctors/${id}`),
  create: (doctorData) => api.post('/api/doctors', doctorData),
  update: (id, doctorData) => api.put(`/api/doctors/${id}`, doctorData),
  delete: (id) => api.delete(`/api/doctors/${id}`),
  getByDepartment: (department) => api.get(`/api/doctors?department=${department}`),
  getAvailable: () => api.get('/api/doctors?availability=available'),
  search: (searchTerm) => api.get(`/api/doctors/search?q=${searchTerm}`),
};

// Appointment APIs
export const appointmentAPI = {
  getAll: (params) => api.get('/api/appointments', { params }),
  getById: (id) => api.get(`/api/appointments/${id}`),
  create: (appointmentData) => api.post('/api/appointments', appointmentData),
  update: (id, appointmentData) => api.put(`/api/appointments/${id}`, appointmentData),
  delete: (id) => api.delete(`/api/appointments/${id}`),
  updateStatus: (id, status) => api.patch(`/api/appointments/${id}/status`, { status }),
  getByPatient: (patientId) => api.get(`/api/appointments?patientId=${patientId}`),
  getByDoctor: (doctorId) => api.get(`/api/appointments?doctorId=${doctorId}`),
  getByDate: (date) => api.get(`/api/appointments?date=${date}`),
  getByStatus: (status) => api.get(`/api/appointments?status=${status}`),
};

// Dashboard/Statistics APIs
export const dashboardAPI = {
  getStats: () => api.get('/api/dashboard/stats'),
  getRecentPatients: (limit = 5) => api.get(`/api/dashboard/recent-patients?limit=${limit}`),
  getRecentAppointments: (limit = 5) => api.get(`/api/dashboard/recent-appointments?limit=${limit}`),
  getDepartmentStats: () => api.get('/api/dashboard/department-stats'),
  getTodayAppointments: () => api.get('/api/dashboard/today-appointments'),
};

// Department APIs
export const departmentAPI = {
  getAll: () => api.get('/api/departments'),
  getById: (id) => api.get(`/api/departments/${id}`),
  create: (departmentData) => api.post('/api/departments', departmentData),
  update: (id, departmentData) => api.put(`/api/departments/${id}`, departmentData),
  delete: (id) => api.delete(`/api/departments/${id}`),
  getDoctors: (id) => api.get(`/api/departments/${id}/doctors`),
};

// Medical Records APIs
export const medicalRecordAPI = {
  getAll: (patientId) => api.get(`/api/medical-records?patientId=${patientId}`),
  getById: (id) => api.get(`/api/medical-records/${id}`),
  create: (recordData) => api.post('/api/medical-records', recordData),
  update: (id, recordData) => api.put(`/api/medical-records/${id}`, recordData),
  delete: (id) => api.delete(`/api/medical-records/${id}`),
  getByPatient: (patientId) => api.get(`/api/patients/${patientId}/medical-records`),
};

// Prescription APIs
export const prescriptionAPI = {
  getAll: (params) => api.get('/api/prescriptions', { params }),
  getById: (id) => api.get(`/api/prescriptions/${id}`),
  create: (prescriptionData) => api.post('/api/prescriptions', prescriptionData),
  update: (id, prescriptionData) => api.put(`/api/prescriptions/${id}`, prescriptionData),
  delete: (id) => api.delete(`/api/prescriptions/${id}`),
  getByPatient: (patientId) => api.get(`/api/prescriptions?patientId=${patientId}`),
  getByDoctor: (doctorId) => api.get(`/api/prescriptions?doctorId=${doctorId}`),
};

// Lab Test APIs
export const labTestAPI = {
  getAll: (params) => api.get('/api/lab-tests', { params }),
  getById: (id) => api.get(`/api/lab-tests/${id}`),
  create: (testData) => api.post('/api/lab-tests', testData),
  update: (id, testData) => api.put(`/api/lab-tests/${id}`, testData),
  delete: (id) => api.delete(`/api/lab-tests/${id}`),
  updateStatus: (id, status) => api.patch(`/api/lab-tests/${id}/status`, { status }),
  getByPatient: (patientId) => api.get(`/api/lab-tests?patientId=${patientId}`),
  addResult: (id, result) => api.post(`/api/lab-tests/${id}/result`, result),
};

// Billing APIs
export const billingAPI = {
  getAll: (params) => api.get('/api/bills', { params }),
  getById: (id) => api.get(`/api/bills/${id}`),
  create: (billData) => api.post('/api/bills', billData),
  update: (id, billData) => api.put(`/api/bills/${id}`, billData),
  delete: (id) => api.delete(`/api/bills/${id}`),
  getByPatient: (patientId) => api.get(`/api/bills?patientId=${patientId}`),
  updatePaymentStatus: (id, status) => api.patch(`/api/bills/${id}/payment`, { status }),
  generateInvoice: (id) => api.get(`/api/bills/${id}/invoice`),
};

// Staff/Nurse APIs
export const staffAPI = {
  getAll: (params) => api.get('/api/staff', { params }),
  getById: (id) => api.get(`/api/staff/${id}`),
  create: (staffData) => api.post('/api/staff', staffData),
  update: (id, staffData) => api.put(`/api/staff/${id}`, staffData),
  delete: (id) => api.delete(`/api/staff/${id}`),
  getByRole: (role) => api.get(`/api/staff?role=${role}`),
  getSchedule: (id) => api.get(`/api/staff/${id}/schedule`),
};

// Room/Bed Management APIs
export const roomAPI = {
  getAll: (params) => api.get('/api/rooms', { params }),
  getById: (id) => api.get(`/api/rooms/${id}`),
  create: (roomData) => api.post('/api/rooms', roomData),
  update: (id, roomData) => api.put(`/api/rooms/${id}`, roomData),
  delete: (id) => api.delete(`/api/rooms/${id}`),
  getAvailable: () => api.get('/api/rooms?status=available'),
  assignPatient: (id, patientId) => api.post(`/api/rooms/${id}/assign`, { patientId }),
  releaseRoom: (id) => api.post(`/api/rooms/${id}/release`),
};

// Pharmacy/Medicine APIs
export const medicineAPI = {
  getAll: (params) => api.get('/api/medicines', { params }),
  getById: (id) => api.get(`/api/medicines/${id}`),
  create: (medicineData) => api.post('/api/medicines', medicineData),
  update: (id, medicineData) => api.put(`/api/medicines/${id}`, medicineData),
  delete: (id) => api.delete(`/api/medicines/${id}`),
  search: (searchTerm) => api.get(`/api/medicines/search?q=${searchTerm}`),
  updateStock: (id, quantity) => api.patch(`/api/medicines/${id}/stock`, { quantity }),
  getLowStock: () => api.get('/api/medicines?lowStock=true'),
};

// Emergency/Ambulance APIs
export const emergencyAPI = {
  getAll: (params) => api.get('/api/emergencies', { params }),
  getById: (id) => api.get(`/api/emergencies/${id}`),
  create: (emergencyData) => api.post('/api/emergencies', emergencyData),
  update: (id, emergencyData) => api.put(`/api/emergencies/${id}`, emergencyData),
  updateStatus: (id, status) => api.patch(`/api/emergencies/${id}/status`, { status }),
  getActive: () => api.get('/api/emergencies?status=active'),
};

// Notification APIs
export const notificationAPI = {
  getAll: () => api.get('/api/notifications'),
  getUnread: () => api.get('/api/notifications?unread=true'),
  markAsRead: (id) => api.patch(`/api/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/api/notifications/read-all'),
  delete: (id) => api.delete(`/api/notifications/${id}`),
};

// Report APIs
export const reportAPI = {
  getPatientReport: (patientId, params) => api.get(`/api/reports/patient/${patientId}`, { params }),
  getDoctorReport: (doctorId, params) => api.get(`/api/reports/doctor/${doctorId}`, { params }),
  getFinancialReport: (params) => api.get('/api/reports/financial', { params }),
  getAppointmentReport: (params) => api.get('/api/reports/appointments', { params }),
  getDepartmentReport: (params) => api.get('/api/reports/departments', { params }),
  exportReport: (type, params) => api.get(`/api/reports/export/${type}`, { params, responseType: 'blob' }),
};

// Schedule/Shift APIs
export const scheduleAPI = {
  getDoctorSchedule: (doctorId) => api.get(`/api/schedules/doctor/${doctorId}`),
  getStaffSchedule: (staffId) => api.get(`/api/schedules/staff/${staffId}`),
  create: (scheduleData) => api.post('/api/schedules', scheduleData),
  update: (id, scheduleData) => api.put(`/api/schedules/${id}`, scheduleData),
  delete: (id) => api.delete(`/api/schedules/${id}`),
  getByDate: (date) => api.get(`/api/schedules?date=${date}`),
};

// Insurance APIs
export const insuranceAPI = {
  getAll: (params) => api.get('/api/insurance', { params }),
  getById: (id) => api.get(`/api/insurance/${id}`),
  create: (insuranceData) => api.post('/api/insurance', insuranceData),
  update: (id, insuranceData) => api.put(`/api/insurance/${id}`, insuranceData),
  verify: (id) => api.post(`/api/insurance/${id}/verify`),
  getByPatient: (patientId) => api.get(`/api/insurance?patientId=${patientId}`),
};

// Vaccination APIs
export const vaccinationAPI = {
  getAll: (params) => api.get('/api/vaccinations', { params }),
  getById: (id) => api.get(`/api/vaccinations/${id}`),
  create: (vaccinationData) => api.post('/api/vaccinations', vaccinationData),
  update: (id, vaccinationData) => api.put(`/api/vaccinations/${id}`, vaccinationData),
  getByPatient: (patientId) => api.get(`/api/vaccinations?patientId=${patientId}`),
  getSchedule: () => api.get('/api/vaccinations/schedule'),
};

// User Management APIs (Admin)
export const userAPI = {
  getAll: (params) => api.get('/api/users', { params }),
  getById: (id) => api.get(`/api/users/${id}`),
  create: (userData) => api.post('/api/users', userData),
  update: (id, userData) => api.put(`/api/users/${id}`, userData),
  delete: (id) => api.delete(`/api/users/${id}`),
  changePassword: (id, passwords) => api.post(`/api/users/${id}/change-password`, passwords),
  resetPassword: (id) => api.post(`/api/users/${id}/reset-password`),
  updateRole: (id, role) => api.patch(`/api/users/${id}/role`, { role }),
};

// Settings APIs
export const settingsAPI = {
  get: () => api.get('/api/settings'),
  update: (settings) => api.put('/api/settings', settings),
  getHospitalInfo: () => api.get('/api/settings/hospital'),
  updateHospitalInfo: (info) => api.put('/api/settings/hospital', info),
};

export default api;
