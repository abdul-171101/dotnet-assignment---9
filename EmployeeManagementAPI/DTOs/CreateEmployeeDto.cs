using System.ComponentModel.DataAnnotations;

namespace EmployeeManagementAPI.DTOs;

public class CreateEmployeeDto
{
    [Required(ErrorMessage = "Name is required")]
    [StringLength(100, MinimumLength = 2, ErrorMessage = "Name must be between 2 and 100 characters")]
    public required string Name { get; set; }

    [Required(ErrorMessage = "Email is required")]
    [EmailAddress(ErrorMessage = "Invalid email format")]
    public required string Email { get; set; }

    [StringLength(50, ErrorMessage = "Department must not exceed 50 characters")]
    public string? Department { get; set; }

    [Range(0, 9999999.99, ErrorMessage = "Salary must be a valid decimal value")]
    public decimal Salary { get; set; }
}
