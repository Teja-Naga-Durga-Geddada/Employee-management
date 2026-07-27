import React from 'react';

/**
 * Application footer with copyright and links
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer mt-auto">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <p className="mb-0">
              &copy; {currentYear} EmployeeHub. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <small className="text-muted">
              Built with React.js & Bootstrap | Data stored in Local Storage
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
