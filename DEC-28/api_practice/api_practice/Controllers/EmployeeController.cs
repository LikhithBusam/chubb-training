
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using api_practice.Data;
using api_practice.Models.Entities;

namespace api_practice.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly ApplicationDbContext dbContext;

        public EmployeeController(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }

        // GET: api/employee
        [HttpGet]
        public async Task<IActionResult> GetAllEmployees()
        {
            var employees = await dbContext.Employees.ToListAsync();

            return Ok(employees);
        }

        // GET: api/employee/{id}
        [HttpGet("{id:guid}")]
        public async Task<IActionResult> GetEmployeeById(Guid id)
        {
            var employee = await dbContext.Employees.FindAsync(id);

            if (employee == null)
            {
                return NotFound("Employee not found");
            }

            return Ok(employee);
        }

        // POST: api/employee
        [HttpPost]
        public async Task<IActionResult> AddEmployee(Employee employee)
        {
            employee.Id = Guid.NewGuid();

            dbContext.Employees.Add(employee);
            await dbContext.SaveChangesAsync();

            return Ok(employee);
        }

        // PUT: api/employee/{id}
        [HttpPut("{id:guid}")]
        public async Task<IActionResult> UpdateEmployee(Guid id, Employee updatedEmployee)
        {
            var employee = await dbContext.Employees.FindAsync(id);

            if (employee == null)
            {
                return NotFound("Employee not found");
            }

            employee.Name = updatedEmployee.Name;
            employee.Email = updatedEmployee.Email;
            employee.Phone = updatedEmployee.Phone;
            employee.Salary = updatedEmployee.Salary;

            await dbContext.SaveChangesAsync();

            return Ok(employee);
        }

        // DELETE: api/employee/{id}
        [HttpDelete("{id:guid}")]
        public async Task<IActionResult> DeleteEmployee(Guid id)
        {
            var employee = await dbContext.Employees.FindAsync(id);

            if (employee == null)
            {
                return NotFound("Employee not found");
            }

            dbContext.Employees.Remove(employee);
            await dbContext.SaveChangesAsync();

            return Ok("Employee deleted successfully");
        }
    }
}
