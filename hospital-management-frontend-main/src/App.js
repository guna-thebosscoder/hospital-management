import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Components
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import Dashboard from './components/Dashboard/Dashboard';
import PatientList from './components/Patients/PatientList';
import PatientForm from './components/Patients/PatientForm';
import PatientDetails from './components/Patients/PatientDetails';
import DoctorList from './components/Doctors/DoctorList';
import DoctorForm from './components/Doctors/DoctorForm';
import AppointmentList from './components/Appointments/AppointmentList';
import AppointmentForm from './components/Appointments/AppointmentForm';
import Layout from './components/Layout/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('currentUser');
    if (user) {
      setCurrentUser(JSON.parse(user));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          <Route 
            path="/login" 
            element={
              isAuthenticated ? 
              <Navigate to="/dashboard" /> : 
              <Login onLogin={handleLogin} />
            } 
          />
          <Route 
            path="/register" 
            element={
              isAuthenticated ? 
              <Navigate to="/dashboard" /> : 
              <Register />
            } 
          />
          
          {/* Protected Routes */}
          <Route
            path="/*"
            element={
              isAuthenticated ? (
                <Layout user={currentUser} onLogout={handleLogout}>
                  <Routes>
                    <Route path="/dashboard" element={<Dashboard user={currentUser} />} />
                    <Route path="/patients" element={<PatientList user={currentUser} />} />
                    <Route path="/patients/new" element={<PatientForm user={currentUser} />} />
                    <Route path="/patients/edit/:id" element={<PatientForm user={currentUser} />} />
                    <Route path="/patients/:id" element={<PatientDetails user={currentUser} />} />
                    <Route path="/doctors" element={<DoctorList user={currentUser} />} />
                    <Route path="/doctors/new" element={<DoctorForm user={currentUser} />} />
                    <Route path="/doctors/edit/:id" element={<DoctorForm user={currentUser} />} />
                    <Route path="/appointments" element={<AppointmentList user={currentUser} />} />
                    <Route path="/appointments/new" element={<AppointmentForm user={currentUser} />} />
                    <Route path="/appointments/edit/:id" element={<AppointmentForm user={currentUser} />} />
                    <Route path="/" element={<Navigate to="/dashboard" />} />
                  </Routes>
                </Layout>
              ) : (
                <Navigate to="/login" />
              )
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
