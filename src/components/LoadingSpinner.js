import React from 'react';

/**
 * Loading spinner animation component
 */
const LoadingSpinner = ({ message = 'Loading...' }) => (
  <div className="loading-container d-flex flex-column align-items-center justify-content-center py-5">
    <div className="spinner-border text-primary loading-spinner" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
    <p className="mt-3 text-muted loading-text">{message}</p>
  </div>
);

export default LoadingSpinner;
