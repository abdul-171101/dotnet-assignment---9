import React from 'react';
import { Link } from 'react-router-dom';
import './EmployeeList.css';

export default function EmployeeList({ employees, onDelete, loading, error }) {
  if (loading) {
    return <div className="loading">Loading employees...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  if (!employees || employees.length === 0) {
    return (
      <div>
        <h2>Employee List</h2>
        <p>No employees found.</p>
        <Link to="/add" className="btn btn-primary">
          Add New Employee
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="header">
        <h2>Employee List</h2>
        <Link to="/add" className="btn btn-primary">
          Add New Employee
        </Link>
      </div>

      <table className="employee-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.department || '-'}</td>
              <td>${employee.salary?.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
              <td>
                <Link to={`/edit/${employee.id}`} className="btn btn-sm btn-info">
                  Edit
                </Link>
                <button
                  onClick={() => onDelete(employee.id)}
                  className="btn btn-sm btn-danger"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
