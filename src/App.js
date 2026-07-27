import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Home from './pages/Home';
import Employees from './pages/Employees';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import EmployeeDetails from './pages/EmployeeDetails';
import { initializeSampleData, getAllEmployees, importEmployees } from './services/employeeService';
import { exportEmployeesToCSV, parseCSV } from './utils/csvHelpers';
import './App.css';

/**
 * Main App component - Layout, routing, dark mode, and global state
 */
function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('darkMode') === 'true';
  });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);

  // Initialize sample data on first load
  useEffect(() => {
    initializeSampleData();
  }, []);

  // Apply dark mode class to body
  useEffect(() => {
    document.body.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('darkMode', darkMode);
  }, [darkMode]);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleDataChange = useCallback(() => {
    setRefreshKey((k) => k + 1);
  }, []);

  const handleToggleDarkMode = () => {
    setDarkMode((prev) => !prev);
    showToast(darkMode ? 'Switched to Light Mode' : 'Switched to Dark Mode', 'info');
  };

  const handleExport = () => {
    const employees = getAllEmployees();
    if (!employees.length) {
      showToast('No employees to export', 'warning');
      return;
    }
    exportEmployeesToCSV(employees);
    showToast(`Exported ${employees.length} employees to CSV`, 'success');
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = parseCSV(event.target.result);
        const added = importEmployees(parsed);
        handleDataChange();
        showToast(`Successfully imported ${added} employee(s)`, 'success');
      } catch (err) {
        showToast(err.message || 'Failed to import CSV', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Router>
      <div className="app-wrapper d-flex flex-column min-vh-100">
        <Navbar
          darkMode={darkMode}
          onToggleDarkMode={handleToggleDarkMode}
          onExport={handleExport}
          onImport={handleImport}
          onPrint={handlePrint}
        />

        <div className="app-body d-flex flex-grow-1">
          <button
            className="sidebar-toggle btn btn-primary d-lg-none"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            ☰
          </button>

          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          <main className="app-main flex-grow-1">
            <div className="container-fluid py-4">
              <Routes>
                <Route path="/" element={<Home showToast={showToast} refreshKey={refreshKey} />} />
                <Route
                  path="/employees"
                  element={<Employees showToast={showToast} refreshKey={refreshKey} />}
                />
                <Route
                  path="/add"
                  element={<AddEmployee showToast={showToast} onDataChange={handleDataChange} />}
                />
                <Route
                  path="/edit/:id"
                  element={<EditEmployee showToast={showToast} onDataChange={handleDataChange} />}
                />
                <Route
                  path="/employee/:id"
                  element={<EmployeeDetails showToast={showToast} onDataChange={handleDataChange} />}
                />
              </Routes>
            </div>
          </main>
        </div>

        <Footer />
        <Toast toasts={toasts} onRemove={removeToast} />
      </div>
    </Router>
  );
}

export default App;
