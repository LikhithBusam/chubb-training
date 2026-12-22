using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2.SRP
{
    // Responsible only for employee database operations
    // SRP: Handles employee data storage only.
    class EmployeeRepository
    {
        public void Save()
        {
            Console.WriteLine("Saving employee to database");
        }

        // Future responsibilities:
        // Save employee details
        // Update employee details
        // Delete employee details
        // Retrieve employee details
    }
}
