# Employee Management UI

A simple, clean React frontend for the Employee Management System. Built with React 18, React Router, and Vite.

## Features

- ✅ Display all employees in a table
- ✅ Add new employees
- ✅ Edit existing employees
- ✅ Delete employees with confirmation
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ Clean minimal UI

## Project Structure

```
EmployeeManagementUI/
├── src/
│   ├── components/
│   │   ├── EmployeeList.jsx       # Employee table component
│   │   ├── EmployeeList.css
│   │   ├── EmployeeForm.jsx       # Reusable form component
│   │   └── EmployeeForm.css
│   ├── pages/
│   │   ├── EmployeeListPage.jsx   # Main list page
│   │   ├── AddEmployeePage.jsx    # Add employee page
│   │   └── EditEmployeePage.jsx   # Edit employee page
│   ├── services/
│   │   └── employeeService.js     # API calls
│   ├── App.jsx                     # Main app with routing
│   ├── App.css
│   ├── main.jsx                    # Entry point
│   └── index.css
├── public/                         # Static assets
├── index.html                      # HTML template
├── package.json
├── vite.config.js
└── README.md
```

## Technologies

- **Framework**: React 18
- **Router**: React Router v6
- **Build Tool**: Vite
- **Styling**: CSS (no frameworks)
- **API**: Fetch API

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend API running on https://localhost:7074

## Installation

### Step 1: Install Dependencies

```bash
cd EmployeeManagementUI
npm install
```

### Step 2: Configure API URL (if needed)

Edit `src/services/employeeService.js` and change `API_BASE_URL` if your backend is on a different URL:

```javascript
const API_BASE_URL = 'https://localhost:7074/api/employees';
```

### Step 3: Start Development Server

```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Available Scripts

### `npm run dev`
Starts the development server with hot reload.

### `npm run build`
Builds the project for production in the `dist` folder.

### `npm run preview`
Preview the production build locally.

## API Integration

The app communicates with the ASP.NET Core backend API. Make sure the backend is running before starting the frontend.

### Endpoints Used

- `GET /api/employees` - Get all employees
- `GET /api/employees/{id}` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee

## Features in Detail

### Employee List Page (/)
- Displays all employees in a table
- Shows: ID, Name, Email, Department, Salary
- Edit button to modify employee
- Delete button with confirmation
- Add New Employee button
- Loading state while fetching
- Error message display

### Add Employee Page (/add)
- Form with fields: Name, Email, Department, Salary
- Client-side validation
- Required field indicators (*)
- Submit and Cancel buttons
- Success/error alerts
- Redirects to list page after creation

### Edit Employee Page (/edit/:id)
- Prefilled form with employee data
- Same validation as add form
- Update and Cancel buttons
- Fetches employee data on load
- Success/error alerts
- Redirects to list page after update

### Form Validation

- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format
- **Department**: Optional, max 50 characters
- **Salary**: Optional, valid decimal number, non-negative

## Error Handling

- Network errors are caught and displayed
- API errors show descriptive messages
- Form validation errors show inline
- Delete requires confirmation
- Loading states prevent multiple submissions

## Responsive Design

The application is responsive and works well on:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (< 768px)

## CORS Configuration

CORS is enabled on the backend for development. No additional headers needed.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Workflow

1. Edit components in `src/components/`
2. Add new pages in `src/pages/`
3. Add new API calls in `src/services/employeeService.js`
4. Update routes in `src/App.jsx`
5. Changes auto-reload in browser

## Styling

The project uses plain CSS for simplicity. All styles are in:
- `src/index.css` - Global styles
- `src/App.css` - App layout styles
- `src/components/*.css` - Component-specific styles

## Debugging

Enable browser DevTools (F12) to:
- Inspect network requests
- View console errors
- Debug components
- Check React component tree

## Troubleshooting

### Port 3000 already in use
Change port in `vite.config.js`:
```javascript
server: {
  port: 3001
}
```

### Backend connection errors
- Verify backend is running on https://localhost:7074
- Check browser console for CORS errors
- Verify connection string in backend

### Form not submitting
- Check browser console for validation errors
- Verify all required fields are filled
- Check network tab for API response

## Performance Tips

- Vite provides instant HMR (Hot Module Replacement)
- Production build is optimized and minified
- Images and assets can go in `public/`

## Deployment

Build for production:
```bash
npm run build
```

This creates a `dist/` folder with optimized files ready for deployment.

### Deploy to Vercel, Netlify, etc.

The built files in `dist/` can be deployed to any static hosting service.

## Future Enhancements

- Add authentication/login
- Add employee search/filter
- Add sorting by columns
- Add pagination
- Add employee profile page
- Add export to CSV
- Add bulk operations
- Add dark mode

## Notes

- Backend API must be running for the app to work
- CORS must be enabled on backend
- SSL certificate must be trusted for HTTPS
- No external UI framework, just plain CSS

## Support

For issues or questions, check:
1. Backend is running on correct port
2. Network tab in DevTools for API errors
3. Console for JavaScript errors
4. README and DEVELOPMENT files

---

**Status**: ✅ Complete and Ready to Use  
**Last Updated**: May 20, 2026
