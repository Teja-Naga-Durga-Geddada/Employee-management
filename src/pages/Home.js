import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import Dashboard from '../components/Dashboard';
import LoadingSpinner from '../components/LoadingSpinner';
import { fetchEmployeesAsync } from '../services/employeeService';
import { calculateDashboardStats } from '../utils/helpers';

/**
 * Home page - Dashboard overview with quick stats and recent employees
 */
const Home = ({ showToast }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchEmployeesAsync();
      setEmployees(data);
      setStats(calculateDashboardStats(data));
    } catch {
      showToast('Failed to load dashboard data', 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return <LoadingSpinner message="Loading dashboard..." />;
  }

  const recentEmployees = [...employees]
    .sort((a, b) => new Date(b.joiningDate) - new Date(a.joiningDate))
    .slice(0, 5);

  return (
    <div className="home-page">
      <div className="page-header mb-4">
        <h2 className="page-title">Welcome to EmployeeHub</h2>
        <p className="text-muted">Manage your workforce efficiently with real-time insights.</p>
      </div>

      {stats && <Dashboard stats={stats} />}

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-transparent d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Recently Joined Employees</h5>
          <Link to="/employees" className="btn btn-sm btn-primary">
            View All Employees
          </Link>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Name</th>
                  <th>Department</th>
                  <th>Designation</th>
                  <th>Status</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {recentEmployees.map((emp) => (
                  <tr key={emp.id}>
                    <td>
                      <Link to={`/employee/${emp.id}`} className="text-decoration-none fw-semibold">
                        {emp.fullName}
                      </Link>
                    </td>
                    <td>{emp.department}</td>
                    <td>{emp.designation}</td>
                    <td>
                      <span className={`badge bg-${emp.status === 'Active' ? 'success' : 'secondary'}`}>
                        {emp.status}
                      </span>
                    </td>
                    <td>{new Date(emp.joiningDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="row g-3 mt-2">
        <div className="col-md-4">
          <Link to="/add" className="card quick-action-card border-0 shadow-sm text-decoration-none h-100">
            <div className="card-body text-center py-4">
              <span className="quick-action-icon">➕</span>
              <h6 className="mt-2 mb-0">Add New Employee</h6>
            </div>
          </Link>
        </div>
        <div className="col-md-4">
          <Link to="/employees" className="card quick-action-card border-0 shadow-sm text-decoration-none h-100">
            <div className="card-body text-center py-4">
              <span className="quick-action-icon">👥</span>
              <h6 className="mt-2 mb-0">Browse Employees</h6>
            </div>
          </Link>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100 bg-primary text-white">
            <div className="card-body text-center py-4">
              <span className="quick-action-icon">📊</span>
              <h6 className="mt-2 mb-0">{stats?.totalEmployees || 0} Total Employees</h6>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
