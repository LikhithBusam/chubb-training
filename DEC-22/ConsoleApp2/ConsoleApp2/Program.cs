
//using System;

//namespace ConsoleApp2
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            Employee4 emp1 = new Employee4(101, "Likhith");

//            Employee4 emp2 = new Employee4(101, "Likhith");

//            Console.WriteLine(emp1 == emp2);
//        }
//    }
//}




using ConsoleApp2;
using ConsoleApp2.Inheritance;

class program
{
    public static void Main(String[] args)
    {
        //Employee emp1 = new Employee(1, "likhith", "cse", 10000);
        //emp1.DisplayDetails();
        //Console.WriteLine("_______________");
        //Console.WriteLine("second employee");
        //Employee emp2 = new Employee(2, "kavya", "AI/ML", 20000);
        //emp2.DisplayDetails();


        //Employee emp1 =new Employee();
        //emp1.Salary = 5000;

        //Console.WriteLine(emp1.Salary);

        //Console.WriteLine("_______________");
        //Employee emp2 = new Employee();
        //emp2.Salary = -20000;

        //Console.WriteLine(emp2.Salary);



        //Encapsulation library = new Encapsulation();

        //Console.WriteLine(library.AvailableBooks);

        //library.AddBooks(10);

        //Console.WriteLine(library.AvailableBooks);

        //library.BorrowBooks(20);

        //Console.WriteLine(library.AvailableBooks);

        //library.BorrowBooks(100);

        //Console.WriteLine(library.AvailableBooks);


        //Employee1 emp = new Employee1("LIKHITH");
        //Developer1 dev = new Developer1("kavss");



        //Polymorphism calc = new Polymorphism();

        //Console.WriteLine(calc.Add(10, 20));

        //Console.WriteLine(calc.Add(10, 20, 30));

        //Console.WriteLine(calc.Add(10.5, 20.5));


        //Employee2 emp = new Employee2();
        //emp.Work();

        //Console.WriteLine("----------------");

        //Employee2 dev = new Developer();
        //dev.Work();

        //Console.WriteLine("----------------");

        //Employee2 mgr = new Manager();
        //mgr.Work();

        //Console.WriteLine("----------------");

        //Employee2 tester = new Tester();
        //tester.Work();


        //Report report1 = new PdfReport();

        //report1.Title = "Employee Report";

        //report1.DisplayTitle();
        //report1.Generate();

        //Console.WriteLine("----------------------");

        //// Excel Report
        //Report report2 = new ExcelReport();

        //report2.Title = "Attendance Report";

        //report2.DisplayTitle();
        //report2.Generate();

        //Console.WriteLine("----------------------");

        //// CSV Report
        //Report report3 = new CsvReport();

        //report3.Title = "Inventory Report";

        //report3.DisplayTitle();
        //report3.Generate();

        //INotification email = new EmailNotification();
        //email.Send("Welcome to C#");

        //INotification sms = new SmsNotification();
        //sms.Send("Your OTP is 123456");

        //INotification whatsapp = new WhatsAppNotification();
        //whatsapp.Send("Hello!");

        //Patient p1 = new Patient();

        //p1.PatientId = 101;
        //p1.Name = "Likhith";
        //p1.Age = 21;
        //p1.NumberOfDays = 5;
        //p1.ChargePerDay = 2000;

        //Patient p2 = new Patient(
        //    102, "Rahul", 25, 3, 1500
        //);

        //Patient p3 = new Patient(
        //    103, "Priya", 30, 7, 2500
        //);

        //Console.WriteLine("HOSPITAL PATIENT MANAGEMENT");
        //Console.WriteLine("================================");

        //p1.DisplayDetails();
        //p2.DisplayDetails();
        //p3.DisplayDetails();

        //Inventory item = new Inventory(101, "Laptop", 50);
        //item.DisplayStock();

        //item.AddStock(20);


        //item.RemoveStock(10);


        //item.DisplayStock();


        //try
        //{
        //    item.RemoveStock(100);
        //}
        //catch (InvalidOperationException ex)
        //{
        //    Console.WriteLine("Error: " + ex.Message);
        //}
        //try
        //{
        //    item.AddStock(0);
        //}
        //catch (ArgumentException ex)
        //{
        //    Console.WriteLine("Error: " + ex.Message);
        //}

        //item.DisplayStock();



        //Vehicle[] vehicles =
        //{
        //        new Car("AP01AB1234", "Toyota", "Innova", 4),

        //        new Bike("AP02CD5678", "Honda", "Shine", 125),

        //        new Bus("AP03EF9012", "Volvo", "9400", 50)
        //    };

        //foreach (Vehicle vehicle in vehicles)
        //{
        //    Console.WriteLine("Vehicle Number: " + vehicle.VehicleNumber);
        //    Console.WriteLine("Brand: " + vehicle.Brand);
        //    Console.WriteLine("Model: " + vehicle.Model);

        //    vehicle.Start();

        //    Console.WriteLine("----------------------------");
        //}

        //Shape[] shapes =
        //    {
        //        new Rectangle(10, 5),
        //        new Circle(7),
        //        new Square(4)
        //    };

        //// Display area and perimeter
        //foreach (Shape shape in shapes)
        //{
        //    Console.WriteLine("Shape: " + shape.GetType().Name);

        //    Console.WriteLine(
        //        "Area: " + shape.CalculateArea().ToString("F2")
        //    );

        //    Console.WriteLine(
        //        "Perimeter: " + shape.CalculatePerimeter().ToString("F2")
        //    );

        //    Console.WriteLine("----------------------------");
        //}




    //    FileManager manager = new FileManager();

    //    // Create storage objects
    //    IFileStorage local = new LocalFileStorage();
    //    IFileStorage azure = new AzureFileStorage();
    //    IFileStorage aws = new AwsFileStorage();

    //    // Upload one file to Local Storage
    //    Console.WriteLine("LOCAL STORAGE");
    //    manager.Upload(local, "resume.pdf");

    //    Console.WriteLine();

    //    // Upload multiple files to Azure Storage
    //    Console.WriteLine("AZURE STORAGE");

    //    string[] azureFiles =
    //    {
    //            "photo.jpg",
    //            "document.pdf",
    //            "report.docx"
    //        };

    //    manager.Upload(azure, azureFiles);

    //    Console.WriteLine();

    //    // Upload one file to AWS Storage
    //    Console.WriteLine("AWS STORAGE");
    //    manager.Upload(aws, "backup.zip");

    //    Console.WriteLine();

    //    // Delete a file
    //    aws.Delete("backup.zip");
    //}





    //Employee4 emp1 = new Employee4{Id = 101, Name = "likhith"};
    //Employee4 emp2 = new Employee4 { 
    //    Id = 101,
    //    Name = "likhith"
    //    };
    //Console.WriteLine(emp1 == emp2); // refrence check false output

    //Car car = new Car();
    //    car.StartCar();
    //    car.StopCar();





    }


}


//using System;
//using ConsoleApp2.Inheritance;

//public class Program
//{
//    public static void Main(string[] args)
//    {
//        // Developer Object
//        Developer dev = new Developer();

//        dev.Id = 101;
//        dev.Name = "Likhith";
//        dev.Salary = 50000;
//        dev.ProgrammingLanguage = "C#";

//        Console.WriteLine("DEVELOPER DETAILS");

//        dev.DisplayDetails();
//        dev.Writecode();

//        Console.WriteLine("--------------------------");

//        // Manager Object
//        Manager mgr = new Manager();

//        mgr.Id = 102;
//        mgr.Name = "Priyan";
//        mgr.Salary = 90000;
//        mgr.TeamSize = 10;

//        Console.WriteLine("MANAGER DETAILS");

//        mgr.DisplayDetails();
//        mgr.ManageTeam();
//    }
//}
