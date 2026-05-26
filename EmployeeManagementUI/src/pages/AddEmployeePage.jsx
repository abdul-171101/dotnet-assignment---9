import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { createEmployee } from '../services/employeeService';

export default function AddEmployeePage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');

    try {
      await createEmployee(formData);
      alert('Employee created successfully!');
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to create employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <EmployeeForm
      title="Add New Employee"
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    />
  );
}
