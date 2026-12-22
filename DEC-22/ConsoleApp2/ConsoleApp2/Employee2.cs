
using System;

class Employee2
{
    public virtual void Work()
    {
        Console.WriteLine("Employee is working");
    }
}

class Developer : Employee2
{
    public override void Work()
    {
        Console.WriteLine("Developer is writing code");
    }
}

class Manager : Employee2
{
    public override void Work()
    {
        Console.WriteLine("Manager is managing the team");
    }
}

class Tester : Employee2
{
    public override void Work()
    {
        Console.WriteLine("Tester is testing the application");
    }
}
