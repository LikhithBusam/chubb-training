
using System;

namespace ConsoleApp2.Inheritance
{
    public class Manager : global::Employee
    {
        // Manager-specific property
        public int TeamSize { get; set; }

        // Manager-specific method
        public void ManageTeam()
        {
            Console.WriteLine($"{Name} is managing a team of {TeamSize} members.");
        }
    }
}
