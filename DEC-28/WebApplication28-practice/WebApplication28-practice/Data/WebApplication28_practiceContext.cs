using Microsoft.EntityFrameworkCore;

public class WebApplication28_practiceContext(DbContextOptions<WebApplication28_practiceContext> options) : DbContext(options)
{
    public DbSet<WebApplication28_practice.Models.Student> Student { get; set; } = default!;
}
