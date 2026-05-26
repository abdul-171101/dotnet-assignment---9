# ASP.NET Core Backend - Getting Started

Welcome to the Employee Management API! This is the backend for the Employee Management System.

## 📋 What You Need

1. **.NET 8 SDK** installed
2. **SQL Server** or SQL Server Express running
3. **Windows Authentication** configured (for local dev)

## 🚀 Quick Start

### 1. Apply Database Migration
```bash
dotnet ef database update
```

This creates the `EmployeeManagementDB` database with schema and 5 seed employees.

### 2. Start the Server
```bash
dotnet run
```

API runs on: https://localhost:7074

### 3. Access the API

- **Swagger Documentation**: https://localhost:7074
- **API Base URL**: https://localhost:7074/api/employees

## 📚 Documentation

- **[README.md](README.md)** - Full documentation
- **[SETUP_INSTRUCTIONS.md](SETUP_INSTRUCTIONS.md)** - Quick setup
- **[DEVELOPMENT.md](DEVELOPMENT.md)** - Developer guide
- **[CHECKLIST.md](CHECKLIST.md)** - Verification checklist

## 🔗 Related Projects

- **Frontend**: `../EmployeeManagementUI` - React 18 app
- **Full Stack Guide**: `../FULLSTACK_SUMMARY.md` - Integration overview

## ✨ API Endpoints

```
GET    /api/employees           - Get all employees
GET    /api/employees/{id}      - Get by ID
POST   /api/employees           - Create new
PUT    /api/employees/{id}      - Update
DELETE /api/employees/{id}      - Delete
```

## 🐛 Troubleshooting

See [DEVELOPMENT.md](DEVELOPMENT.md#troubleshooting) for common issues.

## 📞 Need Help?

1. Check the documentation files
2. Verify SQL Server is running
3. Check database connection string
4. Review Swagger documentation

---

**Ready to API!** 🚀
