namespace WebApplication2.Models
{
    public class Order
    {
        public int Id { get; set; }

        public int Quantity { get; set; }

        public decimal TotalAmount { get; set; }

        // Foreign Key
        public int ProductId { get; set; }

        // Navigation property
        public Product Product { get; set; } = null!;
    }
}