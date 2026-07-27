import React from 'react';
import { Link } from 'react-router-dom';
import { getProfileImage, formatCurrency, formatDate } from '../utils/helpers';

/**
 * Employee table component with sortable columns and action buttons
 */
const EmployeeTable = ({ employees, onDelete }) => {
  if (!employees.length) {
    return (
      <div className="text-center py-5">
        <p className="text-muted fs-5">No employees found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive employee-table-wrapper" id="employee-print-area">
      <table className="table table-hover align-middle employee-table">
        <thead className="table-light">
          <tr>
            <th>Employee</th>
            <th>ID</th>
            <th>Department</th>
            <th>Designation</th>
            <th>Salary</th>
            <th>Joined</th>
            <th>Status</th>
            <th className="text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => {
            const statusClass = employee.status === 'Active' ? 'success' : 'secondary';
            return (
              <tr key={employee.id}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img
                      src={getProfileImage(employee)}
                      alt={employee.fullName}
                      className="table-avatar rounded-circle"
                      onError={(e) => {
                        e.target.src = getProfileImage({ fullName: employee.fullName });
                      }}
                    />
                    <div>
                      <div className="fw-semibold">{employee.fullName}</div>
                      <small className="text-muted">{employee.email}</small>
                    </div>
                  </div>
                </td>
                <td><code>{employee.id}</code></td>
                <td>{employee.department}</td>
                <td>{employee.designation}</td>
                <td className="fw-semibold">{formatCurrency(employee.salary)}</td>
                <td>{formatDate(employee.joiningDate)}</td>
                <td>
                  <span className={`badge bg-${statusClass}`}>{employee.status}</span>
                </td>
                <td>
                  <div className="d-flex justify-content-center gap-1">
                    <Link
                      to={`/employee/${employee.id}`}
                      className="btn btn-sm btn-outline-primary"
                      title="View Details"
                    >
                      👁
                    </Link>
                    <Link
                      to={`/edit/${employee.id}`}
                      className="btn btn-sm btn-outline-warning"
                      title="Edit"
                    >
                      ✏️
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => onDelete(employee)}
                      title="Delete"
                    >
                      🗑
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
