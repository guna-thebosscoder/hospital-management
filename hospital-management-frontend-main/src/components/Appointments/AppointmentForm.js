import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { appointmentAPI, patientAPI, doctorAPI } from '../../services/api';
import './Appointments.css';

const AppointmentForm = ({ user }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const location = useLocation();
  const isEdit = !!id;

  const [patients, setPatients] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    patientId: '',
    patientName: '',
    doctorId: '',
    doctorName: '',
    department: '',
    date: '',
    time: '',
    reason: '',
    notes: '',
    status: 'scheduled'
  });

  useEffect(() => {
    loadData();
  }, [id, isEdit]);

  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load patients and doctors
      const [patientsRes, doctorsRes] = await Promise.all([
        patientAPI.getAll(),
        doctorAPI.getAll()
      ]);
      
      const patientsData = patientsRes.data.data || patientsRes.data.patients || patientsRes.data;
      const doctorsData = doctorsRes.data.data || doctorsRes.data.doctors || doctorsRes.data;
      
      setPatients(patientsData);
      setDoctors(doctorsData);
      setFilteredDoctors(doctorsData);

      if (isEdit) {
        const response = await appointmentAPI.getById(id);
        const appointmentData = response.data.data || response.data.appointment || response.data;
        setFormData(appointmentData);
      } else {
        // Pre-fill patient if user is a patient
        let initialData = { ...formData };
        
        if (user.role === 'patient') {
          const userPatient = patientsData.find(p => p.email === user.email);
          if (userPatient) {
            initialData.patientId = userPatient.id || userPatient._id;
            initialData.patientName = userPatient.name;
          }
        }

        // Pre-fill doctor if specified in query params
        const params = new URLSearchParams(location.search);
        const doctorId = params.get('doctorId');
        if (doctorId) {
          const selectedDoctor = doctorsData.find(d => (d.id || d._id) === doctorId);
          if (selectedDoctor) {
            initialData.doctorId = selectedDoctor.id || selectedDoctor._id;
            initialData.doctorName = selectedDoctor.name;
            initialData.department = selectedDoctor.department;
          }
        }

        setFormData(initialData);
      }
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load form data.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === 'patientId') {
      const patient = patients.find(p => (p.id || p._id) === value);
      setFormData({
        ...formData,
        patientId: value,
        patientName: patient ? patient.name : ''
      });
    } else if (name === 'doctorId') {
      const doctor = doctors.find(d => (d.id || d._id) === value);
      setFormData({
        ...formData,
        doctorId: value,
        doctorName: doctor ? doctor.name : '',
        department: doctor ? doctor.department : ''
      });
    } else if (name === 'department') {
      const deptDoctors = doctors.filter(d => d.department === value);
      setFilteredDoctors(deptDoctors);
      setFormData({
        ...formData,
        department: value,
        doctorId: '',
        doctorName: ''
      });
    } else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await appointmentAPI.update(id, formData);
      } else {
        await appointmentAPI.create(formData);
      }
      navigate('/appointments');
    } catch (err) {
      console.error('Error saving appointment:', err);
      setError(
        err.response?.data?.message || 
        `Failed to ${isEdit ? 'update' : 'create'} appointment. Please try again.`
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading && (isEdit || patients.length === 0)) {
    return <div className="loading">Loading...</div>;
  }

  const departments = [...new Set(doctors.map(d => d.department))];

  return (
    <div className="appointment-form-container">
      <div className="card">
        <h2>{isEdit ? 'Edit Appointment' : 'Book New Appointment'}</h2>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">

            <div className="form-group">
              <label className="form-label">Patient *</label>
              <select
                name="patientId"
                className="input-field"
                value={formData.patientId}
                onChange={handleChange}
                required
                disabled={user.role === 'patient'}
              >
                <option value="">Select Patient</option>
                {patients.map(patient => (
                  <option key={patient.id || patient._id} value={patient.id || patient._id}>
                    {patient.name} ({patient.patientId || patient.id || patient._id})
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Department *</label>
              <select
                name="department"
                className="input-field"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Doctor *</label>
              <select
                name="doctorId"
                className="input-field"
                value={formData.doctorId}
                onChange={handleChange}
                required
                disabled={!formData.department}
              >
                <option value="">Select Doctor</option>
                {filteredDoctors.map(doctor => (
                  <option key={doctor.id || doctor._id} value={doctor.id || doctor._id}>
                    {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Appointment Date *</label>
              <input
                type="date"
                name="date"
                className="input-field"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Appointment Time *</label>
              <input
                type="time"
                name="time"
                className="input-field"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Reason for Visit *</label>
            <textarea
              name="reason"
              className="input-field"
              value={formData.reason}
              onChange={handleChange}
              rows="3"
              placeholder="Describe the reason for this appointment"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Additional Notes</label>
            <textarea
              name="notes"
              className="input-field"
              value={formData.notes}
              onChange={handleChange}
              rows="2"
              placeholder="Any additional information"
            />
          </div>

          {isEdit && (user.role === 'admin' || user.role === 'doctor') && (
            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="input-field"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="scheduled">Scheduled</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          )}

          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate('/appointments')}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEdit ? 'Update Appointment' : 'Book Appointment')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AppointmentForm;
