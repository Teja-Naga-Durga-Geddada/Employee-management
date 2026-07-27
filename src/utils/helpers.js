// General helper functions

import { DEFAULT_PROFILE_IMAGE } from './constants';

/**
 * Generates a unique employee ID
 */
export const generateEmployeeId = (existingEmployees) => {
  const maxNum = existingEmployees.reduce((max, emp) => {
    const num = parseInt(emp.id.replace('EMP', ''), 10);
    return num > max ? num : max;
  }, 0);
  return `EMP${String(maxNum + 1).padStart(4, '0')}`;
};

/**
 * Returns profile image URL with fallback to avatar generator
 */
export const getProfileImage = (employee) => {
  if (employee.profileImage?.trim()) {
    return employee.profileImage;
  }
  const name = encodeURIComponent(employee.fullName || 'User');
  return `${DEFAULT_PROFILE_IMAGE}${name}`;
};

/**
 * Sorts employees based on sort option value
 */
export const sortEmployees = (employees, sortOption) => {
  const sorted = [...employees];

  switch (sortOption) {
    case 'name-asc':
      return sorted.sort((a, b) => a.fullName.localeCompare(b.fullName));
    case 'name-desc':
      return sorted.sort((a, b) => b.fullName.localeCompare(a.fullName));
    case 'salary-asc':
      return sorted.sort((a, b) => Number(a.salary) - Number(b.salary));
    case 'salary-desc':
      return sorted.sort((a, b) => Number(b.salary) - Number(a.salary));
    case 'department-asc':
      return sorted.sort((a, b) => a.department.localeCompare(b.department));
    case 'department-desc':
      return sorted.sort((a, b) => b.department.localeCompare(a.department));
    default:
      return sorted;
  }
};

/**
 * Filters employees by search query and department
 */
export const filterEmployees = (employees, searchQuery, departmentFilter) => {
  let filtered = [...employees];

  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (emp) =>
        emp.fullName.toLowerCase().includes(query) ||
        emp.email.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query) ||
        emp.designation.toLowerCase().includes(query)
    );
  }

  if (departmentFilter && departmentFilter !== 'All') {
    filtered = filtered.filter((emp) => emp.department === departmentFilter);
  }

  return filtered;
};

/**
 * Calculates dashboard statistics from employee list
 */
export const calculateDashboardStats = (employees) => {
  const totalEmployees = employees.length;
  const activeEmployees = employees.filter((e) => e.status === 'Active').length;
  const inactiveEmployees = totalEmployees - activeEmployees;
  const departments = new Set(employees.map((e) => e.department));
  const totalDepartments = departments.size;

  const salaries = employees.map((e) => Number(e.salary)).filter((s) => !isNaN(s));
  const highestSalary = salaries.length ? Math.max(...salaries) : 0;
  const lowestSalary = salaries.length ? Math.min(...salaries) : 0;
  const averageSalary = salaries.length
    ? Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length)
    : 0;

  return {
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    totalDepartments,
    highestSalary,
    lowestSalary,
    averageSalary,
  };
};

/**
 * Formats currency for display
 */
export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

/**
 * Formats date for display
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
