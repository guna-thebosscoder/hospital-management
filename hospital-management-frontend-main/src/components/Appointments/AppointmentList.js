import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import './Appointments.css';

const AppointmentList = ({ user }) => {
  const [appointments, setAppointments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => { loadAppointments(); }, [filterStatus]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError('');
      const res = await api.get('/api/appointments');
      setAppointments(res.data || []);
    } catch (err) {
      setError('Failed to load appointments.');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/api/appointments/${id}/status`, { status: newStatus });
      loadAppointments();
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Cancel this appointment?')) {
      try {
        await api.delete(`/api/appointments/${id}`);
        loadAppointments();
      } catch (err) {
        alert('Failed to delete appointment.');
      }
    }
  };

  const patientName = (a) =>
    a.patient ? `${a.patient.firstName} ${a.patient.lastName}` : '—';

  const doctorName = (a) =>
    a.doctor ? `${a.doctor.firstName} ${a.doctor.lastName}` : '—';

  const filteredAppointments = appointments.filter(a => {
    const search = searchTerm.toLowerCase();
    const matchesSearch =
      patientName(a).toLowerCase().includes(search) ||
      doctorName(a).toLowerCase().includes(search) ||
      (a.reason || '').toLowerCase().includes(search);

    const matchesStatus =
      filterStatus === 'all' ||
      (a.status || '').toUpperCase() === filterStatus.toUpperCase();

    return matchesSearch && matchesStatus;
  });

  const badgeColor = (status) => {
    if (!status) return 'warning';
    const s = status.toUpperCase();
    if (s === 'COMPLETED') return 'success';
    if (s === 'CANCELLED') return 'danger';
    return 'warning';
  };

  const isAdmin = user?.role?.toLowerCase() === 'admin';

  return (
    <div className="appointments-container">
      <div className="action-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by patient, doctor or reason..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-actions">
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
            className="input-field"
            style={{ marginRight: '10px', width: 'auto' }}
          >
            <option value="all">All Status</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          {(isAdmin || user?.role === 'patient') && (
            <Link to="/appointments/new" className="btn btn-primary">+ Book Appointment</Link>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        {loading ? (
          <p className="empty-message">Loading appointments...</p>
        ) : filteredAppointments.length === 0 ? (
          <div className="empty-state">
            <p>No appointments found</p>
            {(isAdmin || user?.role === 'patient') && (
              <Link to="/appointments/new" className="btn btn-primary">Book Appointment</Link>
            )}
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>#</th>
                <th>Patient</th>
                <th>Doctor</th>
                <th>Specialization</th>
                <th>Date & Time</th>
                <th>Reason</th>
                <th>Status</th>
                {(isAdmin || user?.role === 'doctor') && <th>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map(appt => (
                <tr key={appt.id}>
                  <td>#{appt.id}</td>
                  <td>{patientName(appt)}</td>
                  <td>{doctorName(appt)}</td>
                  <td>{appt.doctor?.specialization || '—'}</td>
                  <td>
                    {appt.appointmentDate
                      ? new Date(appt.appointmentDate).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
                      : '—'}
                  </td>
                  <td>{appt.reason}</td>
                  <td>
                    <span className={`badge badge-${badgeColor(appt.status)}`}>
                      {appt.status}
                    </span>
                  </td>
                  {(isAdmin || user?.role === 'doctor') && (
                    <td>
                      <div className="action-buttons">
                        {appt.status === 'SCHEDULED' && (
                          <>
                            <button onClick={() => handleStatusChange(appt.id, 'COMPLETED')} className="btn-icon" title="Mark Complete">✅</button>
                            <button onClick={() => handleStatusChange(appt.id, 'CANCELLED')} className="btn-icon" title="Cancel">❌</button>
                          </>
                        )}
                        {isAdmin && (
                          <button onClick={() => handleDelete(appt.id)} className="btn-icon" title="Delete">🗑️</button>
                        )}
                      </div>
                    </td>
                  )}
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
