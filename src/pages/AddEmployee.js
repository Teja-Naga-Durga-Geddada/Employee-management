import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { addEmployee, fetchEmployeesAsync } from '../services/employeeService';
import LoadingSpinner from '../components/LoadingSpinner';

/**
 * Add Employee page - Form to create a new employee record
 */
const AddEmployee = ({ showToast, onDataChange }) => {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEmployeesAsync().then((data) => {
      setEmployees(data);
      setLoading(false);
    });
  }, []);

  const handleSubmit = (formData) => {
    const newEmployee = addEmployee(formData);
    showToast(`${newEmployee.fullName} added successfully!`, 'success');
    onDataChange?.();
    navigate(`/employee/${newEmployee.id}`);
  };

  const handleReset = () => {
    showToast('Form has been reset', 'info');
  };

  if (loading) {
    return <LoadingSpinner message="Preparing form..." />;
  }

  return (
    <div className="add-employee-page">
      <div className="page-header mb-4">
        <h2 className="page-title">Add New Employee</h2>
        <p className="text-muted">Fill in the details below to register a new employee.</p>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <EmployeeForm
            existingEmployees={employees}
            onSubmit={handleSubmit}
            onReset={handleReset}
            submitLabel="Add Employee"
          />
        </div>
      </div>
    </div>
  );
};

export default AddEmployee;
