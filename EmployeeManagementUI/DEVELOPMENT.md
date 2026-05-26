# React Frontend - Complete Developer Guide

## Architecture Overview

```
React Application
├── Routing Layer (React Router)
│   ├── / → EmployeeListPage
│   ├── /add → AddEmployeePage
│   └── /edit/:id → EditEmployeePage
├── Page Components (Pages)
│   └── Manage page-level state and logic
├── Reusable Components
│   ├── EmployeeList (display)
│   └── EmployeeForm (add/edit)
├── Services (API Layer)
│   └── employeeService.js (CRUD operations)
└── Styling (CSS)
    └── Global + Component-specific
```

## Component Breakdown

### EmployeeListPage
**Location**: `src/pages/EmployeeListPage.jsx`

Manages:
- Fetching all employees on mount
- Handling employee deletion
- Loading and error states
- Passing data to EmployeeList component

```javascript
- State: employees[], loading, error
- Effects: useEffect to fetch on mount
- Handler: handleDelete(id)
```

### AddEmployeePage
**Location**: `src/pages/AddEmployeePage.jsx`

Manages:
- Calling createEmployee API
- Showing loading state during submission
- Handling success/error
- Redirecting to list on success

```javascript
- State: loading, error
- Handler: handleSubmit(formData)
- Calls: createEmployee(formData)
```

### EditEmployeePage
**Location**: `src/pages/EditEmployeePage.jsx`

Manages:
- Fetching employee by ID
- Calling updateEmployee API
- Pre-filling form with data
- Handling success/error
- Redirecting to list on success

```javascript
- State: loading, error, employee
- Effects: useEffect to fetch by ID
- Handler: handleSubmit(formData)
- Calls: getEmployeeById(id), updateEmployee(id, data)
```

### EmployeeList (Reusable Component)
**Location**: `src/components/EmployeeList.jsx`

Displays:
- Table of employees
- Edit and Delete buttons
- Add New Employee button
- Loading/error states

```javascript
- Props: employees[], onDelete(), loading, error
- Pure presentational component
- No state management
```

### EmployeeForm (Reusable Component)
**Location**: `src/components/EmployeeForm.jsx`

Provides:
- Form for adding/editing employees
- Client-side validation
- Form fields: name, email, department, salary
- Submit and Cancel buttons

```javascript
- Props: initialData, onSubmit(), loading, error, title
- State: formData, validationErrors
- Handlers: handleChange(), handleSubmit(), validateForm()
```

### App Component
**Location**: `src/App.jsx`

Provides:
- Page layout (header, footer)
- Route configuration
- Navigation between pages

```javascript
- React Router setup
- Routes configuration
- Layout wrapper
```

## API Service Layer

**Location**: `src/services/employeeService.js`

Functions:
```javascript
getAllEmployees()           // GET /api/employees
getEmployeeById(id)         // GET /api/employees/{id}
createEmployee(data)        // POST /api/employees
updateEmployee(id, data)    // PUT /api/employees/{id}
deleteEmployee(id)          // DELETE /api/employees/{id}
```

Helper function:
```javascript
apiCall(url, options)       // Common API call wrapper
- Handles fetch
- Adds JSON headers
- Error handling
```

## State Management Flow

```
Page Component
  ↓
  useState (page state)
  ↓
  useEffect (fetch data)
  ↓
  Handler functions (process actions)
  ↓
  API calls via employeeService
  ↓
  Update state
  ↓
  Re-render → Pass data to child components
```

## Data Flow Examples

### Fetching Employees
```
EmployeeListPage
  ↓
useEffect calls getAllEmployees()
  ↓
employeeService calls fetch()
  ↓
Response: [...employees]
  ↓
Update state: setEmployees(data)
  ↓
Render EmployeeList component
  ↓
Display in table
```

### Adding Employee
```
AddEmployeePage
  ↓
User fills form → EmployeeForm
  ↓
handleSubmit() called
  ↓
Validation check
  ↓
createEmployee(formData) called
  ↓
API POST request
  ↓
Success → Show alert
  ↓
navigate('/') → Redirect to list
```

### Editing Employee
```
EditEmployeePage
  ↓
useEffect fetches employee by ID
  ↓
getEmployeeById(id) → API call
  ↓
Data → EmployeeForm (pre-fill)
  ↓
User modifies → handleChange()
  ↓
Submit → updateEmployee(id, data)
  ↓
API PUT request
  ↓
Success → navigate('/') → Redirect
```

## Error Handling Strategy

### Error Levels

1. **Network Errors**
   - Try-catch blocks
   - Show error message
   - Retry option

2. **API Errors**
   - Check response.ok
   - Extract error message
   - Display to user

3. **Validation Errors**
   - Client-side validation
   - Show field-level errors
   - Prevent API call

### Error Display

- **Page level**: Error message under title
- **Form level**: Validation errors under fields
- **API level**: Alert with error message
- **Console**: Detailed error logging

## Styling Architecture

### Global Styles (`src/index.css`)
- Reset styles
- Layout framework
- Common utilities

### App Layout (`src/App.css`)
- Header styling
- Container layout
- Footer styling
- Button styles
- Message styles

### Component Styles
- `EmployeeList.css` → Table and list styles
- `EmployeeForm.css` → Form and input styles

### CSS Features

- Flexbox for layout
- Gradients for headers
- Transitions for interactions
- Media queries for responsive
- No CSS framework (plain CSS)

## Routing Configuration

```javascript
App.jsx
├── Route: "/" → EmployeeListPage
├── Route: "/add" → AddEmployeePage
├── Route: "/edit/:id" → EditEmployeePage
└── 404: Not configured (defaults to /)
```

Usage:
```javascript
<Link to="/"> Home
<Link to="/add"> Add Employee
<Link to={`/edit/${id}`}> Edit
useNavigate() → navigate('/') Programmatic navigation
useParams() → Get route params like :id
```

## Hooks Used

### useState
- Form data management
- Loading/error states
- Component state

### useEffect
- Fetch data on mount
- Dependency array for re-runs

### useNavigate
- Programmatic navigation
- Redirects after actions

### useParams
- Get URL parameters
- Extract employee ID

## Best Practices Applied

1. **Component Design**
   - Small, focused components
   - Reusable components
   - Single responsibility

2. **State Management**
   - Minimal state
   - Clear data flow
   - No prop drilling

3. **Error Handling**
   - Try-catch blocks
   - User-friendly messages
   - Logging for debugging

4. **Code Organization**
   - Logical folder structure
   - Separation of concerns
   - Consistent naming

5. **Performance**
   - Dependency arrays in useEffect
   - Avoid unnecessary re-renders
   - Lazy loading possible

## Development Workflow

### Adding a New Feature

1. **Create component** in appropriate folder
2. **Define props** that component needs
3. **Add styling** in component CSS file
4. **Update routes** if new page
5. **Add API call** if needed in service
6. **Test** in browser

### Debugging

Open DevTools (F12):
- **Console**: Check for errors
- **Network**: Check API calls
- **Elements**: Inspect DOM
- **React DevTools**: Inspect components

### Common Patterns

**Fetching data on mount:**
```javascript
useEffect(() => {
  fetchData();
}, []);
```

**Handling form changes:**
```javascript
const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData(prev => ({ ...prev, [name]: value }));
};
```

**API error handling:**
```javascript
try {
  const data = await apiCall();
  setData(data);
} catch (err) {
  setError(err.message);
}
```

## Environment Configuration

### Development
- Port: 3000
- Base URL: https://localhost:7074
- Debug: Enabled

### Production
- Port: 4173 (preview)
- Minified: Yes
- Source maps: Optional

## Testing Checklist

- [ ] Can view all employees
- [ ] Can add new employee
- [ ] Can edit employee
- [ ] Can delete employee (with confirm)
- [ ] Form validation works
- [ ] Error messages display
- [ ] Loading states show
- [ ] Can navigate between pages
- [ ] Responsive on mobile
- [ ] API calls work

## Performance Optimization Tips

1. Code splitting (Vite does this)
2. Lazy loading routes (optional)
3. Memoization if needed
4. Avoid unnecessary renders
5. Optimize images in public/

## Security Considerations

- No hardcoded secrets
- HTTPS for API calls
- Input validation
- XSS prevention (React auto-escapes)
- CSRF token if needed

---

**Ready to develop!** 🚀
