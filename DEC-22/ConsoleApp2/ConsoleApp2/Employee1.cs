
using System;

namespace ConsoleApp2
{
    internal class Employee1
    {
        public string Name { get; set; }

        public Employee1(string name)
        {
            Name = name;

            Console.WriteLine("Employee Constructor: " + Name);
        }
    }
}
