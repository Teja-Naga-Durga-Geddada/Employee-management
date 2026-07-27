import React from 'react';
import { NavLink } from 'react-router-dom';

/**
 * Sidebar navigation with links to main app sections
 */
const Sidebar = ({ isOpen, onClose }) => {
  const navItems = [
    { to: '/', icon: '📊', label: 'Dashboard', end: true },
    { to: '/employees', icon: '👨‍💼', label: 'Employees' },
    { to: '/add', icon: '➕', label: 'Add Employee' },
  ];

  return (
    <>
      {isOpen && <div className="sidebar-overlay d-lg-none" onClick={onClose} />}
      <aside className={`app-sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header d-lg-none">
          <h6 className="mb-0">Navigation</h6>
          <button className="btn btn-sm btn-close" onClick={onClose} aria-label="Close sidebar" />
        </div>
        <nav className="sidebar-nav">
          <ul className="nav flex-column">
            {navItems.map((item) => (
              <li className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `nav-link sidebar-link ${isActive ? 'active' : ''}`
                  }
                  onClick={onClose}
                >
                  <span className="sidebar-icon">{item.icon}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <small className="text-muted">Employee Management v1.0</small>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
