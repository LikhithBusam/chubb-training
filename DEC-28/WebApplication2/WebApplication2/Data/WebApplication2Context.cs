using Microsoft.EntityFrameworkCore;
using WebApplication2.Models;
public class WebApplication2Context(DbContextOptions<WebApplication2Context> options) : DbContext(options)
{
    public DbSet<WebApplication2.Models.Student> Student { get; set; } = default!;

    public DbSet<Course> Courses { get; set; }
    public DbSet<Product> Products { get; set; }

    public DbSet<Order> Orders { get; set; }
}
