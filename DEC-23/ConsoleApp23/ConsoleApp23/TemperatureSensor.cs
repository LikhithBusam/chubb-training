
using System;

namespace ConsoleApp23
{
    public class TemperatureSensor
    {
        public double Temperature { get; set; }

        // Declare event
        public event Action TemperatureExceeded;

        // Update temperature
        public void UpdateTemperature(double temperature)
        {
            Temperature = temperature;

            Console.WriteLine("\nCurrent Temperature: " + Temperature);

            if (Temperature > 40)
            {
                TemperatureExceeded?.Invoke();
            }
        }
    }
}
