// API configuration
const API_BASE_URL = 'http://localhost:5165/api/employees';

// Helper function to make API calls
async function apiCall(url, options = {}) {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || `API Error: ${response.status}`);
    }

    // Return empty response for DELETE (204 No Content)
    if (response.status === 204) {
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// Get all employees
export async function getAllEmployees() {
  return apiCall(API_BASE_URL);
}

// Get employee by ID
export async function getEmployeeById(id) {
  return apiCall(`${API_BASE_URL}/${id}`);
}

// Create new employee
export async function createEmployee(employeeData) {
  return apiCall(API_BASE_URL, {
    method: 'POST',
    body: JSON.stringify(employeeData),
  });
}

// Update employee
export async function updateEmployee(id, employeeData) {
  return apiCall(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(employeeData),
  });
}

// Delete employee
export async function deleteEmployee(id) {
  return apiCall(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
}
