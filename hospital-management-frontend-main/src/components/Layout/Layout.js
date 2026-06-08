import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Layout.css';

const Layout = ({ children, user, onLogout }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊', roles: ['admin', 'doctor', 'patient', 'nurse'] },
    { path: '/patients', label: 'Patients', icon: '👥', roles: ['admin', 'doctor', 'nurse'] },
    { path: '/doctors', label: 'Doctors', icon: '👨‍⚕️', roles: ['admin', 'patient'] },
    { path: '/appointments', label: 'Appointments', icon: '📅', roles: ['admin', 'doctor', 'patient', 'nurse'] },
  ];

  const filteredMenuItems = menuItems.filter(item => 
    item.roles.includes(user?.role)
  );

  return (
    <div className="main-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>🧠 GMS</h2>
          <p>Guna Mental Hospital</p>
        </div>
        <ul className="sidebar-menu">
          {filteredMenuItems.map((item) => (
            <li key={item.path}>
              <Link to={item.path} className={isActive(item.path)}>
                <span className="menu-icon">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <button onClick={onLogout} className="btn btn-secondary" style={{ width: '100%' }}>
            Logout
          </button>
        </div>
      </aside>
      
      <div className="main-content">
        <div className="top-bar">
          <h1>{location.pathname.split('/')[1].charAt(0).toUpperCase() + location.pathname.split('/')[1].slice(1) || 'Dashboard'}</h1>
          <div className="user-menu">
            <div className="user-info">
              <div className="name">{user?.name || user?.email}</div>
              <div className="role">{user?.role?.toUpperCase()}</div>
            </div>
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>
        </div>
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
