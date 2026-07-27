import React, { useState } from 'react';
import { DEPARTMENTS, GENDERS, STATUSES } from '../utils/constants';
import { validateEmployee } from '../utils/validation';

const EMPTY_FORM = {
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  department: '',
  designation: '',
  salary: '',
  joiningDate: '',
  address: '',
  profileImage: '',
  status: 'Active',
};

/**
 * Reusable employee form for add and edit operations
 * Includes validation and error display below each input
 */
const EmployeeForm = ({ initialData, onSubmit, onReset, existingEmployees, currentId, submitLabel = 'Save Employee' }) => {
  const [formData, setFormData] = useState(initialData || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [previewImage, setPreviewImage] = useState(initialData?.profileImage || '');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }

    if (name === 'profileImage') {
      setPreviewImage(value);
    }
  };

  const handleSalaryChange = (e) => {
    const value = e.target.value;
    if (value === '' || /^\d+$/.test(value)) {
      handleChange(e);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateEmployee(formData, existingEmployees, currentId);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onSubmit(formData);
  };

  const handleReset = () => {
    setFormData(initialData || EMPTY_FORM);
    setErrors({});
    setPreviewImage(initialData?.profileImage || '');
    onReset?.();
  };

  const renderField = (name, label, type = 'text', options = {}) => (
    <div className={`col-md-${options.col || 6} mb-3`}>
      <label htmlFor={name} className="form-label fw-semibold">
        {label} {options.required !== false && <span className="text-danger">*</span>}
      </label>
      {type === 'select' ? (
        <select
          id={name}
          name={name}
          className={`form-select ${errors[name] ? 'is-invalid' : ''}`}
          value={formData[name]}
          onChange={handleChange}
        >
          <option value="">Select {label}</option>
          {options.choices.map((choice) => (
            <option key={choice} value={choice}>
              {choice}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
          rows={3}
          value={formData[name]}
          onChange={handleChange}
          placeholder={options.placeholder}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
          value={formData[name]}
          onChange={name === 'salary' ? handleSalaryChange : handleChange}
          placeholder={options.placeholder}
          readOnly={options.readOnly}
        />
      )}
      {errors[name] && <div className="invalid-feedback d-block">{errors[name]}</div>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="employee-form" noValidate>
      <div className="row">
        {/* Profile image preview */}
        <div className="col-12 mb-4 text-center">
          <div className="form-avatar-preview mx-auto">
            {previewImage ? (
              <img
                src={previewImage}
                alt="Profile preview"
                className="rounded-circle form-avatar-img"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
            ) : (
              <div className="form-avatar-placeholder rounded-circle">
                <span>👤</span>
              </div>
            )}
          </div>
        </div>

        {currentId && renderField('id', 'Employee ID', 'text', { readOnly: true, col: 4, required: false })}
        {renderField('fullName', 'Full Name', 'text', { placeholder: 'Enter full name' })}
        {renderField('email', 'Email', 'email', { placeholder: 'name@company.com' })}
        {renderField('phone', 'Phone Number', 'tel', { placeholder: '+1 (555) 000-0000' })}
        {renderField('gender', 'Gender', 'select', { choices: GENDERS })}
        {renderField('department', 'Department', 'select', { choices: DEPARTMENTS })}
        {renderField('designation', 'Designation', 'text', { placeholder: 'e.g. Software Engineer' })}
        {renderField('salary', 'Salary (USD)', 'text', { placeholder: 'Enter annual salary' })}
        {renderField('joiningDate', 'Joining Date', 'date')}
        {renderField('status', 'Status', 'select', { choices: STATUSES })}
        {renderField('profileImage', 'Profile Image URL', 'url', {
          placeholder: 'https://example.com/photo.jpg',
          required: false,
          col: 12,
        })}
        {renderField('address', 'Address', 'textarea', { placeholder: 'Full address', col: 12 })}
      </div>

      <div className="d-flex gap-2 mt-3">
        <button type="submit" className="btn btn-primary px-4">
          {submitLabel}
        </button>
        <button type="button" className="btn btn-outline-secondary px-4" onClick={handleReset}>
          Reset Form
        </button>
      </div>
    </form>
  );
};

export default EmployeeForm;
