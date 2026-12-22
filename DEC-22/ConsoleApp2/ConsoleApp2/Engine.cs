 class Engine
    {
    
    public void Start()
    {
        Console.WriteLine("Engine Started");
    }
    public void Stop()
    {
        Console.WriteLine("Engine Stoped");
    }

   }

class Car
{
    private Engine engine = new Engine();

    public void StartCar()
    {
        engine.Start();
        Console.WriteLine("Car started");
    }
    public void StopCar()
    {
        engine.Stop();
        Console.WriteLine("Car stoped");
    }
}


