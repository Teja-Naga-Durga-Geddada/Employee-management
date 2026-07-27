import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import LoadingSpinner from '../components/LoadingSpinner';
import { getEmployeeById, updateEmployee, getAllEmployees } from '../services/employeeService';

/**
 * Edit Employee page - Form to update an existing employee record
 */
const EditEmployee = ({ showToast, onDataChange }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const emp = getEmployeeById(id);
    if (!emp) {
      setNotFound(true);
    } else {
      setEmployee({ ...emp, salary: String(emp.salary) });
    }
    setEmployees(getAllEmployees());
    setLoading(false);
  }, [id]);

  const handleSubmit = (formData) => {
    const updated = updateEmployee(id, formData);
    if (updated) {
      showToast(`${updated.fullName} updated successfully!`, 'success');
      onDataChange?.();
      navigate(`/employee/${id}`);
    } else {
      showToast('Failed to update employee', 'error');
    }
  };

  const handleReset = () => {
    const original = getEmployeeById(id);
    if (original) {
      setEmployee({ ...original, salary: String(original.salary) });
      showToast('Form reset to original values', 'info');
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading employee data..." />;
  }

  if (notFound) {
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

  return (
    <div className="edit-employee-page">
      <div className="page-header mb-4">
        <h2 className="page-title">Edit Employee</h2>
        <p className="text-muted">
          Updating record for <strong>{employee.fullName}</strong> ({employee.id})
        </p>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <EmployeeForm
            initialData={employee}
            existingEmployees={employees}
            currentId={id}
            onSubmit={handleSubmit}
            onReset={handleReset}
            submitLabel="Update Employee"
          />
        </div>
      </div>
    </div>
  );
};

export default EditEmployee;
