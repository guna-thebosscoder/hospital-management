# API Integration Guide

This folder contains API-integrated versions of the components (files ending with `.api.js`).

## How to Integrate Your APIs

### Step 1: Configure Your API URL

1. Open `.env` file in the root directory
2. Update `REACT_APP_API_URL` with your backend API URL:
   ```
   REACT_APP_API_URL=http://your-api-domain.com/api
   ```

### Step 2: Update API Endpoints (if needed)

If your API endpoints are different from the default structure, update `src/services/apiConfig.js`:

```javascript
export const API_ENDPOINTS = {
  LOGIN: '/your-custom-login-endpoint',
  PATIENTS: '/your-custom-patients-endpoint',
  // ... etc
};
```

### Step 3: Adjust Response Structure

If your API returns data in a different structure, update the data extraction in each component.

**Example 1: Data in nested structure**
```javascript
// If your API returns: { success: true, data: { patients: [...] } }
const patientsData = response.data.data.patients;
```

**Example 2: Data directly in response**
```javascript
// If your API returns: { patients: [...] }
const patientsData = response.data.patients;
```

**Example 3: Data is array directly**
```javascript
// If your API returns: [...]
const patientsData = response.data;
```

### Step 4: Replace Components

Once you've configured the API, replace the original components with the API versions:

**Option A: Manual Replacement**
```bash
# Backup originals
cp src/components/Auth/Login.js src/components/Auth/Login.backup.js

# Replace with API version
cp src/components/Auth/Login.api.js src/components/Auth/Login.js
```

**Option B: Use the API versions directly**
Update imports in `App.js`:
```javascript
import Login from './components/Auth/Login.api';
import PatientList from './components/Patients/PatientList.api';
// ... etc
```

### Step 5: Field Name Mapping

If your API uses different field names, map them in the components:

**Example:**
```javascript
// Your API uses 'patient_id' instead of 'patientId'
const mappedPatient = {
  ...patient,
  patientId: patient.patient_id,
  doctorId: patient.doctor_id,
  // ... map other fields
};
```

Or create a utility function:
```javascript
// src/utils/fieldMapper.js
export const mapPatient = (apiPatient) => ({
  id: apiPatient._id || apiPatient.id,
  patientId: apiPatient.patient_id,
  name: apiPatient.patient_name,
  // ... map all fields
});
```

### Step 6: Handle Authentication Token

The API service automatically includes the JWT token in requests. Make sure your login response includes:

```javascript
{
  "token": "your-jwt-token",
  "user": {
    "id": "user-id",
    "name": "User Name",
    "email": "user@example.com",
    "role": "admin" // or "doctor", "patient", "nurse"
  }
}
```

## Common API Response Formats

### Format 1: Standard REST API
```javascript
{
  "success": true,
  "data": {
    "patients": [...],
    "total": 100,
    "page": 1
  }
}
```

### Format 2: Simple Structure
```javascript
{
  "patients": [...],
  "count": 100
}
```

### Format 3: Direct Array
```javascript
[
  { id: 1, name: "Patient 1" },
  { id: 2, name: "Patient 2" }
]
```

## Error Handling

The API service automatically handles:
- 401 Unauthorized (redirects to login)
- Network errors
- Token expiration

You can customize error handling in `src/services/api.js`:

```javascript
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Custom unauthorized handling
    }
    if (error.response?.status === 403) {
      // Custom forbidden handling
    }
    return Promise.reject(error);
  }
);
```

## Available API Functions

### Authentication
- `authAPI.login(credentials)`
- `authAPI.register(userData)`
- `authAPI.logout()`
- `authAPI.getCurrentUser()`

### Patients
- `patientAPI.getAll(params)`
- `patientAPI.getById(id)`
- `patientAPI.create(patientData)`
- `patientAPI.update(id, patientData)`
- `patientAPI.delete(id)`
- `patientAPI.search(searchTerm)`

### Doctors
- `doctorAPI.getAll(params)`
- `doctorAPI.getById(id)`
- `doctorAPI.create(doctorData)`
- `doctorAPI.update(id, doctorData)`
- `doctorAPI.delete(id)`
- `doctorAPI.getByDepartment(department)`

### Appointments
- `appointmentAPI.getAll(params)`
- `appointmentAPI.getById(id)`
- `appointmentAPI.create(appointmentData)`
- `appointmentAPI.update(id, appointmentData)`
- `appointmentAPI.delete(id)`
- `appointmentAPI.updateStatus(id, status)`
- `appointmentAPI.getByPatient(patientId)`
- `appointmentAPI.getByDoctor(doctorId)`

### Dashboard
- `dashboardAPI.getStats()`
- `dashboardAPI.getRecentPatients(limit)`
- `dashboardAPI.getRecentAppointments(limit)`

## Testing API Integration

1. **Start your backend API server**
2. **Update the .env file with your API URL**
3. **Replace one component at a time** (start with Login)
4. **Test the functionality**
5. **Check browser console for any errors**
6. **Verify data is loading correctly**

## Troubleshooting

### CORS Issues
If you get CORS errors, add these headers to your backend:
```javascript
Access-Control-Allow-Origin: http://localhost:3000
Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH
Access-Control-Allow-Headers: Content-Type, Authorization
```

### Token Not Being Sent
Check that your login response stores the token:
```javascript
localStorage.setItem('token', token);
```

### Data Not Displaying
Check the response structure in browser DevTools Network tab and adjust the data extraction accordingly.

## Need Help?

1. Check your API endpoint URLs
2. Verify response data structure
3. Check browser console for errors
4. Review Network tab in DevTools
5. Ensure backend is running and accessible
