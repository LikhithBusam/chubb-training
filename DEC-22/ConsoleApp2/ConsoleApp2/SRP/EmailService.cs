using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2.SRP
{

    // Responsible only for email-related operations
    // SRP: Handles email communication only.
    class EmailService
    {
        public void SendEmail()
        {
            Console.WriteLine("Sending email");
        }

        // Future responsibilities:
        // Draft email
        // Send email
        // Validate email address
    }
}
