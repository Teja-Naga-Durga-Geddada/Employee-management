// Form validation utilities for employee data

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s\-()]{10,15}$/;

/**
 * Validates a single email address
 */
export const isValidEmail = (email) => EMAIL_REGEX.test(email.trim());

/**
 * Validates phone number format
 */
export const isValidPhone = (phone) => PHONE_REGEX.test(phone.trim());

/**
 * Validates salary is a positive number
 */
export const isValidSalary = (salary) => {
  const num = Number(salary);
  return !isNaN(num) && num > 0;
};

/**
 * Validates all employee form fields and returns errors object
 */
export const validateEmployee = (employee, existingEmployees = [], currentId = null) => {
  const errors = {};

  if (!employee.fullName?.trim()) {
    errors.fullName = 'Full name is required';
  }

  if (!employee.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(employee.email)) {
    errors.email = 'Please enter a valid email address';
  } else {
    const duplicate = existingEmployees.find(
      (e) =>
        e.email.toLowerCase() === employee.email.trim().toLowerCase() &&
        e.id !== currentId
    );
    if (duplicate) {
      errors.email = 'This email is already registered';
    }
  }

  if (!employee.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!isValidPhone(employee.phone)) {
    errors.phone = 'Please enter a valid phone number (10-15 digits)';
  }

  if (!employee.gender) {
    errors.gender = 'Gender is required';
  }

  if (!employee.department) {
    errors.department = 'Department is required';
  }

  if (!employee.designation?.trim()) {
    errors.designation = 'Designation is required';
  }

  if (!employee.salary && employee.salary !== 0) {
    errors.salary = 'Salary is required';
  } else if (!isValidSalary(employee.salary)) {
    errors.salary = 'Salary must be a positive number';
  }

  if (!employee.joiningDate) {
    errors.joiningDate = 'Joining date is required';
  }

  if (!employee.address?.trim()) {
    errors.address = 'Address is required';
  }

  if (!employee.status) {
    errors.status = 'Status is required';
  }

  return errors;
};
