import React, { useState, useRef, useEffect } from 'react';
import { DEPARTMENTS, SORT_OPTIONS } from '../utils/constants';

/**
 * Search bar with autocomplete suggestions, department filter, and sort options
 */
const SearchBar = ({
  searchQuery,
  onSearchChange,
  departmentFilter,
  onDepartmentChange,
  sortOption,
  onSortChange,
  employees,
  viewMode,
  onViewModeChange,
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const wrapperRef = useRef(null);

  // Generate search suggestions based on employee names
  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const query = searchQuery.toLowerCase();
      const matches = employees
        .filter((emp) => emp.fullName.toLowerCase().includes(query))
        .slice(0, 5)
        .map((emp) => ({
          id: emp.id,
          name: emp.fullName,
          department: emp.department,
        }));
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, employees]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSuggestionClick = (name) => {
    onSearchChange(name);
    setShowSuggestions(false);
  };

  return (
    <div className="search-bar-section card border-0 shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-3 align-items-end">
          {/* Search input with suggestions */}
          <div className="col-md-4" ref={wrapperRef}>
            <label htmlFor="search-input" className="form-label fw-semibold">
              Search Employees
            </label>
            <div className="position-relative">
              <input
                id="search-input"
                type="text"
                className="form-control"
                placeholder="Search by name, email, department..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                autoComplete="off"
              />
              {showSuggestions && (
                <ul className="search-suggestions list-group position-absolute w-100">
                  {suggestions.map((s) => (
                    <li
                      key={s.id}
                      className="list-group-item list-group-item-action suggestion-item"
                      onClick={() => handleSuggestionClick(s.name)}
                    >
                      <strong>{s.name}</strong>
                      <small className="text-muted d-block">{s.department}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Department filter */}
          <div className="col-md-3">
            <label htmlFor="department-filter" className="form-label fw-semibold">
              Department
            </label>
            <select
              id="department-filter"
              className="form-select"
              value={departmentFilter}
              onChange={(e) => onDepartmentChange(e.target.value)}
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          {/* Sort options */}
          <div className="col-md-3">
            <label htmlFor="sort-select" className="form-label fw-semibold">
              Sort By
            </label>
            <select
              id="sort-select"
              className="form-select"
              value={sortOption}
              onChange={(e) => onSortChange(e.target.value)}
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* View mode toggle */}
          <div className="col-md-2">
            <label className="form-label fw-semibold d-block">View</label>
            <div className="btn-group w-100" role="group">
              <button
                type="button"
                className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => onViewModeChange('table')}
                title="Table View"
              >
                📋
              </button>
              <button
                type="button"
                className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => onViewModeChange('cards')}
                title="Card View"
              >
                🃏
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;
