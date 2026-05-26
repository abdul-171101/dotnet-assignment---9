import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EmployeeForm.css';

export default function EmployeeForm({ initialData, onSubmit, loading, error, title }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      email: '',
      department: '',
      salary: '',
    }
  );
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear validation error for this field
    setValidationErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      errors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 100) {
      errors.name = 'Name must not exceed 100 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!formData.email.includes('@')) {
      errors.email = 'Email must be valid';
    }

    if (formData.department && formData.department.length > 50) {
      errors.department = 'Department must not exceed 50 characters';
    }

    if (formData.salary) {
      const salary = parseFloat(formData.salary);
      if (isNaN(salary) || salary < 0) {
        errors.salary = 'Salary must be a valid number';
      }
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    await onSubmit(formData);
  };

  return (
    <div>
      <h2>{title}</h2>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="employee-form">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter employee name"
            className={validationErrors.name ? 'error' : ''}
          />
          {validationErrors.name && (
            <span className="error-message">{validationErrors.name}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter employee email"
            className={validationErrors.email ? 'error' : ''}
          />
          {validationErrors.email && (
            <span className="error-message">{validationErrors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input
            type="text"
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            placeholder="Enter department (optional)"
            className={validationErrors.department ? 'error' : ''}
          />
          {validationErrors.department && (
            <span className="error-message">{validationErrors.department}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salary</label>
          <input
            type="number"
            id="salary"
            name="salary"
            value={formData.salary}
            onChange={handleChange}
            placeholder="Enter salary (optional)"
            step="0.01"
            min="0"
            className={validationErrors.salary ? 'error' : ''}
          />
          {validationErrors.salary && (
            <span className="error-message">{validationErrors.salary}</span>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : 'Save'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
