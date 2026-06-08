import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { doctorAPI } from '../../services/api';
import './Doctors.css';

const DoctorForm = ({ user }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = !!id;
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    specialization: '',
    department: 'General Medicine',
    phone: '',
    email: '',
    qualification: '',
    experience: '',
    availability: 'available',
    consultationFee: '',
    workingDays: [],
    workingHoursStart: '09:00',
    workingHoursEnd: '17:00',
    address: '',
    licenseNumber: ''
  });

  const departments = [
    'General Medicine',
    'Cardiology',
    'Neurology',
    'Orthopedics',
    'Pediatrics',
    'Gynecology',
    'Dermatology',
    'ENT',
    'Ophthalmology',
    'Psychiatry',
    'Surgery',
    'Emergency'
  ];

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  useEffect(() => {
    if (isEdit) {
      loadDoctor();
    }
  }, [id, isEdit]);

  const loadDoctor = async () => {
    try {
      setLoading(true);
      const response = await doctorAPI.getById(id);
      const doctorData = response.data.data || response.data.doctor || response.data;
      setFormData(doctorData);
    } catch (err) {
      console.error('Error loading doctor:', err);
      setError('Failed to load doctor data.');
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

  const handleDayToggle = (day) => {
    const currentDays = formData.workingDays || [];
    if (currentDays.includes(day)) {
      setFormData({
        ...formData,
        workingDays: currentDays.filter(d => d !== day)
      });
    } else {
      setFormData({
        ...formData,
        workingDays: [...currentDays, day]
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isEdit) {
        await doctorAPI.update(id, formData);
      } else {
        await doctorAPI.create(formData);
      }
      navigate('/doctors');
    } catch (err) {
      console.error('Error saving doctor:', err);
      setError(
        err.response?.data?.message || 
        `Failed to ${isEdit ? 'update' : 'create'} doctor. Please try again.`
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return <div className="loading">Loading doctor data...</div>;
  };

  return (
    <div className="doctor-form-container">
      <div className="card">
        <h2>{isEdit ? 'Edit Doctor' : 'Add New Doctor'}</h2>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Doctor ID</label>
              <input
                type="text"
                name="doctorId"
                className="input-field"
                value={formData.doctorId}
                readOnly
              />
            </div>

            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                name="name"
                className="input-field"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Specialization *</label>
              <input
                type="text"
                name="specialization"
                className="input-field"
                value={formData.specialization}
                onChange={handleChange}
                placeholder="e.g., Cardiologist, Surgeon"
                required
              />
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
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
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
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email *</label>
              <input
                type="email"
                name="email"
                className="input-field"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Qualification *</label>
              <input
                type="text"
                name="qualification"
                className="input-field"
                value={formData.qualification}
                onChange={handleChange}
                placeholder="e.g., MBBS, MD"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Experience (years) *</label>
              <input
                type="number"
                name="experience"
                className="input-field"
                value={formData.experience}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">License Number *</label>
              <input
                type="text"
                name="licenseNumber"
                className="input-field"
                value={formData.licenseNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Consultation Fee *</label>
              <input
                type="number"
                name="consultationFee"
                className="input-field"
                value={formData.consultationFee}
                onChange={handleChange}
                placeholder="Amount in currency"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Working Hours Start</label>
              <input
                type="time"
                name="workingHoursStart"
                className="input-field"
                value={formData.workingHoursStart}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Working Hours End</label>
              <input
                type="time"
                name="workingHoursEnd"
                className="input-field"
                value={formData.workingHoursEnd}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Availability Status</label>
              <select
                name="availability"
                className="input-field"
                value={formData.availability}
                onChange={handleChange}
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
                <option value="on-leave">On Leave</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Working Days</label>
            <div className="days-selector">
              {daysOfWeek.map(day => (
                <label key={day} className="day-checkbox">
                  <input
                    type="checkbox"
                    checked={(formData.workingDays || []).includes(day)}
                    onChange={() => handleDayToggle(day)}
                  />
                  <span>{day}</span>
                </label>
              ))}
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
            />
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate('/doctors')}
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Saving...' : (isEdit ? 'Update Doctor' : 'Add Doctor')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DoctorForm;
