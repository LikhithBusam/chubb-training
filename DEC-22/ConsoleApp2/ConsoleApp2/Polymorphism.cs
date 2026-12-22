using System;
using System.Collections.Generic;
using System.Text;

namespace ConsoleApp2
{
    internal class Polymorphism
    {
        public int Add(int a, int b)
        {
            return a + b;
        }

        public int Add(int a, int b, int c)
        {
            return a + b + c;
        }
        public double Add(double a, double b)
        {
            return a + b;
        }

        public double mul(int a,int b)
        {
            return a * b;
        }

        public int mul(int a,int b,int c)
        {
            return a * b * c;
        }

        public double Division(double a, double b)
        {
            if (b == 0)
            {
                Console.WriteLine("Division by zero is not allowed");
                return 0;
            }
            else
            {
                return a / b;
            }
        }
    }
    }

