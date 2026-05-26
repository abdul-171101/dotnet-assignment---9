import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import EmployeeListPage from './pages/EmployeeListPage';
import AddEmployeePage from './pages/AddEmployeePage';
import EditEmployeePage from './pages/EditEmployeePage';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="header">
          <h1>Employee Management System</h1>
        </header>

        <main className="container">
          <Routes>
            <Route path="/" element={<EmployeeListPage />} />
            <Route path="/add" element={<AddEmployeePage />} />
            <Route path="/edit/:id" element={<EditEmployeePage />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2026 Employee Management System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
