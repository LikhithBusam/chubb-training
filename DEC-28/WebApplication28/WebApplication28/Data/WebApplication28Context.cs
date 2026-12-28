using Microsoft.EntityFrameworkCore;

public class WebApplication28Context(DbContextOptions<WebApplication28Context> options) : DbContext(options)
{
    public DbSet<WebApplication28.Models.Employee> Employee { get; set; } = default!;
}
