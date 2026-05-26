# Employee Management Web API

A simple ASP.NET Core Web API for managing employees with clean, beginner-friendly structure. Built with .NET 8, Entity Framework Core, and SQL Server.

## Project Structure

```
EmployeeManagementAPI/
├── Controllers/
│   └── EmployeesController.cs       # API endpoints
├── Data/
│   └── AppDbContext.cs              # Entity Framework DbContext
├── DTOs/
│   ├── CreateEmployeeDto.cs         # DTO for creating employees
│   ├── UpdateEmployeeDto.cs         # DTO for updating employees
│   └── EmployeeDto.cs               # DTO for returning employees
├── Models/
│   └── Employee.cs                  # Employee entity model
├── Migrations/                      # EF Core migrations
├── appsettings.json                 # Configuration
└── Program.cs                       # Application startup configuration
```

## Features

- ✅ CRUD operations for Employee management
- ✅ Entity Framework Core with Code First approach
- ✅ SQL Server integration
- ✅ CORS enabled for React frontend
- ✅ Swagger documentation for API testing
- ✅ Data validation with DTOs
- ✅ Async/await operations
- ✅ Proper HTTP status codes (200, 201, 404, 400)
- ✅ Seed data included

## Prerequisites

- .NET 8 SDK installed
- SQL Server installed and running (or SQL Server Express)
- Visual Studio / VS Code (optional)

## API Endpoints

### Base URL
```
https://localhost:7001/api/employees
```

### Endpoints

1. **Get All Employees**
   ```
   GET /api/employees
   Response: 200 OK
   ```

2. **Get Employee by ID**
   ```
   GET /api/employees/{id}
   Response: 200 OK or 404 Not Found
   ```

3. **Create New Employee**
   ```
   POST /api/employees
   Content-Type: application/json
   
   {
     "name": "John Doe",
     "email": "john@company.com",
     "department": "Engineering",
     "salary": 75000
   }
   Response: 201 Created
   ```

4. **Update Employee**
   ```
   PUT /api/employees/{id}
   Content-Type: application/json
   
   {
     "name": "Jane Doe",
     "email": "jane@company.com",
     "department": "Marketing",
     "salary": 70000
   }
   Response: 200 OK or 404 Not Found
   ```

5. **Delete Employee**
   ```
   DELETE /api/employees/{id}
   Response: 200 OK or 404 Not Found
   ```

## Setup & Installation

### Step 1: Install Dependencies
All NuGet packages are already included in the project file. They will be restored automatically.

### Step 2: Configure Database Connection
Edit `appsettings.json` and update the connection string if needed:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=.;Database=EmployeeManagementDB;Trusted_Connection=true;Encrypt=false;"
  }
}
```

**Connection String Details:**
- `Server=.` - Uses local SQL Server (default instance)
- `Database=EmployeeManagementDB` - Database name
- `Trusted_Connection=true` - Uses Windows authentication
- `Encrypt=false` - Disable encryption (for development)

### Step 3: Apply Migrations
Run the migration to create the database and tables:

```bash
dotnet ef database update
```

This will:
- Create the `EmployeeManagementDB` database
- Create the `Employees` table
- Seed 5 sample employees

### Step 4: Run the Application
```bash
dotnet run
```

The API will be available at:
- **API**: https://localhost:7001
- **Swagger UI**: https://localhost:7001 (automatically redirected)

### Step 5: Test the API
Use the Swagger UI at https://localhost:7001 to test all endpoints interactively.

## Employee Entity

```csharp
public class Employee
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public required string Email { get; set; }
    public string? Department { get; set; }
    public decimal Salary { get; set; }
}
```

## Validation Rules

- **Name**: Required, 2-100 characters
- **Email**: Required, valid email format
- **Department**: Optional, max 50 characters
- **Salary**: Optional, decimal value (0 - 9,999,999.99)

## Common Commands

### Create a new migration (after changing models)
```bash
dotnet ef migrations add MigrationName
```

### Remove the last migration
```bash
dotnet ef migrations remove
```

### Update database to specific migration
```bash
dotnet ef database update MigrationName
```

### View all migrations
```bash
dotnet ef migrations list
```

## CORS Configuration

CORS is enabled for all origins, methods, and headers:

```csharp
options.AddPolicy("AllowReactApp", policy =>
{
    policy
        .AllowAnyOrigin()
        .AllowAnyMethod()
        .AllowAnyHeader();
});
```

**For production**, restrict to specific origins:
```csharp
policy
    .WithOrigins("https://yourdomain.com")
    .AllowAnyMethod()
    .AllowAnyHeader();
```

## Sample Data

The database includes 5 pre-seeded employees:
1. John Doe - Engineering - $75,000
2. Jane Smith - Marketing - $65,000
3. Michael Johnson - Sales - $70,000
4. Emily Brown - Engineering - $80,000
5. David Wilson - HR - $60,000

## Technologies Used

- **Framework**: ASP.NET Core 8.0
- **ORM**: Entity Framework Core 8.0
- **Database**: SQL Server
- **API Documentation**: Swagger/OpenAPI
- **Language**: C# 12

## Project Files Included

- `EmployeeManagementAPI.csproj` - Project configuration
- `Program.cs` - Application startup and configuration
- `appsettings.json` - Configuration settings
- `appsettings.Development.json` - Development settings
- `EmployeeManagementAPI.http` - HTTP test file

## Troubleshooting

### Issue: "Cannot open database 'EmployeeManagementDB'"
**Solution**: Make sure SQL Server is running and the connection string is correct.

### Issue: "EF Core tools not found"
**Solution**: Run `dotnet tool install --global dotnet-ef` to install EF Core CLI tools.

### Issue: Migration errors
**Solution**: 
- Delete the Migrations folder (except for the one with your changes)
- Drop the database manually or use `dotnet ef database drop`
- Re-create migrations with `dotnet ef migrations add InitialCreate`

### Issue: Port 7001 already in use
**Solution**: The application uses HTTPS on port 7001. You can change it in `Properties/launchSettings.json`

## For React Frontend Integration

The API is configured with CORS enabled. To connect from a React frontend:

```javascript
const response = await fetch('https://localhost:7001/api/employees');
const data = await response.json();
```

Or with Axios:

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7001/api',
});

api.get('/employees').then(response => {
  console.log(response.data);
});
```

## Notes for Development

- The API uses async/await for all database operations
- Proper error handling with appropriate HTTP status codes
- DTOs are used for request/response serialization
- ModelState validation is applied to all POST/PUT operations
- Swagger is auto-configured for development environment

## Next Steps

To extend this API:
1. Add authentication (JWT)
2. Add authorization (roles, claims)
3. Add logging and error handling middleware
4. Add unit tests
5. Add more entities and relationships
6. Implement repository pattern for larger projects
