import React from 'react';
import { formatCurrency } from '../utils/helpers';

/**
 * Dashboard component displaying employee statistics in Bootstrap cards
 */
const Dashboard = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Employees',
      value: stats.totalEmployees,
      icon: '👥',
      color: 'primary',
      subtitle: 'All registered employees',
    },
    {
      title: 'Active Employees',
      value: stats.activeEmployees,
      icon: '✅',
      color: 'success',
      subtitle: 'Currently working',
    },
    {
      title: 'Inactive Employees',
      value: stats.inactiveEmployees,
      icon: '⏸️',
      color: 'warning',
      subtitle: 'Not currently active',
    },
    {
      title: 'Total Departments',
      value: stats.totalDepartments,
      icon: '🏢',
      color: 'info',
      subtitle: 'Unique departments',
    },
    {
      title: 'Highest Salary',
      value: formatCurrency(stats.highestSalary),
      icon: '📈',
      color: 'danger',
      subtitle: 'Top earner',
    },
    {
      title: 'Lowest Salary',
      value: formatCurrency(stats.lowestSalary),
      icon: '📉',
      color: 'secondary',
      subtitle: 'Entry level',
    },
    {
      title: 'Average Salary',
      value: formatCurrency(stats.averageSalary),
      icon: '💰',
      color: 'dark',
      subtitle: 'Company average',
    },
  ];

  return (
    <section className="dashboard-section mb-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="section-title mb-0">Dashboard Overview</h4>
        <span className="badge bg-primary">Live Stats</span>
      </div>
      <div className="row g-3">
        {statCards.map((card) => (
          <div className="col-6 col-md-4 col-xl-3" key={card.title}>
            <div className={`card stat-card border-0 shadow-sm h-100 stat-card-${card.color}`}>
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start">
                  <div>
                    <p className="stat-label text-muted mb-1">{card.title}</p>
                    <h3 className="stat-value mb-1">{card.value}</h3>
                    <small className="stat-subtitle text-muted">{card.subtitle}</small>
                  </div>
                  <span className="stat-icon">{card.icon}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Dashboard;
