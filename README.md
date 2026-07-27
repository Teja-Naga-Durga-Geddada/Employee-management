# EmployeeHub - Employee Management System

A complete **Employee Management System** built with **React.js**, **JavaScript**, **Bootstrap**, and **Local Storage**. No backend or database required — all data persists in the browser.

![React](https://img.shields.io/badge/React-19-blue)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-purple)
![Local Storage](https://img.shields.io/badge/Storage-Local%20Storage-green)

---

## Features

| Feature | Description |
|---------|-------------|
| **Dashboard** | Total employees, active/inactive counts, departments, salary stats |
| **CRUD Operations** | Add, edit, delete, and view employee details |
| **Search** | Search by name, email, department with autocomplete suggestions |
| **Filter & Sort** | Filter by department; sort by name, salary, department |
| **Views** | Table view and card view with pagination |
| **Validation** | Required fields, email, phone, and salary validation |
| **Dark Mode** | Toggle between light and dark themes |
| **CSV Export/Import** | Export and import employee data |
| **Print** | Print employee list |
| **Toast Notifications** | Success, error, warning, and info messages |
| **Confirmation Modal** | Confirm before deleting employees |
| **Responsive Design** | Works on desktop, tablet, and mobile |

---

## Step-by-Step Setup Instructions

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- npm (comes with Node.js)

### 1. Navigate to the project folder

```bash
cd employee-management
```

### 2. Install dependencies

```bash
npm install
```

This installs React, Bootstrap, React Router, and other required packages.

### 3. Start the development server

```bash
npm start
```

The app opens automatically at **http://localhost:3000**

### 4. Build for production

```bash
npm run build
```

Creates an optimized production build in the `build/` folder.

---

## Project Structure

```
employee-management/
│
├── public/
│   └── index.html              # HTML template
│
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Top navigation bar
│   │   ├── Sidebar.js          # Side navigation menu
│   │   ├── EmployeeForm.js     # Reusable add/edit form
│   │   ├── EmployeeTable.js    # Table view of employees
│   │   ├── EmployeeCard.js     # Card view of employee
│   │   ├── SearchBar.js        # Search, filter, sort controls
│   │   ├── Dashboard.js        # Statistics dashboard cards
│   │   ├── Footer.js           # App footer
│   │   ├── Toast.js            # Toast notifications
│   │   ├── ConfirmModal.js     # Delete confirmation modal
│   │   ├── Pagination.js       # List pagination
│   │   └── LoadingSpinner.js   # Loading animation
│   │
│   ├── pages/
│   │   ├── Home.js             # Dashboard home page
│   │   ├── Employees.js        # Employee directory page
│   │   ├── AddEmployee.js      # Add new employee page
│   │   ├── EditEmployee.js     # Edit employee page
│   │   └── EmployeeDetails.js  # Employee profile page
│   │
│   ├── services/
│   │   └── employeeService.js  # Local Storage CRUD operations
│   │
│   ├── utils/
│   │   ├── constants.js        # App constants and enums
│   │   ├── validation.js       # Form validation logic
│   │   ├── csvHelpers.js       # CSV import/export
│   │   └── helpers.js          # Sort, filter, format utilities
│   │
│   ├── App.js                  # Main app with routing
│   ├── App.css                 # Application styles
│   ├── index.js                # React entry point
│   └── index.css               # Global CSS variables
│
├── package.json
└── README.md
```

---

## How Each Component Works

### `App.js`
Root component that sets up React Router, dark mode state, toast notifications, and the main layout (Navbar + Sidebar + Footer). Handles CSV export/import and print globally.

### `Navbar.js`
Top navigation bar with app branding and action buttons for Export CSV, Import CSV, Print, and Dark Mode toggle.

### `Sidebar.js`
Fixed side navigation with links to Dashboard, Employees, and Add Employee. Collapsible on mobile with overlay.

### `Dashboard.js`
Receives calculated statistics as props and renders Bootstrap stat cards showing total employees, active/inactive counts, departments, and salary metrics.

### `SearchBar.js`
Combined search input with autocomplete suggestions, department filter dropdown, sort selector, and table/card view toggle.

### `EmployeeForm.js`
Reusable form component for both adding and editing employees. Validates all fields using `validation.js` and displays error messages below inputs.

### `EmployeeTable.js`
Responsive Bootstrap table displaying employees with avatar, details, status badges, and action buttons (View, Edit, Delete).

### `EmployeeCard.js`
Grid card layout showing employee profile image, key details, and action buttons for card view mode.

### `EmployeeDetails.js`
Full profile page with large avatar and all employee fields in a detail grid layout.

### `Pagination.js`
Calculates page numbers and renders Bootstrap pagination with "Showing X–Y of Z" info.

### `Toast.js`
Displays stacked toast notifications in the top-right corner with auto-dismiss after 4 seconds.

### `ConfirmModal.js`
Bootstrap modal overlay for confirming destructive actions like employee deletion.

### `LoadingSpinner.js`
Animated Bootstrap spinner shown during async data loading.

### `employeeService.js`
All Local Storage operations:
- `getAllEmployees()` — Read all employees
- `getEmployeeById(id)` — Get single employee
- `addEmployee(data)` — Create with auto-generated ID
- `updateEmployee(id, data)` — Update existing record
- `deleteEmployee(id)` — Remove employee
- `importEmployees(array)` — Bulk import from CSV
- `initializeSampleData()` — Load 8 sample employees on first visit

---

## Employee Fields

| Field | Type | Notes |
|-------|------|-------|
| Employee ID | Auto-generated | Format: EMP0001, EMP0002... |
| Full Name | Text | Required |
| Email | Email | Required, unique, validated |
| Phone Number | Tel | Required, 10-15 digits |
| Gender | Select | Male, Female, Other |
| Department | Select | 8 departments |
| Designation | Text | Required |
| Salary | Number | Required, positive integer |
| Joining Date | Date | Required |
| Address | Textarea | Required |
| Profile Image | URL | Optional, fallback avatar |
| Status | Select | Active / Inactive |

---

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home | Dashboard with stats and recent employees |
| `/employees` | Employees | Full directory with search/filter/sort |
| `/add` | Add Employee | New employee form |
| `/edit/:id` | Edit Employee | Edit existing employee |
| `/employee/:id` | Employee Details | Full profile view |

---

## Local Storage

Data is stored under the key `employee_management_data` as a JSON array. Sample data (8 employees) is loaded automatically on first visit.

To reset data, clear browser Local Storage for this site or use browser DevTools:
```javascript
localStorage.removeItem('employee_management_data');
```

---

## Technologies Used

- **React.js** — UI framework with functional components and Hooks
- **React Router** — Client-side routing
- **Bootstrap 5** — Responsive UI components
- **JavaScript (ES6+)** — Modern syntax
- **Local Storage** — Browser-based data persistence
- **CSS3** — Custom styling with CSS variables for theming

---

## License

This project is open source and available for educational purposes.
