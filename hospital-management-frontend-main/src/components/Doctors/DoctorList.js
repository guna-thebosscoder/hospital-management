import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { doctorAPI } from '../../services/api';
import './Doctors.css';

const DoctorList = ({ user }) => {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadDoctors();
  }, [filterDepartment]);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      setError('');
      
      const params = {};
      if (filterDepartment !== 'all') {
        params.department = filterDepartment;
      }
      
      const response = await doctorAPI.getAll(params);
      const doctorsData = response.data.data || response.data.doctors || response.data;
      setDoctors(doctorsData);
    } catch (err) {
      console.error('Error loading doctors:', err);
      setError('Failed to load doctors. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this doctor?')) {
      try {
        await doctorAPI.delete(id);
        loadDoctors();
      } catch (err) {
        console.error('Error deleting doctor:', err);
        alert('Failed to delete doctor. Please try again.');
      }
    }
  };

  const departments = [...new Set(doctors.map(d => d.department))];

  const filteredDoctors = doctors.filter(doctor => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      doctor.name?.toLowerCase().includes(search) ||
      doctor.doctorId?.toLowerCase().includes(search) ||
      doctor.specialization?.toLowerCase().includes(search)
    );
  });

  if (loading) {
    return <div className="loading">Loading doctors...</div>;
  }

  return (
    <div className="doctors-container">
      {error && <div className="alert alert-error">{error}</div>}
      <div className="action-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-actions">
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="input-field"
            style={{ marginRight: '10px', width: 'auto' }}
          >
            <option value="all">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>
          {user.role === 'admin' && (
            <Link to="/doctors/new" className="btn btn-primary">
              + Add Doctor
            </Link>
          )}
        </div>
      </div>

      <div className="card">
        {filteredDoctors.length === 0 ? (
          <div className="empty-state">
            <p>No doctors found</p>
            {user.role === 'admin' && (
              <Link to="/doctors/new" className="btn btn-primary">
                Add First Doctor
              </Link>
            )}
          </div>
        ) : (
          <div className="doctors-grid">
            {filteredDoctors.map((doctor) => (
              <div key={doctor.id || doctor._id} className="doctor-card">
                <div className="doctor-avatar">
                  {doctor.name.charAt(0).toUpperCase()}
                </div>
                <h3>{doctor.name}</h3>
                <p className="doctor-specialty">{doctor.specialization}</p>
                <div className="doctor-info">
                  <div className="info-row">
                    <span>🏥</span>
                    <span>{doctor.department}</span>
                  </div>
                  <div className="info-row">
                    <span>📞</span>
                    <span>{doctor.phone}</span>
                  </div>
                  <div className="info-row">
                    <span>📧</span>
                    <span>{doctor.email}</span>
                  </div>
                  <div className="info-row">
                    <span>💼</span>
                    <span>{doctor.experience} years exp.</span>
                  </div>
                  <div className="info-row">
                    <span className={`badge badge-${doctor.availability === 'available' ? 'success' : 'danger'}`}>
                      {doctor.availability}
                    </span>
                  </div>
                </div>
                <div className="doctor-actions">
                  {user.role === 'patient' && (
                    <Link to={`/appointments/new?doctorId=${doctor.doctorId}`} className="btn btn-primary btn-sm">
                      Book Appointment
                    </Link>
                  )}
                  {user.role === 'admin' && (
                    <>
                      <Link to={`/doctors/edit/${doctor.id || doctor._id}`} className="btn btn-secondary btn-sm">
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(doctor.id || doctor._id)}
                        className="btn btn-danger btn-sm"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorList;
