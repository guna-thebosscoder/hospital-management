import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { appointmentAPI } from '../../services/api';
import './Appointments.css';

const AppointmentList = ({ user }) => {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAppointments();
  }, [filterStatus, user]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      
      let response;
      
      // Load appointments based on user role
      if (user.role === 'patient') {
        response = await appointmentAPI.getByPatient(user.id || user._id);
      } else if (user.role === 'doctor') {
        response = await appointmentAPI.getByDoctor(user.id || user._id);
      } else {
        // Admin or nurse - get all appointments
        const params = {};
        if (filterStatus !== 'all') {
          params.status = filterStatus;
        }
        response = await appointmentAPI.getAll(params);
      }
      
      const appointmentsData = response.data.data || response.data.appointments || response.data;
      setAppointments(appointmentsData);
    } catch (err) {
      console.error('Error loading appointments:', err);
      setError('Failed to load appointments. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await appointmentAPI.updateStatus(id, newStatus);
      loadAppointments(); // Reload the list
    } catch (err) {
      console.error('Error updating appointment status:', err);
      alert('Failed to update appointment status. Please try again.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentAPI.delete(id);
        loadAppointments(); // Reload the list
      } catch (err) {
        console.error('Error deleting appointment:', err);
        alert('Failed to cancel appointment. Please try again.');
      }
    }
  };

  const filteredAppointments = appointments.filter(appointment => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      appointment.patientName?.toLowerCase().includes(search) ||
      appointment.doctorName?.toLowerCase().includes(search) ||
      appointment.appointmentId?.toLowerCase().includes(search)
    );
  });

  if (loading) {
    return <div className="loading">Loading appointments...</div>;
  }

  return (
    <div className="appointments-container">
      <div className="action-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-actions">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field"
            style={{ marginRight: '10px', width: 'auto' }}
          >
            <option value="all">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
          {(user.role === 'admin' || user.role === 'patient') && (
            <Link to="/appointments/new" className="btn btn-primary">
              + Book Appointment
            </Link>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        {filteredAppointments.length === 0 ? (
          <div className="empty-state">
            <p>No appointments found</p>
            {(user.role === 'admin' || user.role === 'patient') && (
              <Link to="/appointments/new" className="btn btn-primary">
                Book First Appointment
              </Link>
            )}
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Appointment ID</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Department</th>
                <th>Date</th>
                <th>Time</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => (
                <tr key={appointment.id || appointment._id}>
                  <td>{appointment.appointmentId}</td>
                  <td>{appointment.patientName}</td>
                  <td>{appointment.doctorName}</td>
                  <td>{appointment.department}</td>
                  <td>{appointment.date}</td>
                  <td>{appointment.time}</td>
                  <td>
                    <span className={`badge badge-${
                      appointment.status === 'completed' ? 'success' : 
                      appointment.status === 'cancelled' ? 'danger' : 'warning'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      {(user.role === 'doctor' || user.role === 'admin') && appointment.status === 'scheduled' && (
                        <>
                          <button
                            onClick={() => handleStatusChange(appointment.id || appointment._id, 'completed')}
                            className="btn-icon"
                            title="Mark Complete"
                          >
                            ✅
                          </button>
                          <button
                            onClick={() => handleStatusChange(appointment.id || appointment._id, 'cancelled')}
                            className="btn-icon"
                            title="Cancel"
                          >
                            ❌
                          </button>
                        </>
                      )}
                      {(user.role === 'patient' || user.role === 'admin') && appointment.status === 'scheduled' && (
                        <Link to={`/appointments/edit/${appointment.id || appointment._id}`} className="btn-icon" title="Edit">
                          ✏️
                        </Link>
                      )}
                      {(user.role === 'admin' || user.role === 'patient') && (
                        <button
                          onClick={() => handleDelete(appointment.id || appointment._id)}
                          className="btn-icon"
                          title="Delete"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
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

export default AppointmentList;
