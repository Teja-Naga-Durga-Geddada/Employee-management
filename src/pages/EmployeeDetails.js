import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { getEmployeeById, deleteEmployee } from '../services/employeeService';
import { getProfileImage, formatCurrency, formatDate } from '../utils/helpers';

/**
 * Employee Details page - Full profile view of a single employee
 */
const EmployeeDetails = ({ showToast, onDataChange }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      const emp = getEmployeeById(id);
      setEmployee(emp);
      setLoading(false);
    }, 400);
  }, [id]);

  const handleDelete = () => {
    const success = deleteEmployee(id);
    if (success) {
      showToast(`${employee.fullName} has been deleted`, 'success');
      onDataChange?.();
      navigate('/employees');
    } else {
      showToast('Failed to delete employee', 'error');
    }
    setShowDeleteModal(false);
  };

  if (loading) {
    return <LoadingSpinner message="Loading employee profile..." />;
  }

  if (!employee) {
    return (
      <div className="text-center py-5">
        <h3>Employee Not Found</h3>
        <p className="text-muted">The employee with ID {id} does not exist.</p>
        <Link to="/employees" className="btn btn-primary">
          Back to Employees
        </Link>
      </div>
    );
  }

  const statusClass = employee.status === 'Active' ? 'success' : 'secondary';

  const detailFields = [
    { label: 'Employee ID', value: employee.id },
    { label: 'Email', value: employee.email },
    { label: 'Phone', value: employee.phone },
    { label: 'Gender', value: employee.gender },
    { label: 'Department', value: employee.department },
    { label: 'Designation', value: employee.designation },
    { label: 'Salary', value: formatCurrency(employee.salary) },
    { label: 'Joining Date', value: formatDate(employee.joiningDate) },
    { label: 'Address', value: employee.address },
  ];

  return (
    <div className="employee-details-page">
      <div className="page-header d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <Link to="/employees" className="text-decoration-none text-muted small">
            ← Back to Employees
          </Link>
          <h2 className="page-title mb-0 mt-1">Employee Profile</h2>
        </div>
        <div className="d-flex gap-2">
          <Link to={`/edit/${employee.id}`} className="btn btn-warning">
            ✏️ Edit
          </Link>
          <button className="btn btn-danger" onClick={() => setShowDeleteModal(true)}>
            🗑 Delete
          </button>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card border-0 shadow-sm text-center profile-card">
            <div className="card-body py-4">
              <img
                src={getProfileImage(employee)}
                alt={employee.fullName}
                className="profile-detail-avatar rounded-circle mb-3"
                onError={(e) => {
                  e.target.src = getProfileImage({ fullName: employee.fullName });
                }}
              />
              <h4 className="mb-1">{employee.fullName}</h4>
              <p className="text-muted">{employee.designation}</p>
              <span className="badge bg-primary mb-2">{employee.department}</span>
              <br />
              <span className={`badge bg-${statusClass}`}>{employee.status}</span>
            </div>
          </div>
        </div>

        <div className="col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent">
              <h5 className="mb-0">Personal & Professional Details</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                {detailFields.map((field) => (
                  <div className="col-md-6" key={field.label}>
                    <div className="detail-field">
                      <small className="text-muted d-block">{field.label}</small>
                      <span className="fw-semibold">{field.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmModal
        show={showDeleteModal}
        title="Delete Employee"
        message={`Are you sure you want to delete ${employee.fullName}? This action cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
};

export default EmployeeDetails;
