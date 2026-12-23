
using System;

namespace ConsoleApp2
{
    // Abstract Parent Class
    internal abstract class Shape
    {
        // Abstract Methods
        public abstract double CalculateArea();

        public abstract double CalculatePerimeter();
    }

    // Derived Class: Rectangle
    internal class Rectangle : Shape
    {
        public double Length { get; set; }
        public double Width { get; set; }

        // Constructor
        public Rectangle(double length, double width)
        {
            Length = length;
            Width = width;
        }

        // Calculate Area
        public override double CalculateArea()
        {
            return Length * Width;
        }

        // Calculate Perimeter
        public override double CalculatePerimeter()
        {
            return 2 * (Length + Width);
        }
    }

    // Derived Class: Circle
    internal class Circle : Shape
    {
        public double Radius { get; set; }

        // Constructor
        public Circle(double radius)
        {
            Radius = radius;
        }

        // Calculate Area
        public override double CalculateArea()
        {
            return Math.PI * Radius * Radius;
        }

        // Calculate Perimeter
        public override double CalculatePerimeter()
        {
            return 2 * Math.PI * Radius;
        }
    }

    // Derived Class: Square
    internal class Square : Shape
    {
        public double Side { get; set; }

        // Constructor
        public Square(double side)
        {
            Side = side;
        }

        // Calculate Area
        public override double CalculateArea()
        {
            return Side * Side;
        }

        // Calculate Perimeter
        public override double CalculatePerimeter()
        {
            return 4 * Side;
        }
    }
}
