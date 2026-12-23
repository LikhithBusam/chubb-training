using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2.Inheritance
{
     class Developer : global::Employee
    {
        public string ProgrammingLanguage { get; set; } = " ";

        public void Writecode()
        {
            Console.WriteLine($"{Name} is writing {ProgrammingLanguage} code");
        }
    }
}
