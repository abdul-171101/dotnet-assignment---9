# Quick Start Guide - React Frontend

## Prerequisites
- Node.js v14+ installed
- npm or yarn available
- Backend API running on https://localhost:7074

## Quick Start (3 Steps)

### Step 1: Install dependencies
```bash
cd EmployeeManagementUI
npm install
```

### Step 2: Start development server
```bash
npm run dev
```

### Step 3: Open in browser
The app automatically opens at `http://localhost:3000`

## That's It!

You now have the React frontend running locally with:
- ✅ Employee list display
- ✅ Add employee form
- ✅ Edit employee form
- ✅ Delete confirmation
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states

## Available Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## API Configuration

If your backend is on a different URL, edit:
- File: `src/services/employeeService.js`
- Line: `const API_BASE_URL = 'https://localhost:7074/api/employees';`

## Troubleshooting

**Port 3000 in use?**
- Edit `vite.config.js` and change port to 3001

**Backend connection error?**
- Verify backend is running
- Check browser console for errors
- Verify CORS is enabled on backend

**Form validation issues?**
- Check browser console
- Verify all required fields
- Check network tab for API response

## File Structure

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main routing and layout |
| `src/components/EmployeeList.jsx` | Table display |
| `src/components/EmployeeForm.jsx` | Form for add/edit |
| `src/pages/EmployeeListPage.jsx` | List page logic |
| `src/pages/AddEmployeePage.jsx` | Add page logic |
| `src/pages/EditEmployeePage.jsx` | Edit page logic |
| `src/services/employeeService.js` | API calls |

## Next Steps

1. Start frontend: `npm run dev`
2. Start backend: `dotnet run` (from EmployeeManagementAPI folder)
3. Open http://localhost:3000
4. Test CRUD operations

---

**Ready to go!** 🚀
