import React from 'react';

/**
 * Toast notification component
 * Displays success, error, warning, and info messages
 */
const Toast = ({ toasts, onRemove }) => {
  if (!toasts.length) return null;

  const iconMap = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <div className="toast-container position-fixed top-0 end-0 p-3" style={{ zIndex: 9999 }}>
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast show align-items-center text-white bg-${toast.type === 'error' ? 'danger' : toast.type} border-0 mb-2`}
          role="alert"
        >
          <div className="d-flex">
            <div className="toast-body d-flex align-items-center gap-2">
              <span className="toast-icon">{iconMap[toast.type]}</span>
              {toast.message}
            </div>
            <button
              type="button"
              className="btn-close btn-close-white me-2 m-auto"
              onClick={() => onRemove(toast.id)}
              aria-label="Close"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Toast;
