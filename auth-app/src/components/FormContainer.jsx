import React from 'react';
import './FormContainer.css';

const FormContainer = ({ title, subtitle, children, footer }) => {
  return (
    <div className="form-container">
      <div className="form-card">
        <div className="form-header">
          <h1 className="form-title">{title}</h1>
          {subtitle && <p className="form-subtitle">{subtitle}</p>}
        </div>
        {children}
        {footer && <div className="form-footer">{footer}</div>}
      </div>
    </div>
  );
};

export default FormContainer;
