using Microsoft.EntityFrameworkCore;

public class WebApplication3Context(DbContextOptions<WebApplication3Context> options) : DbContext(options)
{
    public DbSet<WebApplication3.Models.Employee> Employee { get; set; } = default!;
}
