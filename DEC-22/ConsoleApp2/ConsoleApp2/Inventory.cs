
using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Inventory
    {
        private int availableQuantity;

        public int ItemId { get; set; }
        public string ItemName { get; set; }
        public int AvailableQuantity
        {
            get { return availableQuantity; }
        }
        public Inventory(int itemId, string itemName, int quantity)
        {
            if (quantity < 0)
            {
                throw new ArgumentException("Quantity cannot be negative.");
            }

            ItemId = itemId;
            ItemName = itemName;
            availableQuantity = quantity;
        }


        public void AddStock(int quantity)
        {
            if (quantity <= 0)
            {
                throw new ArgumentException("Quantity must be greater than zero.");
            }

            availableQuantity += quantity;

            Console.WriteLine(quantity + " items added successfully.");
        }

        public void RemoveStock(int quantity)
        {
            if (quantity <= 0)
            {
                throw new ArgumentException("Quantity must be greater than zero.");
            }

            if (quantity > availableQuantity)
            {
                throw new InvalidOperationException("Insufficient stock available.");
            }

            availableQuantity -= quantity;

            Console.WriteLine(quantity + " items removed successfully.");
        }

        public void DisplayStock()
        {
            Console.WriteLine("Item ID: " + ItemId);
            Console.WriteLine("Item Name: " + ItemName);
            Console.WriteLine("Available Quantity: " + AvailableQuantity);
            Console.WriteLine("--------------------------------");
        }
    }
}
