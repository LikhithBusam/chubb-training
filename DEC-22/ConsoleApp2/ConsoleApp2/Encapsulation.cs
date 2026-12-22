using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Encapsulation
    {
        private int availableBooks = 50;

        public int AvailableBooks
        {
            get
            {
                return availableBooks;
            }
        }

        public void AddBooks(int quntity)
        {
            if (quntity > 0)
            {
                availableBooks += quntity;
            }
            else
            {
                Console.WriteLine("Invaild quantity");
            }
        }

        public void BorrowBooks(int count)
        {
            if (count > 0 && count <= availableBooks)
            {
                availableBooks -= count;
                Console.WriteLine(count + " books borrowed successfully.");
            }
            else
            {
                Console.WriteLine("Not enough books available!");
            }
        }
    }
}
