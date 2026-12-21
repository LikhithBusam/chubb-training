using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class HotelRoom
    {
        public int RoomNumber;
        public string RoomType;
        public double PricePerNight;
        public bool IsOccupied;
        public void CheckIn()
        {
            if (!IsOccupied)
            {
                IsOccupied = true;
                Console.WriteLine("Room " + RoomNumber + " checked in successfully.");
            }
            else
            {
                Console.WriteLine("Room " + RoomNumber + " is already occupied.");
            }
        }

        public void CheckOut()
        {
            if (IsOccupied)
            {
                IsOccupied = false;
                Console.WriteLine("Room " + RoomNumber + " checked out successfully.");
            }
            else
            {
                Console.WriteLine("Room " + RoomNumber + " is already available.");
            }
        }
        public double CalculateBill(int nights)
        {
            return PricePerNight * nights;
        }

        public void DisplayDetails()
        {
            Console.WriteLine("Room Number : " + RoomNumber);
            Console.WriteLine("Room Type   : " + RoomType);
            Console.WriteLine("Price/Night : " + PricePerNight);
            Console.WriteLine("Status      : " +
                (IsOccupied ? "Occupied" : "Available"));

            Console.WriteLine("--------------------------------");
        }
    }
}
