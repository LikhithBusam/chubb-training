using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Book
    {

        public int BookId;
        public string Title;
        public string Author;
        public bool IsAvailable;
        public void BorrowBook()
        {
            if (IsAvailable)
            {
                IsAvailable = false;
                Console.WriteLine(Title + " borrowed successfully.");
            }
            else
            {
                Console.WriteLine(Title + " is not available.");
            }
        }
        public void ReturnBook()
        {
            if (!IsAvailable)
            {
                IsAvailable = true;
                Console.WriteLine(Title + " returned successfully.");
            }
            else
            {
                Console.WriteLine(Title + " is already available.");
            }
        }
        public void DisplayDetails()
        {
            Console.WriteLine("Book ID      : " + BookId);
            Console.WriteLine("Title        : " + Title);
            Console.WriteLine("Author       : " + Author);
            Console.WriteLine("Availability : " +
                (IsAvailable ? "Available" : "Not Available"));

            Console.WriteLine("--------------------------------");
        }
    }
}
