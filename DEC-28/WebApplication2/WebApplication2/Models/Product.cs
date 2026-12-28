namespace WebApplication2.Models
{
    public class Product
    {
        public int Id { get; set; }

        public string Name { get; set; } = "";

        public decimal Price { get; set; }

        // Navigation property
        public ICollection<Order> Orders { get; set; }
            = new List<Order>();
    }
}