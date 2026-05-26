import React, { useState, useEffect } from 'react';
import EmployeeList from '../components/EmployeeList';
import { getAllEmployees, deleteEmployee } from '../services/employeeService';

export default function EmployeeListPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    setLoading(true);
    setError('');

    try {
      const data = await getAllEmployees();
      setEmployees(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteEmployee(id);
        alert('Employee deleted successfully!');
        fetchEmployees();
      } catch (err) {
        alert('Failed to delete employee: ' + err.message);
      }
    }
  };

  return (
    <EmployeeList
      employees={employees}
      onDelete={handleDelete}
      loading={loading}
      error={error}
    />
  );
}
