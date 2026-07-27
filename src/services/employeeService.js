// Local Storage CRUD service for employee data

import { STORAGE_KEY } from '../utils/constants';
import { generateEmployeeId } from '../utils/helpers';

/**
 * Sample employee data for initial load
 */
const SAMPLE_EMPLOYEES = [
  {
    id: 'EMP0001',
    fullName: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 123-4567',
    gender: 'Female',
    department: 'Engineering',
    designation: 'Senior Software Engineer',
    salary: 95000,
    joiningDate: '2021-03-15',
    address: '123 Tech Park, San Francisco, CA 94102',
    profileImage: 'https://randomuser.me/api/portraits/women/44.jpg',
    status: 'Active',
  },
  {
    id: 'EMP0002',
    fullName: 'Michael Chen',
    email: 'michael.chen@company.com',
    phone: '+1 (555) 234-5678',
    gender: 'Male',
    department: 'Marketing',
    designation: 'Marketing Manager',
    salary: 78000,
    joiningDate: '2020-07-22',
    address: '456 Market Street, New York, NY 10001',
    profileImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    status: 'Active',
  },
  {
    id: 'EMP0003',
    fullName: 'Emily Rodriguez',
    email: 'emily.rodriguez@company.com',
    phone: '+1 (555) 345-6789',
    gender: 'Female',
    department: 'Human Resources',
    designation: 'HR Specialist',
    salary: 65000,
    joiningDate: '2022-01-10',
    address: '789 Oak Avenue, Austin, TX 78701',
    profileImage: 'https://randomuser.me/api/portraits/women/68.jpg',
    status: 'Active',
  },
  {
    id: 'EMP0004',
    fullName: 'David Williams',
    email: 'david.williams@company.com',
    phone: '+1 (555) 456-7890',
    gender: 'Male',
    department: 'Finance',
    designation: 'Financial Analyst',
    salary: 72000,
    joiningDate: '2019-11-05',
    address: '321 Pine Road, Chicago, IL 60601',
    profileImage: 'https://randomuser.me/api/portraits/men/75.jpg',
    status: 'Inactive',
  },
  {
    id: 'EMP0005',
    fullName: 'Jessica Taylor',
    email: 'jessica.taylor@company.com',
    phone: '+1 (555) 567-8901',
    gender: 'Female',
    department: 'Sales',
    designation: 'Sales Executive',
    salary: 68000,
    joiningDate: '2023-04-18',
    address: '654 Elm Street, Seattle, WA 98101',
    profileImage: 'https://randomuser.me/api/portraits/women/26.jpg',
    status: 'Active',
  },
  {
    id: 'EMP0006',
    fullName: 'James Anderson',
    email: 'james.anderson@company.com',
    phone: '+1 (555) 678-9012',
    gender: 'Male',
    department: 'Engineering',
    designation: 'DevOps Engineer',
    salary: 88000,
    joiningDate: '2021-09-30',
    address: '987 Cedar Lane, Denver, CO 80201',
    profileImage: 'https://randomuser.me/api/portraits/men/46.jpg',
    status: 'Active',
  },
  {
    id: 'EMP0007',
    fullName: 'Amanda Lee',
    email: 'amanda.lee@company.com',
    phone: '+1 (555) 789-0123',
    gender: 'Female',
    department: 'Design',
    designation: 'UI/UX Designer',
    salary: 75000,
    joiningDate: '2022-06-12',
    address: '147 Birch Blvd, Portland, OR 97201',
    profileImage: 'https://randomuser.me/api/portraits/women/90.jpg',
    status: 'Active',
  },
  {
    id: 'EMP0008',
    fullName: 'Robert Martinez',
    email: 'robert.martinez@company.com',
    phone: '+1 (555) 890-1234',
    gender: 'Male',
    department: 'Support',
    designation: 'Support Lead',
    salary: 58000,
    joiningDate: '2020-02-28',
    address: '258 Maple Drive, Boston, MA 02101',
    profileImage: 'https://randomuser.me/api/portraits/men/22.jpg',
    status: 'Inactive',
  },
];

/**
 * Reads employees from localStorage
 */
const readFromStorage = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
};

/**
 * Writes employees to localStorage
 */
const writeToStorage = (employees) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
};

/**
 * Initializes sample data if storage is empty
 */
export const initializeSampleData = () => {
  const existing = readFromStorage();
  if (!existing || existing.length === 0) {
    writeToStorage(SAMPLE_EMPLOYEES);
    return SAMPLE_EMPLOYEES;
  }
  return existing;
};

/**
 * Gets all employees from localStorage
 */
export const getAllEmployees = () => {
  const data = readFromStorage();
  if (!data) {
    return initializeSampleData();
  }
  return data;
};

/**
 * Gets a single employee by ID
 */
export const getEmployeeById = (id) => {
  const employees = getAllEmployees();
  return employees.find((emp) => emp.id === id) || null;
};

/**
 * Adds a new employee with auto-generated ID
 */
export const addEmployee = (employeeData) => {
  const employees = getAllEmployees();
  const newEmployee = {
    ...employeeData,
    id: generateEmployeeId(employees),
    salary: Number(employeeData.salary),
  };
  employees.push(newEmployee);
  writeToStorage(employees);
  return newEmployee;
};

/**
 * Updates an existing employee
 */
export const updateEmployee = (id, employeeData) => {
  const employees = getAllEmployees();
  const index = employees.findIndex((emp) => emp.id === id);
  if (index === -1) return null;

  employees[index] = {
    ...employees[index],
    ...employeeData,
    id,
    salary: Number(employeeData.salary),
  };
  writeToStorage(employees);
  return employees[index];
};

/**
 * Deletes an employee by ID
 */
export const deleteEmployee = (id) => {
  const employees = getAllEmployees();
  const filtered = employees.filter((emp) => emp.id !== id);
  if (filtered.length === employees.length) return false;
  writeToStorage(filtered);
  return true;
};

/**
 * Bulk import employees (merges with existing, skips duplicate emails)
 */
export const importEmployees = (importedEmployees) => {
  const employees = getAllEmployees();
  const existingEmails = new Set(employees.map((e) => e.email.toLowerCase()));
  let addedCount = 0;

  importedEmployees.forEach((emp) => {
    if (!emp.fullName || !emp.email) return;
    if (existingEmails.has(emp.email.toLowerCase())) return;

    const newEmp = {
      ...emp,
      id: emp.id || generateEmployeeId([...employees, ...importedEmployees.slice(0, addedCount)]),
      salary: Number(emp.salary) || 0,
      status: emp.status || 'Active',
      gender: emp.gender || 'Other',
      department: emp.department || 'Operations',
    };
    employees.push(newEmp);
    existingEmails.add(emp.email.toLowerCase());
    addedCount++;
  });

  writeToStorage(employees);
  return addedCount;
};

/**
 * Clears all data and resets to sample data
 */
export const resetToSampleData = () => {
  writeToStorage(SAMPLE_EMPLOYEES);
  return SAMPLE_EMPLOYEES;
};

/**
 * Simulates async loading with a short delay
 */
export const fetchEmployeesAsync = () =>
  new Promise((resolve) => {
    setTimeout(() => resolve(getAllEmployees()), 600);
  });
