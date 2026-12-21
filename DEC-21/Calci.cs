using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp1
{
    internal class Calci
    {
        public int num1 { get; set; }

        public int num2 { get; set; }


        public void addNumbers(int num, int num2)
        {
            Console.WriteLine( num + num2);
        }
        public void subNumbers(int num1,int num2)
        {
            Console.WriteLine(num1 - num2);
        }

        public void mulNumbers(int num1,int num2)
        {
            Console.WriteLine(num1 * num2);
        }
        public void divNumbers(int num1,int num2)
        {
            if (num2 <= 0)
            {
                Console.WriteLine("invalid input");
            }
            else
            {
                Console.WriteLine(num1 / num2);
            }
        }
    }
}
