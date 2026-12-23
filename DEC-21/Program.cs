using ConsoleApp1;

public class program
{
    public static void Main()
    {
        //Employee emp = new Employee();

        //emp.ID = 0;
        //emp.Name = "likhith";
        //emp.Department = "CSE";
        //emp.Salary = 10000;

        //emp.DisplayDetails();

        //Calci operation = new Calci();

        //operation.addNumbers(2, 3);
        //operation.divNumbers(2, 0);


        //Student student1 = new Student();

        //student1.StudentId = 101;
        //student1.Name = "Likhith";
        //student1.Marks1 = 85;
        //student1.Marks2 = 90;
        //student1.Marks3 = 95;



        //Student student2 = new Student();

        //student2.StudentId = 102;
        //student2.Name = "Rahul";
        //student2.Marks1 = 75;
        //student2.Marks2 = 80;
        //student2.Marks3 = 85;


        //Console.WriteLine("STUDENT 1 DETAILS");
        //student1.DisplayDetails();

        //Console.WriteLine("STUDENT 2 DETAILS");
        //student2.DisplayDetails();



        //Rectangle rect1 = new Rectangle();

        //rect1.Length = 10;
        //rect1.Width = 5;
        //Rectangle rect2 = new Rectangle();

        //rect2.Length = 8;
        //rect2.Width = 4;

        //Console.WriteLine("RECTANGLE 1 DETAILS");

        //Console.WriteLine("Length    : " + rect1.Length);
        //Console.WriteLine("Width     : " + rect1.Width);
        //Console.WriteLine("Area      : " + rect1.CalculateArea());
        //Console.WriteLine("Perimeter : " + rect1.CalculatePerimeter());

        //Console.WriteLine("--------------------------");

        //Console.WriteLine("RECTANGLE 2 DETAILS");

        //Console.WriteLine("Length    : " + rect2.Length);
        //Console.WriteLine("Width     : " + rect2.Width);
        //Console.WriteLine("Area      : " + rect2.CalculateArea());
        //Console.WriteLine("Perimeter : " + rect2.CalculatePerimeter());


        //Vehicle vehicle1 = new Vehicle();

        //vehicle1.RegistrationNumber = "AP39AB1234";
        //vehicle1.Brand = "Toyota";
        //vehicle1.Model = "Fortuner";
        //vehicle1.Speed = 40;

        //Vehicle vehicle2 = new Vehicle();

        //vehicle2.RegistrationNumber = "AP16CD5678";
        //vehicle2.Brand = "Honda";
        //vehicle2.Model = "City";
        //vehicle2.Speed = 60;

        //Console.WriteLine("VEHICLE 1 DETAILS");

        //vehicle1.Accelerate(30);

        //vehicle1.Brake(20);

        //vehicle1.DisplayDetails();

        //Console.WriteLine("VEHICLE 2 DETAILS");

        //vehicle2.Accelerate(50);

        //vehicle2.Brake(150);

        //vehicle2.DisplayDetails();




        //Book book1 = new Book();

        //book1.BookId = 101;
        //book1.Title = "Wings of Fire";
        //book1.Author = "APJ Abdul Kalam";
        //book1.IsAvailable = true;

        //Book book2 = new Book();

        //book2.BookId = 102;
        //book2.Title = "The Alchemist";
        //book2.Author = "Paulo Coelho";
        //book2.IsAvailable = true;

        //Book book3 = new Book();

        //book3.BookId = 103;
        //book3.Title = "Atomic Habits";
        //book3.Author = "James Clear";
        //book3.IsAvailable = false;

        //Console.WriteLine("INITIAL BOOK DETAILS");

        //book1.DisplayDetails();
        //book2.DisplayDetails();
        //book3.DisplayDetails();

        //Console.WriteLine("\nBORROWING BOOKS");

        //book1.BorrowBook();
        //book3.BorrowBook();

        //Console.WriteLine("\nRETURNING BOOKS");

        //book1.ReturnBook();
        //book3.ReturnBook();

        //Console.WriteLine("\nFINAL BOOK DETAILS");

        //book1.DisplayDetails();
        //book2.DisplayDetails();
        //book3.DisplayDetails();


        HotelRoom room1 = new HotelRoom();

        room1.RoomNumber = 101;
        room1.RoomType = "Deluxe";
        room1.PricePerNight = 2500;
        room1.IsOccupied = false;

        HotelRoom room2 = new HotelRoom();

        room2.RoomNumber = 102;
        room2.RoomType = "Luxury";
        room2.PricePerNight = 4000;
        room2.IsOccupied = false;

        Console.WriteLine("ROOM 1 DETAILS");

        room1.DisplayDetails();

        room1.CheckIn();

        double bill1 = room1.CalculateBill(3);

        Console.WriteLine("Total Bill for 3 nights: Rs." + bill1);


        room1.CheckOut();

        Console.WriteLine();

 
        Console.WriteLine("ROOM 2 DETAILS");

        room2.DisplayDetails();

        room2.CheckIn();


        double bill2 = room2.CalculateBill(2);

        Console.WriteLine("Total Bill for 2 nights: Rs." + bill2);

        room2.CheckOut();

        Console.WriteLine();

        Console.WriteLine("FINAL ROOM STATUS");

        room1.DisplayDetails();
        room2.DisplayDetails();


    }
}














