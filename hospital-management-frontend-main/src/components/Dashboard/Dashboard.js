import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import './Dashboard.css';

const STATUS_COLORS = {
  SCHEDULED: 'warning',
  COMPLETED: 'success',
  CANCELLED: 'danger',
};

const th = { padding: '10px 12px', fontWeight: '600', color: '#374151', whiteSpace: 'nowrap' };
const td = { padding: '10px 12px', color: '#374151', verticalAlign: 'middle' };

const Dashboard = ({ user }) => {
  const [stats, setStats] = useState({ totalPatients: 0, totalDoctors: 0, totalAppointments: 0, scheduled: 0, completed: 0, cancelled: 0 });
  const [appointments, setAppointments] = useState([]);
  const [recentPatients, setRecentPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, dRes, aRes] = await Promise.all([
        api.get('/api/patients'),
        api.get('/api/doctors'),
        api.get('/api/appointments'),
      ]);
      const patients = pRes.data || [];
      const doctors  = dRes.data || [];
      const appts    = aRes.data || [];

      setStats({
        totalPatients:     patients.length,
        totalDoctors:      doctors.length,
        totalAppointments: appts.length,
        scheduled: appts.filter(a => a.status === 'SCHEDULED').length,
        completed: appts.filter(a => a.status === 'COMPLETED').length,
        cancelled: appts.filter(a => a.status === 'CANCELLED').length,
      });

      setAppointments([...appts].sort((a, b) => b.id - a.id));
      setRecentPatients(patients.slice(-5).reverse());
    } catch (err) {
      console.error('Dashboard load failed', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  const updateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    try {
      await api.put(`/api/appointments/${id}/status`, { status: newStatus });
      setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    } catch (err) {
      console.error('Status update failed', err);
    } finally {
      setUpdatingId(null);
    }
  };

  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good Morning' : h < 18 ? 'Good Afternoon' : 'Good Evening';
  };

  const isAdmin = user?.role?.toLowerCase() === 'admin';

  return (
    <div className="dashboard-container">
      <div className="welcome-banner">
        <h2>{greeting()}, {user?.name || user?.email}!</h2>
        <p>Welcome to your hospital management dashboard</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        {(isAdmin || user?.role === 'doctor' || user?.role === 'nurse') && (
          <div className="stat-card">
            <div className="stat-icon blue">👥</div>
            <div className="stat-info"><h3>{stats.totalPatients}</h3><p>Total Patients</p></div>
          </div>
        )}
        <div className="stat-card">
          <div className="stat-icon green">👨‍⚕️</div>
          <div className="stat-info"><h3>{stats.totalDoctors}</h3><p>Total Doctors</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">📅</div>
          <div className="stat-info"><h3>{stats.totalAppointments}</h3><p>Total Appointments</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">🕒</div>
          <div className="stat-info"><h3>{stats.scheduled}</h3><p>Scheduled</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">✅</div>
          <div className="stat-info"><h3>{stats.completed}</h3><p>Completed</p></div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fee2e2', color: '#dc2626' }}>❌</div>
          <div className="stat-info"><h3>{stats.cancelled}</h3><p>Cancelled</p></div>
        </div>
      </div>

      {/* Admin: appointment management table */}
      {isAdmin && (
        <div className="card" style={{ marginBottom: '24px' }}>
          <div className="card-header">
            <h3>📋 All Appointments — Manage Status</h3>
            <button onClick={loadData} style={{ background: '#3b82f6', color: '#fff', border: 'none', borderRadius: '6px', padding: '6px 14px', cursor: 'pointer', fontSize: '13px' }}>
              🔄 Refresh
            </button>
          </div>
          {loading ? (
            <p className="empty-message">Loading...</p>
          ) : appointments.length === 0 ? (
            <p className="empty-message">No appointments found</p>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', textAlign: 'left' }}>
                    <th style={th}>ID</th>
                    <th style={th}>Patient</th>
                    <th style={th}>Doctor</th>
                    <th style={th}>Specialization</th>
                    <th style={th}>Date & Time</th>
                    <th style={th}>Reason</th>
                    <th style={th}>Status</th>
                    <th style={th}>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map(appt => (
                    <tr key={appt.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                      <td style={td}>#{appt.id}</td>
                      <td style={td}>{appt.patient ? `${appt.patient.firstName} ${appt.patient.lastName}` : '—'}</td>
                      <td style={td}>{appt.doctor ? `${appt.doctor.firstName} ${appt.doctor.lastName}` : '—'}</td>
                      <td style={td}>{appt.doctor?.specialization || '—'}</td>
                      <td style={td}>{appt.appointmentDate ? new Date(appt.appointmentDate).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—'}</td>
                      <td style={td}>{appt.reason}</td>
                      <td style={td}>
                        <span className={`badge badge-${STATUS_COLORS[appt.status] || 'warning'}`}>{appt.status}</span>
                      </td>
                      <td style={td}>
                        <select
                          value={appt.status}
                          disabled={updatingId === appt.id}
                          onChange={e => updateStatus(appt.id, e.target.value)}
                          style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '13px', cursor: 'pointer' }}
                        >
                          <option value="SCHEDULED">SCHEDULED</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                        {updatingId === appt.id && <span style={{ marginLeft: '6px', fontSize: '12px', color: '#6b7280' }}>saving...</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Non-admin: recent appointments list */}
      {!isAdmin && (
        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <h3>Recent Appointments</h3>
              <Link to="/appointments" className="view-all-link">View All →</Link>
            </div>
            {appointments.slice(0, 5).length === 0 ? (
              <p className="empty-message">No appointments yet</p>
            ) : (
              <div className="list-items">
                {appointments.slice(0, 5).map(appt => (
                  <div key={appt.id} className="list-item">
                    <div className="item-info">
                      <div className="item-title">{appt.patient ? `${appt.patient.firstName} ${appt.patient.lastName}` : 'Patient'}</div>
                      <div className="item-subtitle">{appt.doctor ? `Dr. ${appt.doctor.lastName}` : ''} • {appt.reason}</div>
                    </div>
                    <span className={`badge badge-${STATUS_COLORS[appt.status] || 'warning'}`}>{appt.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="card">
            <div className="card-header">
              <h3>Recent Patients</h3>
              <Link to="/patients" className="view-all-link">View All →</Link>
            </div>
            {recentPatients.length === 0 ? (
              <p className="empty-message">No patients yet</p>
            ) : (
              <div className="list-items">
                {recentPatients.map(p => (
                  <div key={p.id} className="list-item">
                    <div className="item-avatar">{p.firstName?.charAt(0).toUpperCase()}</div>
                    <div className="item-info">
                      <div className="item-title">{p.firstName} {p.lastName}</div>
                      <div className="item-subtitle">{p.age} yrs • {p.gender}</div>
                    </div>
                    <span className={`badge badge-${p.status === 'ACTIVE' ? 'success' : 'warning'}`}>{p.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="card">
        <h3>Quick Actions</h3>
        <div className="quick-actions">
          <Link to="/appointments/new" className="quick-action-btn">
            <span className="action-icon">📅</span><span>Book Appointment</span>
          </Link>
          {(isAdmin || user?.role === 'doctor' || user?.role === 'nurse') && (
            <Link to="/patients/new" className="quick-action-btn">
              <span className="action-icon">➕</span><span>Add Patient</span>
            </Link>
          )}
          {isAdmin && (
            <Link to="/doctors/new" className="quick-action-btn">
              <span className="action-icon">👨‍⚕️</span><span>Add Doctor</span>
            </Link>
          )}
          <Link to="/appointments" className="quick-action-btn">
            <span className="action-icon">📋</span><span>View Appointments</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
