import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { patientAPI } from '../../services/api';
import './Patients.css';

const PatientForm = ({ user }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'male',
    dateOfBirth: '',
    phone: '',
    email: '',
    address: '',
    bloodGroup: 'O+',
    emergencyContact: '',
    emergencyContactName: '',
    status: 'active',
    medicalHistory: '',
    allergies: '',
    currentMedications: ''
  });

  useEffect(() => {
    if (isEdit) {
      loadPatient();
    }
  }, [id, isEdit]);

  const loadPatient = async () => {
    try {
      setLoading(true);
      const response = await patientAPI.getById(id);
      const patientData = response.data.data || response.data.patient || response.data;
      setFormData(patientData);
    } catch (err) {
      console.error('Error loading patient:', err);
      setError('Failed to load patient data.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await patientAPI.update(id, formData);
      } else {
        await patientAPI.create(formData);
      }
      navigate('/patients');
    } catch (err) {
      console.error('Error saving patient:', err);
      setError(
        err.response?.data?.message || 
        `Failed to ${isEdit ? 'update' : 'create'} patient. Please try again.`
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return <div className="loading">Loading patient data...</div>;
  }

  return (
    <div className="patient-form-container">
      <div className="card">
        <h2>{isEdit ? 'Edit Patient' : 'Add New Patient'}</h2>
        
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                className="input-field"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                className="input-field"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Age</label>
              <input
                type="number"
                name="age"
                className="input-field"
                value={formData.age}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Gender *</label>
              <select
                name="gender"
                className="input-field"
                value={formData.gender}
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Blood Group *</label>
              <select
                name="bloodGroup"
                className="input-field"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
                disabled={loading}
              >
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                className="input-field"
                value={formData.phone}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="input-field"
                value={formData.email}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Emergency Contact Name</label>
              <input
                type="text"
                name="emergencyContactName"
                className="input-field"
                value={formData.emergencyContactName}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Emergency Contact Number</label>
              <input
                type="tel"
                name="emergencyContact"
                className="input-field"
                value={formData.emergencyContact}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Status</label>
              <select
                name="status"
                className="input-field"
                value={formData.status}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="discharged">Discharged</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Address</label>
            <textarea
              name="address"
              className="input-field"
              value={formData.address}
              onChange={handleChange}
              rows="2"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Medical History</label>
            <textarea
              name="medicalHistory"
              className="input-field"
              value={formData.medicalHistory}
              onChange={handleChange}
              rows="3"
              placeholder="Previous medical conditions, surgeries, etc."
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Allergies</label>
            <textarea
              name="allergies"
              className="input-field"
              value={formData.allergies}
              onChange={handleChange}
              rows="2"
              placeholder="Known allergies"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Current Medications</label>
            <textarea
              name="currentMedications"
              className="input-field"
              value={formData.currentMedications}
              onChange={handleChange}
              rows="2"
              placeholder="Current medications and dosages"
              disabled={loading}
            />
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate('/patients')}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEdit ? 'Update Patient' : 'Add Patient')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientForm;
