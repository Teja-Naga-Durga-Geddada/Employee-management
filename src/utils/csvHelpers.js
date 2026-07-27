// CSV import/export utilities

const CSV_HEADERS = [
  'id',
  'fullName',
  'email',
  'phone',
  'gender',
  'department',
  'designation',
  'salary',
  'joiningDate',
  'address',
  'profileImage',
  'status',
];

/**
 * Escapes a CSV field value
 */
const escapeCSV = (value) => {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

/**
 * Exports employee array to CSV string and triggers download
 */
export const exportEmployeesToCSV = (employees, filename = 'employees.csv') => {
  const headerRow = CSV_HEADERS.join(',');
  const dataRows = employees.map((emp) =>
    CSV_HEADERS.map((key) => escapeCSV(emp[key])).join(',')
  );
  const csvContent = [headerRow, ...dataRows].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

/**
 * Parses CSV text into employee objects
 */
export const parseCSV = (csvText) => {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) {
    throw new Error('CSV file must contain a header row and at least one data row');
  }

  const headers = parseCSVLine(lines[0]);
  const employees = [];

  for (let i = 1; i < lines.length; i++) {
    if (!lines[i].trim()) continue;
    const values = parseCSVLine(lines[i]);
    const employee = {};
    headers.forEach((header, index) => {
      employee[header.trim()] = values[index]?.trim() ?? '';
    });

    if (employee.salary) {
      employee.salary = Number(employee.salary);
    }

    employees.push(employee);
  }

  return employees;
};

/**
 * Parses a single CSV line handling quoted fields
 */
const parseCSVLine = (line) => {
  const result = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
};
