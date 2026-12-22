
using System;

namespace ConsoleApp2
{
    // Parent Class
    internal class Vehicle
    {
        // Common Properties
        public string VehicleNumber { get; set; }
        public string Brand { get; set; }
        public string Model { get; set; }

        // Parent Constructor
        public Vehicle(string vehicleNumber, string brand, string model)
        {
            VehicleNumber = vehicleNumber;
            Brand = brand;
            Model = model;
        }

        // Virtual Method
        public virtual void Start()
        {
            Console.WriteLine("Vehicle engine started");
        }
    }

    // Derived Class: Car
    internal class Car : Vehicle
    {
        public int NumberOfDoors { get; set; }

        public Car(string vehicleNumber, string brand, string model,
                   int numberOfDoors)
            : base(vehicleNumber, brand, model)
        {
            NumberOfDoors = numberOfDoors;
        }

        public override void Start()
        {
            Console.WriteLine("Car engine started");
        }
    }

    internal class Bike : Vehicle
    {
        public int EngineCapacity { get; set; }

        public Bike(string vehicleNumber, string brand, string model,
                    int engineCapacity)
            : base(vehicleNumber, brand, model)
        {
            EngineCapacity = engineCapacity;
        }

        public override void Start()
        {
            Console.WriteLine("Bike engine started");
        }
    }


    internal class Bus : Vehicle
    {
        public int SeatingCapacity { get; set; }

        public Bus(string vehicleNumber, string brand, string model,
                   int seatingCapacity)
            : base(vehicleNumber, brand, model)
        {
            SeatingCapacity = seatingCapacity;
        }

        public override void Start()
        {
            Console.WriteLine("Bus engine started");
        }
    }
}
