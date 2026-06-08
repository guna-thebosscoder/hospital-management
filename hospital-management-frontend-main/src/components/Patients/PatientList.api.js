import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { patientAPI } from '../../services/api';
import './Patients.css';

const PatientList = ({ user }) => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadPatients();
  }, [filterStatus]);

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Build query parameters
      const params = {};
      if (filterStatus !== 'all') {
        params.status = filterStatus;
      }
      
      // Call API
      const response = await patientAPI.getAll(params);
      
      // Extract data (adjust based on your API response structure)
      const patientsData = response.data.data || response.data.patients || response.data;
      setPatients(patientsData);
    } catch (err) {
      console.error('Error loading patients:', err);
      setError('Failed to load patients. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadPatients();
      return;
    }

    try {
      setLoading(true);
      const response = await patientAPI.search(searchTerm);
      const patientsData = response.data.data || response.data.patients || response.data;
      setPatients(patientsData);
    } catch (err) {
      console.error('Error searching patients:', err);
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this patient?')) {
      try {
        await patientAPI.delete(id);
        loadPatients(); // Reload the list
      } catch (err) {
        console.error('Error deleting patient:', err);
        alert('Failed to delete patient. Please try again.');
      }
    }
  };

  const filteredPatients = patients.filter(patient => {
    if (!searchTerm) return true;
    const search = searchTerm.toLowerCase();
    return (
      patient.name?.toLowerCase().includes(search) ||
      patient.patientId?.toLowerCase().includes(search) ||
      patient.phone?.includes(search)
    );
  });

  if (loading) {
    return <div className="loading">Loading patients...</div>;
  }

  return (
    <div className="patients-container">
      <div className="action-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
          <button onClick={handleSearch} className="btn btn-secondary" style={{ marginLeft: '10px' }}>
            Search
          </button>
        </div>
        <div className="filter-actions">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="input-field"
            style={{ marginRight: '10px', width: 'auto' }}
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="discharged">Discharged</option>
          </select>
          {(user.role === 'admin' || user.role === 'doctor' || user.role === 'nurse') && (
            <Link to="/patients/new" className="btn btn-primary">
              + Add Patient
            </Link>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        {filteredPatients.length === 0 ? (
          <div className="empty-state">
            <p>No patients found</p>
            {(user.role === 'admin' || user.role === 'doctor') && (
              <Link to="/patients/new" className="btn btn-primary">
                Add First Patient
              </Link>
            )}
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Phone</th>
                <th>Blood Group</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id || patient._id}>
                  <td>{patient.patientId}</td>
                  <td>{patient.name}</td>
                  <td>{patient.age}</td>
                  <td>{patient.gender}</td>
                  <td>{patient.phone}</td>
                  <td>{patient.bloodGroup}</td>
                  <td>
                    <span className={`badge badge-${
                      patient.status === 'active' ? 'success' : 
                      patient.status === 'inactive' ? 'warning' : 'info'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <Link to={`/patients/${patient.id || patient._id}`} className="btn-icon" title="View">
                        👁️
                      </Link>
                      {(user.role === 'admin' || user.role === 'doctor') && (
                        <>
                          <Link to={`/patients/edit/${patient.id || patient._id}`} className="btn-icon" title="Edit">
                            ✏️
                          </Link>
                          <button
                            onClick={() => handleDelete(patient.id || patient._id)}
                            className="btn-icon"
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </>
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

export default PatientList;
