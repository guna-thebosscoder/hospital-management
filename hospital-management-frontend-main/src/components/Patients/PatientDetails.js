import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { patientAPI, appointmentAPI } from '../../services/api';
import './Patients.css';

const PatientDetails = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPatientDetails();
  }, [id]);

  const loadPatientDetails = async () => {
    try {
      setLoading(true);
      const response = await patientAPI.getById(id);
      const patientData = response.data.data || response.data.patient || response.data;
      setPatient(patientData);

      // Load patient appointments
      const aptResponse = await appointmentAPI.getByPatient(patientData.id || patientData._id);
      const appointmentsData = aptResponse.data.data || aptResponse.data.appointments || aptResponse.data;
      setAppointments(appointmentsData);
    } catch (err) {
      console.error('Error loading patient details:', err);
      setError('Failed to load patient details.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading patient details...</div>;
  }

  if (error || !patient) {
    return <div className="alert alert-error">{error || 'Patient not found'}</div>;
  }

  return (
    <div className="patient-details-container">
      <div className="details-header">
        <button onClick={() => navigate('/patients')} className="btn btn-secondary">
          ← Back to Patients
        </button>
        {(user.role === 'admin' || user.role === 'doctor') && (
          <Link to={`/patients/edit/${id}`} className="btn btn-primary">
            Edit Patient
          </Link>
        )}
      </div>

      <div className="grid grid-2">
        <div className="card">
          <h3>Personal Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Patient ID:</span>
              <span className="info-value">{patient.patientId}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Full Name:</span>
              <span className="info-value">{patient.name}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Age:</span>
              <span className="info-value">{patient.age} years</span>
            </div>
            <div className="info-item">
              <span className="info-label">Gender:</span>
              <span className="info-value">{patient.gender}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Date of Birth:</span>
              <span className="info-value">{patient.dateOfBirth}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Blood Group:</span>
              <span className="info-value">{patient.bloodGroup}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3>Contact Information</h3>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Phone:</span>
              <span className="info-value">{patient.phone}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Email:</span>
              <span className="info-value">{patient.email || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Address:</span>
              <span className="info-value">{patient.address || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Emergency Contact:</span>
              <span className="info-value">{patient.emergencyContactName || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Emergency Phone:</span>
              <span className="info-value">{patient.emergencyContact || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Status:</span>
              <span className={`badge badge-${
                patient.status === 'active' ? 'success' : 
                patient.status === 'inactive' ? 'warning' : 'info'
              }`}>
                {patient.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Medical Information</h3>
        <div className="medical-info">
          <div className="info-section">
            <h4>Medical History</h4>
            <p>{patient.medicalHistory || 'No medical history recorded'}</p>
          </div>
          <div className="info-section">
            <h4>Allergies</h4>
            <p>{patient.allergies || 'No known allergies'}</p>
          </div>
          <div className="info-section">
            <h4>Current Medications</h4>
            <p>{patient.currentMedications || 'No current medications'}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <h3>Appointment History</h3>
        {appointments.length === 0 ? (
          <p>No appointments found</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((apt) => (
                <tr key={apt.id}>
                  <td>{apt.date}</td>
                  <td>{apt.time}</td>
                  <td>{apt.doctorName}</td>
                  <td>{apt.department}</td>
                  <td>
                    <span className={`badge badge-${
                      apt.status === 'completed' ? 'success' : 
                      apt.status === 'cancelled' ? 'danger' : 'warning'
                    }`}>
                      {apt.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default PatientDetails;
