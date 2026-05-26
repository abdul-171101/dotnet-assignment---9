import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import EmployeeForm from '../components/EmployeeForm';
import { getEmployeeById, updateEmployee } from '../services/employeeService';

export default function EditEmployeePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await getEmployeeById(id);
        setEmployee(data);
      } catch (err) {
        setError(err.message || 'Failed to fetch employee');
      } finally {
        setLoading(false);
      }
    };

    fetchEmployee();
  }, [id]);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');

    try {
      await updateEmployee(id, formData);
      alert('Employee updated successfully!');
      navigate('/');
    } catch (err) {
      setError(err.message || 'Failed to update employee');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading employee...</div>;
  }

  if (!employee) {
    return <div className="error">Employee not found</div>;
  }

  return (
    <EmployeeForm
      title="Edit Employee"
      initialData={employee}
      onSubmit={handleSubmit}
      loading={loading}
      error={error}
    />
  );
}
