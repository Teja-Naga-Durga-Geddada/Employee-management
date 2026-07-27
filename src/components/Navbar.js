import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Top navigation bar with branding, dark mode toggle, and quick actions
 */
const Navbar = ({ darkMode, onToggleDarkMode, onExport, onImport, onPrint }) => {
  const handleImportClick = () => {
    document.getElementById('csv-import-input')?.click();
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-navbar sticky-top">
      <div className="container-fluid">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <span className="brand-icon">👥</span>
          <span className="brand-text">EmployeeHub</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <button className="btn btn-sm btn-outline-light nav-action-btn" onClick={onExport} title="Export CSV">
                📥 Export
              </button>
            </li>
            <li className="nav-item">
              <button className="btn btn-sm btn-outline-light nav-action-btn" onClick={handleImportClick} title="Import CSV">
                📤 Import
              </button>
              <input
                id="csv-import-input"
                type="file"
                accept=".csv"
                className="d-none"
                onChange={onImport}
              />
            </li>
            <li className="nav-item">
              <button className="btn btn-sm btn-outline-light nav-action-btn" onClick={onPrint} title="Print List">
                🖨️ Print
              </button>
            </li>
            <li className="nav-item">
              <button
                className="btn btn-sm btn-outline-light nav-action-btn dark-mode-toggle"
                onClick={onToggleDarkMode}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
