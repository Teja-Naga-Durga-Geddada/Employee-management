import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeCard from '../components/EmployeeCard';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import LoadingSpinner from '../components/LoadingSpinner';
import { getAllEmployees, deleteEmployee, fetchEmployeesAsync } from '../services/employeeService';
import { filterEmployees, sortEmployees } from '../utils/helpers';
import { ITEMS_PER_PAGE } from '../utils/constants';

/**
 * Employees page - Full employee list with search, filter, sort, and pagination
 */
const Employees = ({ showToast, refreshKey }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [sortOption, setSortOption] = useState('name-asc');
  const [viewMode, setViewMode] = useState('table');
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const loadEmployees = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchEmployeesAsync();
      setEmployees(data);
    } catch {
      showToast('Failed to load employees', 'error');
      setEmployees(getAllEmployees());
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees, refreshKey]);

  const processedEmployees = useMemo(() => {
    const filtered = filterEmployees(employees, searchQuery, departmentFilter);
    return sortEmployees(filtered, sortOption);
  }, [employees, searchQuery, departmentFilter, sortOption]);

  const totalPages = Math.ceil(processedEmployees.length / ITEMS_PER_PAGE);
  const paginatedEmployees = processedEmployees.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, departmentFilter, sortOption]);

  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;
    const success = deleteEmployee(deleteTarget.id);
    if (success) {
      showToast(`${deleteTarget.fullName} has been deleted`, 'success');
      loadEmployees();
    } else {
      showToast('Failed to delete employee', 'error');
    }
    setDeleteTarget(null);
  };

  if (loading) {
    return <LoadingSpinner message="Loading employees..." />;
  }

  return (
    <div className="employees-page">
      <div className="page-header d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <div>
          <h2 className="page-title mb-1">Employee Directory</h2>
          <p className="text-muted mb-0">{employees.length} employees total</p>
        </div>
        <Link to="/add" className="btn btn-primary">
          ➕ Add Employee
        </Link>
      </div>

      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        departmentFilter={departmentFilter}
        onDepartmentChange={setDepartmentFilter}
        sortOption={sortOption}
        onSortChange={setSortOption}
        employees={employees}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
      />

      {viewMode === 'table' ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body p-0">
            <EmployeeTable employees={paginatedEmployees} onDelete={setDeleteTarget} />
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {paginatedEmployees.length ? (
            paginatedEmployees.map((emp) => (
              <EmployeeCard key={emp.id} employee={emp} onDelete={setDeleteTarget} />
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <p className="text-muted fs-5">No employees found matching your criteria.</p>
            </div>
          )}
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        totalItems={processedEmployees.length}
        itemsPerPage={ITEMS_PER_PAGE}
      />

      <ConfirmModal
        show={!!deleteTarget}
        title="Delete Employee"
        message={`Are you sure you want to delete ${deleteTarget?.fullName}? This action cannot be undone.`}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default Employees;
