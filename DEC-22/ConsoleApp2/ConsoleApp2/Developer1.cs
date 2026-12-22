using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    class Developer1 :  Employee1
    {
        public Developer1(string Name) : base(Name)
        {
            Console.WriteLine("Developer Constructor");
        }   
    }
}
