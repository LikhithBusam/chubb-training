using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2.SRP
{

    // Responsible only for salary-related operations
    // SRP: Handles salary calculation only.
    class SalaryService
    {
        public void CalculateSalary()
        {
            Console.WriteLine("Calculating salary");
        }

        // Future responsibilities:
        // Calculate bonus
        // Calculate deductions
        // Calculate net salary
    }
}

