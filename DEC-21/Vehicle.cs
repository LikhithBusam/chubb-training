using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Vehicle
    {

        public string RegistrationNumber;
        public string Brand;
        public string Model;
        public int Speed;


        public void Accelerate(int value)
        {
            Speed = Speed + value;

            Console.WriteLine("Vehicle accelerated by " + value);
        }
        public void Brake(int value)
        {
            Speed = Math.Max(0, Speed - value);

            Console.WriteLine("Vehicle slowed down by " + value);
        }

        public void DisplayDetails()
        {
            Console.WriteLine("Registration Number : " + RegistrationNumber);
            Console.WriteLine("Brand               : " + Brand);
            Console.WriteLine("Model               : " + Model);
            Console.WriteLine("Current Speed       : " + Speed + " km/h");

            Console.WriteLine("-------------------------------");
        }
    }
}
