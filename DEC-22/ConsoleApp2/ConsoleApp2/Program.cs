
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
using System.Collections;
using System;
using System.Collections.Generic;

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



        //ReportService service = new ReportService();

        //service.GenerateReport(new PdfReport());

        //service.GenerateReport(new ExcelReport());

        //// New addition
        //service.GenerateReport(new CsvReport());


        //ArrayList list = new ArrayList();

        //// Boxing: Value type to reference type
        //list.Add(10);
        //list.Add(20);
        //list.Add(30);
        //list.Add("likhith");

        //// Unboxing: Reference type to value type
        //int first = (int)list[0];
        //int second = (int)list[1];
        //int third = (int)list[2];

        ////Reference type casting
        //string name = (string)list[3];

        //Console.WriteLine(
        //    $"First: {first}, Second: {second}, Third: {third}, Name: {name}");




        //    List<int> numbers = new List<int>()
        //{
        //    10, 20, 30, 40, 50
        //};

        //    // Add
        //    numbers.Add(60);

        //    // Add multiple values
        //    numbers.AddRange(new int[] { 70, 80 });

        //    // Insert at index 2
        //    numbers.Insert(2, 25);

        //    // Access an element
        //    Console.WriteLine(numbers[0]);

        //    // Update an element
        //    numbers[0] = 100;

        //    // Remove by value
        //    numbers.Remove(30);

        //    // Remove by index
        //    numbers.RemoveAt(1);

        //    // Check if a value exists
        //    Console.WriteLine(numbers.Contains(40));

        //    // Find index
        //    Console.WriteLine(numbers.IndexOf(40));

        //    // Count
        //    Console.WriteLine(numbers.Count);

        //    // Capacity
        //    Console.WriteLine(numbers.Capacity);

        //    // Sort
        //    numbers.Sort();

        //    // Reverse
        //    numbers.Reverse();

        //    // Display all values
        //    foreach (int number in numbers)
        //    {
        //        Console.WriteLine(number);
        //    }

        //    for (int i = 2; i < numbers.Count; i++)
        //    {

        //    }

        //    // Clear the list
        //    numbers.Clear();



        //Dictionary<int, string> employees = new Dictionary<int, string>();

        //// 1. Add elements
        //employees.Add(101, "Rahul");
        //employees.Add(102, "Priya");
        //employees.Add(103, "Arjun");
        //employees.Add(104, "Sneha");

        //// 2. Access by key
        //Console.WriteLine(employees[102]);

        //// 3. Update a value
        //employees[102] = "Anjali";

        //// 4. Remove an element
        //employees.Remove(103);

        //// 5. Check if a key exists
        //Console.WriteLine(employees.ContainsKey(101));

        //// 6. Check if a value exists
        //Console.WriteLine(employees.ContainsValue("Rahul"));

        //// 7. Add without throwing a duplicate key exception
        //bool added = employees.TryAdd(101, "Kiran");
        //Console.WriteLine("Added: " + added);

        //// 8. Safely retrieve a value
        //if (employees.TryGetValue(999, out string? name))
        //{
        //    Console.WriteLine(name);
        //}
        //else
        //{
        //    Console.WriteLine("Employee not found");
        //}

        //// 9. Display all keys
        //foreach (int key in employees.Keys)
        //{
        //    Console.WriteLine(key);
        //}

        //// 10. Display all values
        //foreach (string value in employees.Values)
        //{
        //    Console.WriteLine(value);
        //}

        //// 11. Display all key-value pairs
        //foreach (var emp in employees)
        //{
        //    Console.WriteLine($"{emp.Key} - {emp.Value}");
        //}

        //// 12. Count elements
        //Console.WriteLine(employees.Count);

        //// 13. Clear all elements
        //employees.Clear();

        //Console.WriteLine(employees.Count);



        //List<string> list=new List<string>() { "Rahul", "Priya", "Arjun", "Sneha", "Kiran" };

        //list.AddRange(new string[] { "likhith", "kavss"});
        //list.Insert(2, "vinay");
        //list.Remove("Arjun");
        //int index=list.IndexOf("Priya");
        //list[index]="Anjali";

        //if (list.Contains("Sneha"))
        //{
        //    Console.WriteLine("\nSneha exists in the list.");
        //}
        //else
        //{
        //    Console.WriteLine("\nSneha does not exist in the list.");
        //}

        //list.Sort();

        //foreach(string name in list)
        //{

        //    Console.WriteLine(name);
        //}
        //Console.WriteLine("Total Students: " + list.Count);


        Dictionary<string, int> dict = new Dictionary<string, int>(){
            { "Laptop", 55000 },
            { "Mouse", 800 },
            { "Keyboard", 1500 },
            { "Monitor", 12000 },
            { "Headphones", 2500 }
        };


        //dict.Add("Laptop", 55000);
        //dict.Add("Mouse", 800);
        //dict.Add("Keyboard", 1500);
        //dict.Add("Monitor", 12000);
        //dict.Add("Headphones", 2500);

        dict.Add("webcame", 3000);

        dict["Laptop"] = 52000;

        dict.Remove("Mouse");

        Console.WriteLine("\nMonitor Price: " + dict["Monitor"]);

        if (dict.ContainsKey("Printer"))
        {
            Console.WriteLine("Printer exists.");
        }
        else
        {
            Console.WriteLine("Printer does not exist.");
        }


        bool added = dict.TryAdd("Keyboard", 2000);
        if (added)
        {
            Console.WriteLine("Keyboard added successfully.");
        }
        else
        {
            Console.WriteLine("Keyboard already exists. Cannot add duplicate key.");
        }



        if (dict.TryGetValue("Printer", out int price))
        {
            Console.WriteLine("Printer Price: " + price);
        }
        else
        {
            Console.WriteLine("Printer price not found.");
        }

        foreach (var product in dict)
        {
            Console.WriteLine(
                $"Product: {product.Key}, Price: {product.Value}");
        }
        Console.WriteLine("\nTotal Products: " + dict.Count);



        Dictionary<string, List<string>> departments =
                new Dictionary<string, List<string>>();

        departments.Add("IT", new List<string>
            {
                "Rahul", "Priya", "Arjun"
            });

        departments.Add("HR", new List<string>
            {
                "Sneha", "Kiran"
            });

        departments.Add("Finance", new List<string>
            {
                "Amit", "Neha"
            });

        departments["IT"].Add("Vikram");
        departments["HR"].Remove("Kiran");
        departments.Add("Marketing", new List<string>
            {
                "Ravi", "Pooja"
            });
        Console.WriteLine("IT");

        foreach (string employee in departments["IT"])
        {
            Console.WriteLine(employee);
        }

        Console.WriteLine("\nDepartment Employee Count:");
        foreach (KeyValuePair<string, List<string>> department in departments)
        {
            Console.WriteLine(
                department.Key + ": " + department.Value.Count);
        }

        foreach (KeyValuePair<string, List<string>> department in departments)
        {
            Console.WriteLine("\n" + department.Key);

            foreach (string employee in department.Value)
            {
                Console.WriteLine(employee);
            }
        }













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
