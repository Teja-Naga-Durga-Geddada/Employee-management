import React from 'react';
import { Link } from 'react-router-dom';
import { getProfileImage, formatCurrency, formatDate } from '../utils/helpers';

/**
 * Employee profile card component for grid/card view
 */
const EmployeeCard = ({ employee, onDelete }) => {
  const statusClass = employee.status === 'Active' ? 'success' : 'secondary';

  return (
    <div className="col-sm-6 col-lg-4 col-xl-3">
      <div className="card employee-card border-0 shadow-sm h-100">
        <div className="card-body text-center">
          <div className="employee-avatar-wrapper mx-auto mb-3">
            <img
              src={getProfileImage(employee)}
              alt={employee.fullName}
              className="employee-avatar rounded-circle"
              onError={(e) => {
                e.target.src = getProfileImage({ fullName: employee.fullName });
              }}
            />
            <span className={`status-dot status-${statusClass}`} title={employee.status} />
          </div>

          <h6 className="employee-name mb-1">{employee.fullName}</h6>
          <p className="text-muted small mb-1">{employee.designation}</p>
          <span className="badge bg-primary-subtle text-primary mb-2">{employee.department}</span>

          <div className="employee-card-details text-start small mt-3">
            <p className="mb-1">
              <span className="text-muted">ID:</span> {employee.id}
            </p>
            <p className="mb-1">
              <span className="text-muted">Email:</span>{' '}
              <span className="text-truncate d-inline-block" style={{ maxWidth: '180px' }}>
                {employee.email}
              </span>
            </p>
            <p className="mb-1">
              <span className="text-muted">Salary:</span> {formatCurrency(employee.salary)}
            </p>
            <p className="mb-0">
              <span className="text-muted">Joined:</span> {formatDate(employee.joiningDate)}
            </p>
          </div>

          <span className={`badge bg-${statusClass} mt-2`}>{employee.status}</span>
        </div>

        <div className="card-footer bg-transparent border-0 d-flex justify-content-center gap-2 pb-3">
          <Link to={`/employee/${employee.id}`} className="btn btn-sm btn-outline-primary">
            View
          </Link>
          <Link to={`/edit/${employee.id}`} className="btn btn-sm btn-outline-warning">
            Edit
          </Link>
          <button className="btn btn-sm btn-outline-danger" onClick={() => onDelete(employee)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
