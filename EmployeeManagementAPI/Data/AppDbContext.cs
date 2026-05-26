using EmployeeManagementAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace EmployeeManagementAPI.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Employee> Employees { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Configure Employee entity
        modelBuilder.Entity<Employee>(entity =>
        {
            entity.HasKey(e => e.Id);
            
            entity.Property(e => e.Name)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(e => e.Email)
                .IsRequired()
                .HasMaxLength(100);

            entity.Property(e => e.Department)
                .HasMaxLength(50);

            entity.Property(e => e.Salary)
                .HasPrecision(10, 2);
        });

        // Seed initial data
        modelBuilder.Entity<Employee>().HasData(
            new Employee
            {
                Id = 1,
                Name = "John Doe",
                Email = "john.doe@company.com",
                Department = "Engineering",
                Salary = 75000m
            },
            new Employee
            {
                Id = 2,
                Name = "Jane Smith",
                Email = "jane.smith@company.com",
                Department = "Marketing",
                Salary = 65000m
            },
            new Employee
            {
                Id = 3,
                Name = "Michael Johnson",
                Email = "michael.johnson@company.com",
                Department = "Sales",
                Salary = 70000m
            },
            new Employee
            {
                Id = 4,
                Name = "Emily Brown",
                Email = "emily.brown@company.com",
                Department = "Engineering",
                Salary = 80000m
            },
            new Employee
            {
                Id = 5,
                Name = "David Wilson",
                Email = "david.wilson@company.com",
                Department = "HR",
                Salary = 60000m
            }
        );
    }
}
