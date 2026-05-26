# Quick Start Guide - Employee Management API

## Prerequisites
- .NET 8 SDK installed
- SQL Server or SQL Server Express running

## Step 1: Apply Database Migrations
```bash
cd EmployeeManagementAPI
dotnet ef database update
```

## Step 2: Run the Application
```bash
dotnet run
```

## Step 3: Access the API
- **Swagger UI**: https://localhost:7001
- **API Endpoint**: https://localhost:7001/api/employees

## Test Endpoints Using Swagger

1. **Get all employees**: Click "Try it out" on the GET /api/employees endpoint
2. **Create employee**: Use POST endpoint with sample data
3. **Update employee**: Use PUT endpoint with ID and new data
4. **Delete employee**: Use DELETE endpoint with ID

## Verify Database Setup
After running `dotnet ef database update`, verify:
- Database `EmployeeManagementDB` is created in SQL Server
- Table `Employees` exists with 5 seed records
- Columns: Id (PK), Name, Email, Department, Salary

## Connection String
If SQL Server is on a different server, update `appsettings.json`:
```json
"DefaultConnection": "Server=YOUR_SERVER;Database=EmployeeManagementDB;Trusted_Connection=true;Encrypt=false;"
```

## Troubleshooting
- **Port 7001 in use**: Edit `Properties/launchSettings.json` to change port
- **SQL Server not found**: Verify SQL Server is running (Services)
- **EF Core tools missing**: Run `dotnet tool install --global dotnet-ef`
