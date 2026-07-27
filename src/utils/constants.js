// Application-wide constants

export const STORAGE_KEY = 'employee_management_data';

export const ITEMS_PER_PAGE = 5;

export const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Marketing',
  'Finance',
  'Sales',
  'Operations',
  'Design',
  'Support',
];

export const GENDERS = ['Male', 'Female', 'Other'];

export const STATUSES = ['Active', 'Inactive'];

export const SORT_OPTIONS = [
  { value: 'name-asc', label: 'Name (A-Z)' },
  { value: 'name-desc', label: 'Name (Z-A)' },
  { value: 'salary-asc', label: 'Salary (Low to High)' },
  { value: 'salary-desc', label: 'Salary (High to Low)' },
  { value: 'department-asc', label: 'Department (A-Z)' },
  { value: 'department-desc', label: 'Department (Z-A)' },
];

export const DEFAULT_PROFILE_IMAGE =
  'https://ui-avatars.com/api/?background=0D6EFD&color=fff&name=';
