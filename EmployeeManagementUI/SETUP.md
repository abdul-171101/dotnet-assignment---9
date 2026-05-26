# React Frontend - Setup & Installation Guide

## System Requirements

- **Node.js**: v14.0.0 or higher
- **npm**: v6.0.0 or higher (comes with Node.js)
- **Backend**: ASP.NET Core API running on https://localhost:7074

## Installation Steps

### Step 1: Navigate to Project Directory
```bash
cd EmployeeManagementUI
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages:
- react@18.2.0
- react-dom@18.2.0
- react-router-dom@6.20.0
- vite@5.0.0
- @vitejs/plugin-react@4.2.0

Installation takes 2-5 minutes depending on your internet speed.

### Step 3: Verify Installation
```bash
npm list
```

Should show all packages installed correctly.

### Step 4: Start Development Server
```bash
npm run dev
```

Output should show:
```
➜  Local:   http://localhost:3000/
➜  press h to show help
```

### Step 5: Open Browser
The app should automatically open at `http://localhost:3000`

If not, manually navigate to: `http://localhost:3000`

## Verifying Setup

1. **Check if backend is accessible**:
   - Open DevTools (F12)
   - Go to Network tab
   - Fetch employees
   - Should see GET request to https://localhost:7074/api/employees

2. **Check if app loads**:
   - You should see "Employee Management System" header
   - Employee table should be visible
   - Add New Employee button should be present

3. **Test a feature**:
   - Click "Add New Employee"
   - Fill form and submit
   - Should show success/error message
   - Should redirect to list page

## Troubleshooting

### npm: command not found
- Install Node.js from https://nodejs.org/
- Restart terminal and try again

### ERR! 404 during npm install
- Check internet connection
- Try: `npm cache clean --force`
- Then: `npm install`

### Port 3000 already in use
**Option 1**: Close the process using port 3000
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

**Option 2**: Change port in `vite.config.js`
```javascript
server: {
  port: 3001  // Change from 3000 to 3001
}
```

### Cannot connect to backend
- Verify backend is running: `dotnet run` in EmployeeManagementAPI folder
- Check if backend port is 7074
- Verify CORS is enabled
- Check browser console for errors

### Form not working
- Press F12 to open DevTools
- Go to Console tab
- Check for JavaScript errors
- Go to Network tab
- Check API responses

### Blank page
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check browser console for errors
- Verify npm install completed successfully

## File Structure After Installation

```
EmployeeManagementUI/
├── node_modules/          # Installed packages (auto-created)
├── src/
│   ├── components/
│   │   ├── EmployeeList.jsx
│   │   └── EmployeeForm.jsx
│   ├── pages/
│   │   ├── EmployeeListPage.jsx
│   │   ├── AddEmployeePage.jsx
│   │   └── EditEmployeePage.jsx
│   ├── services/
│   │   └── employeeService.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Development Workflow

### Starting Development Server
```bash
npm run dev
```
- Opens http://localhost:3000
- Watches for file changes
- Auto-refreshes browser on save
- Shows errors in browser and console

### Building for Production
```bash
npm run build
```
- Creates optimized `dist/` folder
- Minifies all code
- Optimizes assets
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
- Runs production build locally
- Port: http://localhost:4173

## Dependencies Explained

| Package | Purpose |
|---------|---------|
| react | UI framework |
| react-dom | React rendering |
| react-router-dom | Client-side routing |
| vite | Build tool & dev server |
| @vitejs/plugin-react | Vite React support |

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Start dev server: `npm run dev`
3. ✅ Open http://localhost:3000
4. ✅ Start backend API: `dotnet run`
5. ✅ Test CRUD operations

## Common npm Commands

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview build |
| `npm update` | Update packages |
| `npm uninstall <package>` | Remove package |
| `npm list` | Show installed packages |

## Getting Help

1. Check README.md for detailed information
2. Check QUICKSTART.md for quick reference
3. Check browser console (F12) for errors
4. Verify backend is running
5. Check network requests in DevTools

## Performance Notes

- Initial install: 2-5 minutes
- Dev server startup: 2-5 seconds
- Hot reload on save: < 1 second
- Production build: 10-20 seconds

## Security Notes

- HTTPS is used for backend communication
- No sensitive data stored in code
- API calls are secure
- Frontend is purely client-side

---

**Installation complete!** You're ready to develop. 🎉
