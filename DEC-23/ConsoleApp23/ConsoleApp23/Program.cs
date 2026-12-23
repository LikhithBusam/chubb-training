//using System;
//using System.Collections;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Hashtable employees = new Hashtable();

//        // 1. Add elements
//        employees.Add(101, "Rahul");
//        employees.Add(102, "Priya");
//        employees.Add(103, "Arjun");

//        // 2. Add different data types
//        employees.Add("Department", "IT");
//        employees.Add("Active", true);

//        // 3. Access a value with casting
//        string name = (string)employees[101]!;
//        Console.WriteLine(name);

//        // 4. Update a value
//        employees[102] = "Anjali";

//        // 5. Remove an element
//        employees.Remove(103);

//        // 6. Check if a key exists
//        Console.WriteLine(employees.ContainsKey(101));

//        // 7. Check if a value exists
//        Console.WriteLine(employees.ContainsValue("Rahul"));

//        // 8. Safely add an element
//        if (!employees.ContainsKey(104))
//        {
//            employees.Add(104, "Sneha");
//        }

//        // 9. Display all keys
//        foreach (var key in employees.Keys)
//        {
//            Console.WriteLine(key);
//        }

//        // 10. Display all values
//        foreach (var value in employees.Values)
//        {
//            Console.WriteLine(value);
//        }

//        // 11. Display key-value pairs
//        foreach (DictionaryEntry emp in employees)
//        {
//            Console.WriteLine($"{emp.Key} - {emp.Value}");
//        }

//        // 12. Count elements
//        Console.WriteLine(employees.Count);

//        // 13. Clear all elements
//        employees.Clear();
//    }
//}




//using System;
//using System.Collections.Generic;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        HashSet<int> numbers = new HashSet<int>()
//        {
//            10, 20, 30, 40
//        };

//        // Add
//        numbers.Add(50);

//        // Add duplicate - returns False
//        Console.WriteLine(numbers.Add(20));

//        // Remove
//        numbers.Remove(30);

//        // Search
//        Console.WriteLine(numbers.Contains(40));

//        // Count
//        Console.WriteLine(numbers.Count);

//        // Display
//        foreach (int n in numbers)
//        {
//            Console.WriteLine(n);
//        }

//        // Union
//        HashSet<int> other = new HashSet<int>()
//        {
//            40, 50, 60, 70
//        };

//        numbers.UnionWith(other);

//        Console.WriteLine(string.Join(", ", numbers));
//    }
//}



//using System;
//using System.Collections.Generic;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Stack<int> numbers = new Stack<int>();

//        numbers.Push(10);
//        numbers.Push(20);
//        numbers.Push(30);
//        numbers.Push(40);

//        Console.WriteLine("Stack: " + string.Join(", ", numbers));

//        Console.WriteLine("Peek: " + numbers.Peek()); // 40 -- read the element

//        Console.WriteLine("After Peek: " + string.Join(", ", numbers));

//        Console.WriteLine("Popped: " + numbers.Pop()); // 40 -- read the element and remove

//        Console.WriteLine("After Pop: " + string.Join(", ", numbers));

//        Console.WriteLine("Contains 20: " + numbers.Contains(20));

//        Console.WriteLine("Count: " + numbers.Count);

//        numbers.Push(50);

//        Console.WriteLine("After Push: " + string.Join(", ", numbers));

//        numbers.Clear();

//        Console.WriteLine("After Clear - Count: " + numbers.Count);
//    }


//    // google --- amazon --- flipkart --- stackoverflow -- history object of browser
//}   



//using System;
//using System.Collections.Generic;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        Queue<int> numbers = new Queue<int>();

//        // Add elements
//        numbers.Enqueue(10);
//        numbers.Enqueue(20);
//        numbers.Enqueue(30);
//        numbers.Enqueue(40);

//        Console.WriteLine("Queue: " + string.Join(", ", numbers));

//        // Read first element
//        Console.WriteLine("Peek: " + numbers.Peek());

//        // Remove first element
//        Console.WriteLine("Removed: " + numbers.Dequeue());

//        Console.WriteLine("Queue: " + string.Join(", ", numbers));

//        // Search
//        Console.WriteLine("Contains 20: " + numbers.Contains(20));

//        // Count
//        Console.WriteLine("Count: " + numbers.Count);

//        // Add another element
//        numbers.Enqueue(50);

//        Console.WriteLine("Queue: " + string.Join(", ", numbers));

//        // Clear
//        numbers.Clear();

//        Console.WriteLine("Count: " + numbers.Count);
//    }
//}


using System;
//class Program
//{
//    public static void Main(string[] args)
//    {
//        SortedDictionary<int, string> employees =
//            new SortedDictionary<int, string>();

//        // 1. Add elements in random order
//        employees.Add(104, "Sneha");
//        employees.Add(102, "Priya");
//        employees.Add(105, "Kiran");
//        employees.Add(101, "Rahul");
//        employees.Add(103, "Arjun");

//        // 2. Display all elements
//        foreach (var emp in employees)
//        {
//            Console.WriteLine($"{emp.Key} - {emp.Value}");
//        }

//        // 3. Access by key
//        Console.WriteLine("Employee: " + employees[102]);

//        // 4. Update a value
//        employees[102] = "Anjali";

//        // 5. Remove an element
//        employees.Remove(103);

//        // 6. Search by key
//        Console.WriteLine("Key exists: " + employees.ContainsKey(101));

//        // 7. Search by value
//        Console.WriteLine("Value exists: " + employees.ContainsValue("Rahul"));

//        // 8. Safely retrieve an element
//        if (employees.TryGetValue(104, out string? name))
//        {
//            Console.WriteLine("Found: " + name);
//        }

//        // 9. Count elements
//        Console.WriteLine("Count: " + employees.Count);

//        // 10. Display updated collection
//        Console.WriteLine("Updated collection:");

//        foreach (var emp in employees)
//        {
//            Console.WriteLine($"{emp.Key} - {emp.Value}");
//        }

//        // 11. Clear collection
//        employees.Clear();
//    }
//}



// assessment



//using System;
//using System.Collections.Generic;
//using System.Linq;

//namespace ConsoleApp23
//{
//    class Program
//    {
//        static void Main(string[] args)
//        {
//            // Initial product list
//            List<Product> products = new List<Product>()
//            {
//                new Product { Id = 101, Name = "Laptop", Price = 55000, Quantity = 10 },
//                new Product { Id = 102, Name = "Mouse", Price = 800, Quantity = 25 },
//                new Product { Id = 103, Name = "Keyboard", Price = 1500, Quantity = 15 },
//                new Product { Id = 104, Name = "Monitor", Price = 12000, Quantity = 3 },
//                new Product { Id = 105, Name = "Webcam", Price = 3000, Quantity = 2 }
//            };

//            int choice;

//            do
//            {
//                Console.WriteLine("\n===== PRODUCT INVENTORY MANAGEMENT =====");
//                Console.WriteLine("1. Add Product");
//                Console.WriteLine("2. Search Product");
//                Console.WriteLine("3. Update Product Quantity");
//                Console.WriteLine("4. Remove Product");
//                Console.WriteLine("5. Display Low Stock Products");
//                Console.WriteLine("6. Calculate Total Inventory Value");
//                Console.WriteLine("7. Find Most Expensive Product");
//                Console.WriteLine("8. Display All Products");
//                Console.WriteLine("0. Exit");

//                Console.Write("\nEnter your choice: ");
//                choice = Convert.ToInt32(Console.ReadLine());

//                switch (choice)
//                {
//                    // TASK 1: ADD PRODUCT
//                    case 1:
//                        Console.Write("Enter Product ID: ");
//                        int id = Convert.ToInt32(Console.ReadLine());

//                        bool exists = products.Any(p => p.Id == id);

//                        if (exists)
//                        {
//                            Console.WriteLine("Product ID already exists!");
//                        }
//                        else
//                        {
//                            Console.Write("Enter Product Name: ");
//                            string name = Console.ReadLine()!;

//                            Console.Write("Enter Price: ");
//                            decimal price = Convert.ToDecimal(Console.ReadLine());

//                            Console.Write("Enter Quantity: ");
//                            int quantity = Convert.ToInt32(Console.ReadLine());

//                            Product newProduct = new Product()
//                            {
//                                Id = id,
//                                Name = name,
//                                Price = price,
//                                Quantity = quantity
//                            };

//                            products.Add(newProduct);

//                            Console.WriteLine("Product added successfully!");
//                        }
//                        break;

//                    // TASK 2: SEARCH PRODUCT
//                    case 2:
//                        Console.Write("Enter Product ID to search: ");
//                        int searchId = Convert.ToInt32(Console.ReadLine());

//                        Product? foundProduct = products.Find(p => p.Id == searchId);

//                        if (foundProduct != null)
//                        {
//                            Console.WriteLine("\nProduct Found!");
//                            Console.WriteLine($"ID: {foundProduct.Id}");
//                            Console.WriteLine($"Name: {foundProduct.Name}");
//                            Console.WriteLine($"Price: {foundProduct.Price}");
//                            Console.WriteLine($"Quantity: {foundProduct.Quantity}");
//                        }
//                        else
//                        {
//                            Console.WriteLine("Product not found!");
//                        }
//                        break;

//                    // TASK 3: UPDATE QUANTITY
//                    case 3:
//                        Console.Write("Enter Product ID: ");
//                        int updateId = Convert.ToInt32(Console.ReadLine());

//                        Product? updateProduct = products.Find(p => p.Id == updateId);

//                        if (updateProduct != null)
//                        {
//                            Console.Write("Enter new quantity: ");
//                            int newQuantity = Convert.ToInt32(Console.ReadLine());

//                            if (newQuantity >= 0)
//                            {
//                                updateProduct.Quantity = newQuantity;
//                                Console.WriteLine("Quantity updated successfully!");
//                            }
//                            else
//                            {
//                                Console.WriteLine("Quantity cannot be negative!");
//                            }
//                        }
//                        else
//                        {
//                            Console.WriteLine("Product not found!");
//                        }
//                        break;

//                    // TASK 4: REMOVE PRODUCT
//                    case 4:
//                        Console.Write("Enter Product ID to remove: ");
//                        int removeId = Convert.ToInt32(Console.ReadLine());

//                        Product? removeProduct = products.Find(p => p.Id == removeId);

//                        if (removeProduct != null)
//                        {
//                            products.Remove(removeProduct);
//                            Console.WriteLine("Product removed successfully!");
//                        }
//                        else
//                        {
//                            Console.WriteLine("Product not found!");
//                        }
//                        break;

//                    // TASK 5: LOW STOCK PRODUCTS
//                    case 5:
//                        Console.WriteLine("\nLow Stock Products:");

//                        List<Product> lowStockProducts =
//                            products.Where(p => p.Quantity < 5).ToList();

//                        if (lowStockProducts.Count > 0)
//                        {
//                            foreach (Product p in lowStockProducts)
//                            {
//                                Console.WriteLine(
//                                    $"ID: {p.Id}, Name: {p.Name}, Quantity: {p.Quantity}");
//                            }
//                        }
//                        else
//                        {
//                            Console.WriteLine("No low stock products!");
//                        }
//                        break;

//                    // TASK 6: TOTAL INVENTORY VALUE
//                    case 6:
//                        decimal totalValue = 0;

//                        foreach (Product p in products)
//                        {
//                            totalValue += p.Price * p.Quantity;
//                        }

//                        Console.WriteLine(
//                            $"Total Inventory Value: {totalValue:C}");
//                        break;

//                    // TASK 7: MOST EXPENSIVE PRODUCT
//                    case 7:
//                        if (products.Count > 0)
//                        {
//                            Product expensiveProduct =
//                                products.MaxBy(p => p.Price)!;

//                            Console.WriteLine("\nMost Expensive Product:");
//                            Console.WriteLine($"ID: {expensiveProduct.Id}");
//                            Console.WriteLine($"Name: {expensiveProduct.Name}");
//                            Console.WriteLine($"Price: {expensiveProduct.Price}");
//                        }
//                        else
//                        {
//                            Console.WriteLine("No products available!");
//                        }
//                        break;

//                    // DISPLAY ALL PRODUCTS
//                    case 8:
//                        Console.WriteLine("\nAll Products:");

//                        foreach (Product p in products)
//                        {
//                            Console.WriteLine(
//                                $"ID: {p.Id}, Name: {p.Name}, Price: {p.Price}, Quantity: {p.Quantity}");
//                        }
//                        break;

//                    case 0:
//                        Console.WriteLine("Exiting application...");
//                        break;

//                    default:
//                        Console.WriteLine("Invalid choice!");
//                        break;
//                }

//            } while (choice != 0);
//        }
//    }
//}






//using System;
//using System.Collections.Generic;
//using System.Linq;

//namespace ConsoleApp23
//{
//    class Program
//    {
//        static void Main(string[] args)
//        {
//            Console.WriteLine("Welcome to the Employee Department Management System!");
//            Dictionary<string, List<Employee>> departments =
//                new Dictionary<string, List<Employee>>()
//                {
//                    {
//                        "IT",
//                        new List<Employee>()
//                        {
//                            new Employee { Id = 101, Name = "Rahul", Designation = "Developer" },
//                            new Employee { Id = 102, Name = "Priya", Designation = "Tester" },
//                            new Employee { Id = 103, Name = "Arjun", Designation = "Designer" }
//                        }
//                    },

//                    {
//                        "HR",
//                        new List<Employee>()
//                        {
//                            new Employee { Id = 104, Name = "Sneha", Designation = "HR Manager" },
//                            new Employee { Id = 105, Name = "Kiran", Designation = "HR Executive" }
//                        }
//                    },

//                    {
//                        "Operations",
//                        new List<Employee>()
//                        {
//                            new Employee { Id = 106, Name = "Amit", Designation = "Operations Manager" },
//                            new Employee { Id = 107, Name = "Neha", Designation = "Coordinator" }
//                        }
//                    }
//                };

//            int choice;

//            do
//            {
//                Console.WriteLine("\n===== EMPLOYEE DEPARTMENT MANAGEMENT =====");
//                Console.WriteLine("1. Add New Department");
//                Console.WriteLine("2. Add Employee to Department");
//                Console.WriteLine("3. Search Employee by ID");
//                Console.WriteLine("4. Transfer Employee from IT to HR");
//                Console.WriteLine("5. Display Employee Count of Each Department");
//                Console.WriteLine("6. Department with Highest Employee Count");
//                Console.WriteLine("7. Total Number of Employees");
//                Console.WriteLine("8. Display All Departments");
//                Console.WriteLine("0. Exit");

//                Console.Write("\nEnter your choice: ");
//                choice = Convert.ToInt32(Console.ReadLine());

//                switch (choice)
//                {
//                    // TASK 1: ADD NEW DEPARTMENT
//                    case 1:
//                        Console.Write("Enter Department Name: ");
//                        string deptName = Console.ReadLine()!;

//                        if (departments.ContainsKey(deptName))
//                        {
//                            Console.WriteLine("Department already exists!");
//                        }
//                        else
//                        {
//                            departments.Add(deptName, new List<Employee>());

//                            Console.WriteLine("Department added successfully!");
//                        }
//                        break;

//                    // TASK 2: ADD EMPLOYEE TO EXISTING DEPARTMENT
//                    case 2:
//                        Console.Write("Enter Department Name: ");
//                        string departmentName = Console.ReadLine()!;

//                        if (departments.ContainsKey(departmentName))
//                        {
//                            Console.Write("Enter Employee ID: ");
//                            int id = Convert.ToInt32(Console.ReadLine());

//                            bool exists = departments.Values
//                                .SelectMany(empList => empList)
//                                .Any(e => e.Id == id);

//                            if (exists)
//                            {
//                                Console.WriteLine("Employee ID already exists!");
//                            }
//                            else
//                            {
//                                Console.Write("Enter Employee Name: ");
//                                string name = Console.ReadLine()!;

//                                Console.Write("Enter Designation: ");
//                                string designation = Console.ReadLine()!;

//                                Employee newEmployee = new Employee()
//                                {
//                                    Id = id,
//                                    Name = name,
//                                    Designation = designation
//                                };

//                                departments[departmentName].Add(newEmployee);

//                                Console.WriteLine("Employee added successfully!");
//                            }
//                        }
//                        else
//                        {
//                            Console.WriteLine("Department not found!");
//                        }
//                        break;

//                    // TASK 3: SEARCH EMPLOYEE BY ID
//                    case 3:
//                        Console.Write("Enter Employee ID: ");
//                        int searchId = Convert.ToInt32(Console.ReadLine());

//                        Employee? foundEmployee = departments.Values
//                            .SelectMany(empList => empList)
//                            .FirstOrDefault(e => e.Id == searchId);

//                        if (foundEmployee != null)
//                        {
//                            Console.WriteLine("\nEmployee Found!");
//                            Console.WriteLine($"ID: {foundEmployee.Id}");
//                            Console.WriteLine($"Name: {foundEmployee.Name}");
//                            Console.WriteLine($"Designation: {foundEmployee.Designation}");

//                            string foundDepartment = departments
//                                .First(d => d.Value.Contains(foundEmployee)).Key;

//                            Console.WriteLine($"Department: {foundDepartment}");
//                        }
//                        else
//                        {
//                            Console.WriteLine("Employee not found!");
//                        }
//                        break;

//                    // TASK 4: TRANSFER EMPLOYEE FROM IT TO HR
//                    case 4:
//                        if (departments.ContainsKey("IT") &&
//                            departments.ContainsKey("HR"))
//                        {
//                            Console.Write("Enter Employee ID to transfer: ");
//                            int transferId = Convert.ToInt32(Console.ReadLine());

//                            Employee? transferEmployee = departments["IT"]
//                                .Find(e => e.Id == transferId);

//                            if (transferEmployee != null)
//                            {
//                                departments["IT"].Remove(transferEmployee);

//                                departments["HR"].Add(transferEmployee);

//                                Console.WriteLine("Employee transferred from IT to HR successfully!");
//                            }
//                            else
//                            {
//                                Console.WriteLine("Employee not found in IT department!");
//                            }
//                        }
//                        else
//                        {
//                            Console.WriteLine("IT or HR department does not exist!");
//                        }
//                        break;

//                    // TASK 5: DISPLAY EMPLOYEE COUNT OF EACH DEPARTMENT
//                    case 5:
//                        Console.WriteLine("\nEmployee Count:");

//                        foreach (var department in departments)
//                        {
//                            Console.WriteLine(
//                                $"{department.Key}: {department.Value.Count} employees");
//                        }
//                        break;

//                    // TASK 6: DEPARTMENT WITH HIGHEST EMPLOYEE COUNT
//                    case 6:
//                        if (departments.Count > 0)
//                        {
//                            var highestDepartment = departments
//                                .MaxBy(d => d.Value.Count);

//                            Console.WriteLine("\nDepartment with Highest Employees:");
//                            Console.WriteLine($"Department: {highestDepartment.Key}");
//                            Console.WriteLine($"Employee Count: {highestDepartment.Value.Count}");
//                        }
//                        else
//                        {
//                            Console.WriteLine("No departments available!");
//                        }
//                        break;

//                    // TASK 7: TOTAL NUMBER OF EMPLOYEES
//                    case 7:
//                        int totalEmployees = departments.Values
//                            .Sum(empList => empList.Count);

//                        Console.WriteLine(
//                            $"Total Employees: {totalEmployees}");
//                        break;

//                    // DISPLAY ALL DEPARTMENTS
//                    case 8:
//                        foreach (var department in departments)
//                        {
//                            Console.WriteLine($"\nDepartment: {department.Key}");

//                            foreach (Employee emp in department.Value)
//                            {
//                                Console.WriteLine(
//                                    $"ID: {emp.Id}, Name: {emp.Name}, Designation: {emp.Designation}");
//                            }
//                        }
//                        break;

//                    case 0:
//                        Console.WriteLine("Exiting application...");
//                        break;

//                    default:
//                        Console.WriteLine("Invalid choice!");
//                        break;
//                }

//            } while (choice != 0);
//        }
//    }
//}




//using System;
//using System.Collections.Generic;
//using System.Linq;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            Queue<Ticket> pendingTickets = new Queue<Ticket>();
//            Stack<Ticket> resolvedTickets = new Stack<Ticket>();

//            // Initialize the queue with sample tickets
//            pendingTickets.Enqueue(new Ticket(101, "Password reset", "Pending"));
//            pendingTickets.Enqueue(new Ticket(102, "Network issue", "Pending"));
//            pendingTickets.Enqueue(new Ticket(103, "Software installation", "Pending"));
//            pendingTickets.Enqueue(new Ticket(104, "Printer issue", "Pending"));
//            pendingTickets.Enqueue(new Ticket(105, "Email configuration", "Pending"));

//            int choice;

//            do
//            {
//                Console.WriteLine("\n===== TECHNICAL SUPPORT SYSTEM =====");
//                Console.WriteLine("1. Add New Ticket");
//                Console.WriteLine("2. Process Ticket");
//                Console.WriteLine("3. Display Pending Tickets");
//                Console.WriteLine("4. Display Most Recently Resolved Ticket");
//                Console.WriteLine("5. Reopen Most Recently Resolved Ticket");
//                Console.WriteLine("6. Display Pending and Resolved Counts");
//                Console.WriteLine("7. Display All Resolved Tickets");
//                Console.WriteLine("0. Exit");

//                Console.Write("\nEnter your choice: ");
//                bool validChoice = int.TryParse(Console.ReadLine(), out choice);

//                if (!validChoice)
//                {
//                    Console.WriteLine("Please enter a valid number.");
//                    choice = -1;
//                    continue;
//                }

//                switch (choice)
//                {
//                    // 1. Add new tickets
//                    case 1:
//                        Console.Write("Enter Ticket ID: ");
//                        if (!int.TryParse(Console.ReadLine(), out int id))
//                        {
//                            Console.WriteLine("Invalid ticket ID.");
//                            break;
//                        }

//                        bool exists = pendingTickets.Any(t => t.TicketId == id) ||
//                                      resolvedTickets.Any(t => t.TicketId == id);

//                        if (exists)
//                        {
//                            Console.WriteLine("Ticket ID already exists.");
//                            break;
//                        }

//                        Console.Write("Enter Description: ");
//                        string description = Console.ReadLine() ?? "";

//                        Ticket newTicket = new Ticket(id, description, "Pending");
//                        pendingTickets.Enqueue(newTicket);

//                        Console.WriteLine("Ticket added successfully.");
//                        break;

//                    // 2. Process tickets in FIFO order
//                    case 2:
//                        if (pendingTickets.Count == 0)
//                        {
//                            Console.WriteLine("No pending tickets to process.");
//                            break;
//                        }

//                        Ticket processedTicket = pendingTickets.Dequeue();
//                        processedTicket.Status = "Resolved";

//                        resolvedTickets.Push(processedTicket);

//                        Console.WriteLine("Ticket processed successfully.");
//                        Console.WriteLine($"ID: {processedTicket.TicketId}");
//                        Console.WriteLine($"Description: {processedTicket.Description}");
//                        Console.WriteLine($"Status: {processedTicket.Status}");
//                        break;

//                    // 3. Display all pending tickets
//                    case 3:
//                        if (pendingTickets.Count == 0)
//                        {
//                            Console.WriteLine("No pending tickets.");
//                            break;
//                        }

//                        Console.WriteLine("\n--- Pending Tickets ---");

//                        foreach (Ticket ticket in pendingTickets)
//                        {
//                            Console.WriteLine(
//                                $"ID: {ticket.TicketId}, " +
//                                $"Description: {ticket.Description}, " +
//                                $"Status: {ticket.Status}");
//                        }
//                        break;

//                    // 4. Display most recently resolved ticket without removing it
//                    case 4:
//                        if (resolvedTickets.Count == 0)
//                        {
//                            Console.WriteLine("No resolved tickets.");
//                            break;
//                        }

//                        Ticket recentTicket = resolvedTickets.Peek();

//                        Console.WriteLine("\n--- Most Recently Resolved Ticket ---");
//                        Console.WriteLine($"ID: {recentTicket.TicketId}");
//                        Console.WriteLine($"Description: {recentTicket.Description}");
//                        Console.WriteLine($"Status: {recentTicket.Status}");
//                        break;

//                    // 5. Reopen the most recently resolved ticket
//                    case 5:
//                        if (resolvedTickets.Count == 0)
//                        {
//                            Console.WriteLine("No resolved tickets to reopen.");
//                            break;
//                        }

//                        Ticket reopenedTicket = resolvedTickets.Pop();
//                        reopenedTicket.Status = "Pending";

//                        pendingTickets.Enqueue(reopenedTicket);

//                        Console.WriteLine("Ticket reopened successfully.");
//                        Console.WriteLine($"ID: {reopenedTicket.TicketId}");
//                        Console.WriteLine($"Description: {reopenedTicket.Description}");
//                        Console.WriteLine($"Status: {reopenedTicket.Status}");
//                        break;

//                    // 6. Display pending and resolved counts
//                    case 6:
//                        Console.WriteLine($"Pending Tickets: {pendingTickets.Count}");
//                        Console.WriteLine($"Resolved Tickets: {resolvedTickets.Count}");
//                        break;

//                    // 7. Display all resolved tickets
//                    case 7:
//                        if (resolvedTickets.Count == 0)
//                        {
//                            Console.WriteLine("No resolved tickets.");
//                            break;
//                        }

//                        Console.WriteLine("\n--- Resolved Tickets ---");

//                        foreach (Ticket ticket in resolvedTickets)
//                        {
//                            Console.WriteLine(
//                                $"ID: {ticket.TicketId}, " +
//                                $"Description: {ticket.Description}, " +
//                                $"Status: {ticket.Status}");
//                        }
//                        break;

//                    case 0:
//                        Console.WriteLine("Exiting Technical Support System...");
//                        break;

//                    default:
//                        Console.WriteLine("Invalid choice. Try again.");
//                        break;
//                }

//            } while (choice != 0);
//        }
//    }
//}




//using System;
//using System.Collections.Generic;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            Queue<Ticket> pendingTickets = new Queue<Ticket>();
//            Stack<Ticket> resolvedTickets = new Stack<Ticket>();

//            // Initialize tickets
//            pendingTickets.Enqueue(new Ticket
//            {
//                TicketId = 101,
//                Description = "Password reset",
//                Status = "Pending"
//            });

//            pendingTickets.Enqueue(new Ticket
//            {
//                TicketId = 102,
//                Description = "Network issue",
//                Status = "Pending"
//            });

//            pendingTickets.Enqueue(new Ticket
//            {
//                TicketId = 103,
//                Description = "Software installation",
//                Status = "Pending"
//            });

//            pendingTickets.Enqueue(new Ticket
//            {
//                TicketId = 104,
//                Description = "Printer issue",
//                Status = "Pending"
//            });

//            pendingTickets.Enqueue(new Ticket
//            {
//                TicketId = 105,
//                Description = "Email configuration",
//                Status = "Pending"
//            });

//            int choice;

//            do
//            {
//                Console.WriteLine("\n===== TECHNICAL SUPPORT SYSTEM =====");
//                Console.WriteLine("1. Add New Ticket");
//                Console.WriteLine("2. Process Ticket");
//                Console.WriteLine("3. Display Pending Tickets");
//                Console.WriteLine("4. Display Most Recently Resolved Ticket");
//                Console.WriteLine("5. Reopen Most Recently Resolved Ticket");
//                Console.WriteLine("6. Display Ticket Counts");
//                Console.WriteLine("0. Exit");

//                Console.Write("\nEnter your choice: ");
//                choice = Convert.ToInt32(Console.ReadLine());

//                switch (choice)
//                {
//                    // 1. Add new ticket
//                    case 1:
//                        Console.Write("Enter Ticket ID: ");
//                        int id = Convert.ToInt32(Console.ReadLine());

//                        Console.Write("Enter Description: ");
//                        string description = Console.ReadLine();

//                        Ticket newTicket = new Ticket
//                        {
//                            TicketId = id,
//                            Description = description,
//                            Status = "Pending"
//                        };

//                        pendingTickets.Enqueue(newTicket);

//                        Console.WriteLine("Ticket added successfully.");
//                        break;

//                    // 2. Process ticket
//                    case 2:
//                        if (pendingTickets.Count == 0)
//                        {
//                            Console.WriteLine("No pending tickets.");
//                        }
//                        else
//                        {
//                            Ticket processedTicket = pendingTickets.Dequeue();

//                            processedTicket.Status = "Resolved";

//                            resolvedTickets.Push(processedTicket);

//                            Console.WriteLine("Ticket resolved successfully.");
//                        }
//                        break;

//                    // 3. Display pending tickets
//                    case 3:
//                        if (pendingTickets.Count == 0)
//                        {
//                            Console.WriteLine("No pending tickets.");
//                        }
//                        else
//                        {
//                            foreach (Ticket ticket in pendingTickets)
//                            {
//                                Console.WriteLine(
//                                    $"{ticket.TicketId} - {ticket.Description} - {ticket.Status}");
//                            }
//                        }
//                        break;

//                    // 4. Display most recently resolved ticket
//                    case 4:
//                        if (resolvedTickets.Count == 0)
//                        {
//                            Console.WriteLine("No resolved tickets.");
//                        }
//                        else
//                        {
//                            Ticket recentTicket = resolvedTickets.Peek();

//                            Console.WriteLine($"ID: {recentTicket.TicketId}");
//                            Console.WriteLine($"Description: {recentTicket.Description}");
//                            Console.WriteLine($"Status: {recentTicket.Status}");
//                        }
//                        break;

//                    // 5. Reopen most recently resolved ticket
//                    case 5:
//                        if (resolvedTickets.Count == 0)
//                        {
//                            Console.WriteLine("No resolved tickets to reopen.");
//                        }
//                        else
//                        {
//                            Ticket reopenedTicket = resolvedTickets.Pop();

//                            reopenedTicket.Status = "Pending";

//                            pendingTickets.Enqueue(reopenedTicket);

//                            Console.WriteLine("Ticket reopened successfully.");
//                        }
//                        break;

//                    // 6. Display ticket counts
//                    case 6:
//                        Console.WriteLine($"Pending Tickets: {pendingTickets.Count}");
//                        Console.WriteLine($"Resolved Tickets: {resolvedTickets.Count}");
//                        break;

//                    case 0:
//                        Console.WriteLine("Exiting...");
//                        break;

//                    default:
//                        Console.WriteLine("Invalid choice.");
//                        break;
//                }

//            } while (choice != 0);
//        }
//    }
//}



//using System;
//using System.Collections.Generic;
//using System.Collections.Generic;
//using System.Xml.Linq;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            Dictionary<string, HashSet<string>> courses =
//                new Dictionary<string, HashSet<string>>();

//            // Initialize courses
//            courses.Add("C#", new HashSet<string> { "Rahul", "Priya", "Amit" });
//            courses.Add("Angular", new HashSet<string> { "Priya", "Sneha", "Rahul" });
//            courses.Add("SQL", new HashSet<string> { "Amit", "Kiran", "Sneha" });

//            int choice;

//            do
//            {
//                Console.WriteLine("\n===== TRAINING REGISTRATION SYSTEM =====");
//                Console.WriteLine("1. Register Participant");
//                Console.WriteLine("2. Remove Participant");
//                Console.WriteLine("3. Display All Unique Participants");
//                Console.WriteLine("4. Participants in C# and Angular");
//                Console.WriteLine("5. Participants in All Three Courses");
//                Console.WriteLine("6. Display Course-wise Count");
//                Console.WriteLine("7. Total Unique Participants");
//                Console.WriteLine("0. Exit");

//                Console.Write("\nEnter your choice: ");
//                choice = Convert.ToInt32(Console.ReadLine());

//                switch (choice)
//                {
//                    // 1. Register participant
//                    case 1:
//                        Console.Write("Enter Course Name: ");
//                        string course = Console.ReadLine();

//                        if (courses.ContainsKey(course))
//                        {
//                            Console.Write("Enter Participant Name: ");
//                            string name = Console.ReadLine();

//                            if (courses[course].Add(name))
//                            {
//                                Console.WriteLine("Registration successful.");
//                            }
//                            else
//                            {
//                                Console.WriteLine("Participant already registered.");
//                            }
//                        }
//                        else
//                        {
//                            Console.WriteLine("Course not found.");
//                        }
//                        break;

//                    // 2. Remove participant
//                    case 2:
//                        Console.Write("Enter Course Name: ");
//                        course = Console.ReadLine();

//                        if (courses.ContainsKey(course))
//                        {
//                            Console.Write("Enter Participant Name: ");
//                            string name = Console.ReadLine(); // Declare name here

//                            if (courses[course].Remove(name))
//                            {
//                                Console.WriteLine("Participant removed.");
//                            }
//                            else
//                            {
//                                Console.WriteLine("Participant not found.");
//                            }
//                        }
//                        else
//                        {
//                            Console.WriteLine("Course not found.");
//                        }
//                        break;
//                    // 3. Display all unique participants
//                    case 3:
//                        HashSet<string> allParticipants = new HashSet<string>();

//                        foreach (var item in courses)
//                        {
//                            foreach (string participant in item.Value)
//                            {
//                                allParticipants.Add(participant);
//                            }
//                        }

//                        Console.WriteLine("Unique Participants:");

//                        foreach (string participant in allParticipants)
//                        {
//                            Console.WriteLine(participant);
//                        }
//                        break;

//                    // 4. Participants attending both C# and Angular
//                    case 4:
//                        HashSet<string> both = new HashSet<string>(courses["C#"]);

//                        both.IntersectWith(courses["Angular"]);

//                        Console.WriteLine("Participants in both C# and Angular:");

//                        foreach (string participant in both)
//                        {
//                            Console.WriteLine(participant);
//                        }
//                        break;

//                    // 5. Participants attending all three courses
//                    case 5:
//                        HashSet<string> allThree = new HashSet<string>(courses["C#"]);

//                        allThree.IntersectWith(courses["Angular"]);
//                        allThree.IntersectWith(courses["SQL"]);

//                        Console.WriteLine("Participants in all three courses:");

//                        foreach (string participant in allThree)
//                        {
//                            Console.WriteLine(participant);
//                        }
//                        break;

//                    // 6. Display course-wise participant count
//                    case 6:
//                        foreach (var item in courses)
//                        {
//                            Console.WriteLine(item.Key + ": " + item.Value.Count);
//                        }
//                        break;

//                    // 7. Total unique participants
//                    case 7:
//                        HashSet<string> uniqueParticipants = new HashSet<string>();

//                        foreach (var item in courses)
//                        {
//                            foreach (string participant in item.Value)
//                            {
//                                uniqueParticipants.Add(participant);
//                            }
//                        }

//                        Console.WriteLine("Total Unique Participants: " +
//                                          uniqueParticipants.Count);
//                        break;

//                    case 0:
//                        Console.WriteLine("Exiting...");
//                        break;

//                    default:
//                        Console.WriteLine("Invalid choice.");
//                        break;
//                }

//            } while (choice != 0);
//        }
//    }
//}




//using System;

//namespace ConsoleApp23
//{
//    public delegate int Operation(int a, int b);

//    class Program
//    {
//        public static int Add(int a, int b)
//        {
//            return a + b;
//        }

//        public static int Multiply(int a, int b)
//        {
//            return a * b;
//        }

//        static void Main(string[] args)
//        {
//            Operation op = Add;

//            Console.WriteLine(op(10, 20));

//            op = Multiply;

//            Console.WriteLine(op(10, 20));
//        }
//    }
//}



//using System;

//class Program
//{
//    public delegate double DeliveryCharge(double distance);

//    public static double StandardDelivery(double distance)
//    {
//        return distance * 10;
//    }

//    public static double ExpressDelivery(double distance)
//    {
//        return distance * 20;
//    }

//    public static void ProcessDelivery(double distance, DeliveryCharge calculate)
//    {
//        double charge = calculate(distance);

//        Console.WriteLine("Delivery charge: " + charge);
//    }

//    public static void Main(string[] args)
//    {
//        ProcessDelivery(15, StandardDelivery);

//        ProcessDelivery(15, ExpressDelivery);
//    }
//}

//using System;

//class OrderService
//{
//    public delegate void OrderHandler(string orderId);

//    public event OrderHandler? OrderPlaced;

//    public void PlaceOrder(string orderId)
//    {
//        Console.WriteLine("Order placed: " + orderId);

//        OrderPlaced?.Invoke(orderId);
//    }
//}

//class Program
//{
//    public static void SendEmail(string orderId)
//    {
//        Console.WriteLine("Email sent for: " + orderId);
//    }

//    public static void SendSMS(string orderId)
//    {
//        Console.WriteLine("SMS sent for: " + orderId);
//    }

//    public static void NotifyWarehouse(string orderId)
//    {
//        Console.WriteLine("Warehouse notified: " + orderId);
//    }

//    public static void Main(string[] args)
//    {
//        OrderService service = new OrderService();

//        // Subscribe to the event
//        service.OrderPlaced += SendEmail;
//        service.OrderPlaced += SendSMS;
//        service.OrderPlaced += NotifyWarehouse;

//        service.PlaceOrder("ORD101");

//        // Unsubscribe from the event
//        service.OrderPlaced -= SendSMS;

//        Console.WriteLine();

//        service.PlaceOrder("ORD102");
//    }
//}



//using System;

//class Program
//{
//    public delegate int Operation(int a, int b);

//    public static void Main(string[] args)
//    {
//        Operation add = (a, b) => a + b; // Lambda Expression

//        Operation subtract = (a, b) => a - b;

//        Operation multiply = (a, b) => a * b;

//        Console.WriteLine("Addition: " + add(20, 10));

//        Console.WriteLine("Subtraction: " + subtract(20, 10));

//        Console.WriteLine("Multiplication: " + multiply(20, 10));

//        Operation calculate = (a, b) =>
//        {
//            if (b == 0)
//            {
//                Console.WriteLine("Division by zero is not allowed.");
//                return 0;
//            }
//            return a / b;
//        };
//    }
//}


//using System;
//using System.Collections.Generic;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        List<int> numbers = new List<int>()
//        {
//            10, 15, 20, 25, 30, 35, 40
//        };

//        // Find the first number greater than 25
//        int result = numbers.Find(n => n > 25);

//        Console.WriteLine("First match: " + result);

//        // Find all even numbers
//        List<int> even = numbers.FindAll(n => n % 2 == 0);

//        Console.WriteLine("Even numbers: " + string.Join(", ", even));

//        // Check whether any number is greater than 35
//        bool exists = numbers.Exists(n => n > 35);

//        Console.WriteLine("Exists: " + exists);

//        // Remove all numbers below 25
//        numbers.RemoveAll(n => n < 25);

//        Console.WriteLine("Remaining: " + string.Join(", ", numbers));
//    }
//}



//using System;
//using System.Collections.Generic;
//using System.Linq;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        List<int> numbers = new List<int>()
//        {
//            40, 10, 30, 20, 50, 20, 60
//        };

//        // 1. Where - Filter elements -- Language Integrated Query -- LINQ
//        var filtered = numbers.Where(n => n > 30);
//        Console.WriteLine("Filtered: " + string.Join(", ", filtered));

//        // 2. Select - Transform elementsA
//        var squares = numbers.Select(n => n * n);
//        Console.WriteLine("Squares: " + string.Join(", ", squares));

//        // 3. OrderBy - Ascending order
//        var ascending = numbers.OrderBy(n => n);
//        Console.WriteLine("Ascending: " + string.Join(", ", ascending));

//        // 4. OrderByDescending - Descending order
//        var descending = numbers.OrderByDescending(n => n);
//        Console.WriteLine("Descending: " + string.Join(", ", descending));

//        // 5. Distinct - Remove duplicates from result
//        var unique = numbers.Distinct();
//        Console.WriteLine("Unique: " + string.Join(", ", unique));

//        // 6. Aggregate operations
//        Console.WriteLine("Count: " + numbers.Count());
//        Console.WriteLine("Sum: " + numbers.Sum());
//        Console.WriteLine("Average: " + numbers.Average());
//        Console.WriteLine("Maximum: " + numbers.Max());
//        Console.WriteLine("Minimum: " + numbers.Min());

//        // 7. First matching element
//        Console.WriteLine("First match: " + numbers.First(n => n > 25));

//        // 8. Last element
//        Console.WriteLine("Last: " + numbers.Last());

//        // 9. Any - Check if at least one element matches
//        Console.WriteLine("Any above 50: " + numbers.Any(n => n > 50));

//        // 10. All - Check if every element matches
//        Console.WriteLine("All above 0: " + numbers.All(n => n > 0));

//        // 11. Take - Retrieve first 3 elements
//        var firstThree = numbers.Take(3);
//        Console.WriteLine("Take: " + string.Join(", ", firstThree));

//        // 12. Skip - Skip first 3 elements
//        var remaining = numbers.Skip(3);
//        Console.WriteLine("Skip: " + string.Join(", ", remaining));

//        // 13. Combine multiple operations
//        var result = numbers
//            .Where(n => n > 20)
//            .OrderByDescending(n => n)
//            .Take(3);

//        Console.WriteLine("Combined: " + string.Join(", ", result));
//    }
//}



//using System;
//using System.Collections.Generic;
//using System.Linq;

//class Employee
//{
//    public int Id { get; set; }
//    public string Name { get; set; } = "";
//    public string Department { get; set; } = "";
//    public decimal Salary { get; set; }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        List<Employee> employees = new List<Employee>()
//        {
//            new Employee { Id = 101, Name = "Rahul", Department = "IT", Salary = 60000 },
//            new Employee { Id = 102, Name = "Priya", Department = "HR", Salary = 45000 },
//            new Employee { Id = 103, Name = "Amit", Department = "IT", Salary = 80000 },
//            new Employee { Id = 104, Name = "Sneha", Department = "HR", Salary = 50000 },
//            new Employee { Id = 105, Name = "Kiran", Department = "Finance", Salary = 70000 }
//        };

//        // 1. Filtering
//        Console.WriteLine("IT Employees:");

//        var itEmployees = employees.Where(e => e.Department == "IT");

//        foreach (var emp in itEmployees)
//        {
//            Console.WriteLine(emp.Name);
//        }

//        // 2. Projection - Retrieve only names
//        var names = employees.Select(e => e.Name);

//        Console.WriteLine("Names: " + string.Join(", ", names));

//        // 3. Sorting
//        Console.WriteLine("Sorted by Salary:");

//        var sorted = employees.OrderByDescending(e => e.Salary);

//        foreach (var emp in sorted)
//        {
//            Console.WriteLine($"{emp.Name} - {emp.Salary}");
//        }

//        // 4. Aggregation
//        Console.WriteLine("Total Salary: " + employees.Sum(e => e.Salary));

//        Console.WriteLine("Average Salary: " + employees.Average(e => e.Salary));

//        Console.WriteLine("Maximum Salary: " + employees.Max(e => e.Salary));

//        // 5. Find a particular employee
//        var employee = employees.FirstOrDefault(e => e.Id == 103);

//        Console.WriteLine("Employee Found: " + employee?.Name);

//        // 6. Group by Department
//        var groups = employees.GroupBy(e => e.Department);

//        foreach (var group in groups)
//        {
//            Console.WriteLine("Department: " + group.Key);

//            foreach (var emp in group)
//            {
//                Console.WriteLine(emp.Name);
//            }
//        }

//        // 7. Department-wise salary aggregation
//        foreach (var group in groups)
//        {
//            Console.WriteLine($"{group.Key} - {group.Sum(e => e.Salary)}");
//        }

//        // 8. Top 2 highest-paid employees
//        var top = employees
//            .OrderByDescending(e => e.Salary)
//            .Take(2);

//        var top1 = employees.MaxBy(e => e.Salary);

//        foreach (var emp in top)
//        {
//            Console.WriteLine($"{emp.Name} - {emp.Salary}");
//        }
//    }
//}




//using System;
//using System.Collections.Generic;
//using System.Linq;

//class Employee
//{
//    public int Id { get; set; }
//    public string Name { get; set; } = "";
//    public int DepartmentId { get; set; }
//}

//class Department
//{
//    public int DepartmentId { get; set; }
//    public string DepartmentName { get; set; } = "";
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        List<Employee> employees = new List<Employee>()
//        {
//            new Employee { Id = 101, Name = "Rahul", DepartmentId = 1 },
//            new Employee { Id = 102, Name = "Priya", DepartmentId = 2 },
//            new Employee { Id = 103, Name = "Amit", DepartmentId = 1 },
//            new Employee { Id = 104, Name = "Sneha", DepartmentId = 3 },
//            new Employee { Id = 105, Name = "Kiran", DepartmentId = 5 }
//        };

//        List<Department> departments = new List<Department>()
//        {
//            new Department { DepartmentId = 1, DepartmentName = "IT" },
//            new Department { DepartmentId = 2, DepartmentName = "HR" },
//            new Department { DepartmentId = 3, DepartmentName = "Finance" },
//            new Department { DepartmentId = 4, DepartmentName = "Marketing" }
//        };

//        //var result = employees.Join(
//        //    departments,
//        //    e => e.DepartmentId,
//        //    d => d.DepartmentId,
//        //    (e, d) => new
//        //    {
//        //        e.Name,
//        //        d.DepartmentName
//        //    }
//        //);

//        var result = from e in employees
//                     join d in departments on e.DepartmentId equals d.DepartmentId
//                     select new
//                     {
//                         e.Name,
//                         d.DepartmentName
//                     };

//        foreach (var item in result)
//        {
//            Console.WriteLine($"{item.Name} - {item.DepartmentName}");
//        }
//    }
//}





//using ConsoleApp1;

//class Program
//{
//    static void Main(string[] args)
//    {
//        string message = "Welcome to C Sharp programming";

//        Console.WriteLine(message.ToUpper());

//        Console.WriteLine(message.WordCount());
//    }
//}



//using System;

//public static class NumberExtensions
//{
//    public static bool IsEven(this int number)
//    {
//        return number % 2 == 0;
//    }

//    public static int Square(this int number)
//    {
//        return number * number;
//    }

//    public static bool IsPositive(this int number)
//    {
//        return number > 0;
//    }
//}

//class Program
//{
//    public static void Main(string[] args)
//    {
//        int number = 10;

//        Console.WriteLine("Even: " + number.IsEven());

//        Console.WriteLine("Square: " + number.Square());

//        Console.WriteLine("Positive: " + number.IsPositive());
//    }
//}



//using System;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        object[] values = { 100, "Rahul", 25.5, true };

//        foreach (object value in values)
//        {
//            switch (value)
//            {
//                case int number:
//                    Console.WriteLine($"Integer: {number}");
//                    break;

//                case string name:
//                    Console.WriteLine($"String: {name}");
//                    break;

//                case double amount:
//                    Console.WriteLine($"Double: {amount}");
//                    break;

//                case bool status:
//                    Console.WriteLine($"Boolean: {status}");
//                    break;

//                default:
//                    Console.WriteLine("Unknown type");
//                    break;
//            }
//        }
//    }
//}



//using System;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        try
//        {
//            int a = 100;
//            int b = 0;

//            int result = a / b;

//            Console.WriteLine(result);
//        }
//        catch (Exception ex)
//        {
//            Console.WriteLine("Error: " + ex.Message);
//        }
//          freeing up your memory resources
//        finally
//        {
//            Console.WriteLine("Execution completed");
//        }

//        Console.WriteLine("Application continues...");
//    }
//}

//using System;

//class Program
//{
//    public static void Main(string[] args)
//    {
//        try
//        {
//            Console.Write("Enter a number: ");

//            int number = int.Parse(Console.ReadLine()!);

//            int result = 100 / number;

//            Console.WriteLine("Result: " + result);
//        }
//        catch (FormatException)
//        {
//            Console.WriteLine("Please enter a valid integer");
//        }
//        catch (DivideByZeroException)
//        {
//            Console.WriteLine("Cannot divide by zero");
//        }
//        catch (Exception ex)
//        {
//            Console.WriteLine("Unexpected error: " + ex.Message);
//        }
//        finally
//        {
//            Console.WriteLine("Operation completed");
//        }
//    }
//}


//using System;

//class Program
//{
//    public static void RegisterStudent(int age)
//    {
//        if (age < 18)
//        {
//            throw new ArgumentException("Minimum age is 18");
//        }

//        Console.WriteLine("Registration successful");
//    }

//    public static void Main(string[] args)
//    {
//        try
//        {
//            RegisterStudent(15);
//        }
//        catch (Exception ex)
//        {
//            Console.WriteLine(ex.Message);
//        }

//        Console.WriteLine("Application continues");
//    }
//}


//using System;

//class InsufficientStockException : Exception
//{
//    public InsufficientStockException(string message)
//        : base(message)
//    {
//    }
//}

//class Program
//{
//    public static void PlaceOrder(int quantity)
//    {
//        int availableStock = 10;

//        if (quantity > availableStock)
//        {
//            throw new InsufficientStockException(
//                "Requested quantity exceeds available stock");
//        }

//        Console.WriteLine("Order placed successfully");
//    }

//    public static void Main(string[] args)
//    {
//        try
//        {
//            PlaceOrder(15);
//        }
//        catch (InsufficientStockException ex)
//        {
//            Console.WriteLine(ex.Message);
//        }
//    }
//}




//using System;
//using System.Collections.Generic;
//using System.Linq;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            List<Product> products = new List<Product>()
//            {
//                new Product { Id = 101, Name = "Laptop", Category = "Electronics", Price = 55000, Quantity = 10 },
//                new Product { Id = 102, Name = "Mouse", Category = "Accessories", Price = 800, Quantity = 20 },
//                new Product { Id = 103, Name = "Keyboard", Category = "Accessories", Price = 1500, Quantity = 15 },
//                new Product { Id = 104, Name = "Monitor", Category = "Electronics", Price = 12000, Quantity = 5 },
//                new Product { Id = 105, Name = "Webcam", Category = "Accessories", Price = 3000, Quantity = 3 },
//                new Product { Id = 106, Name = "Tablet", Category = "Electronics", Price = 25000, Quantity = 8 }
//            };

//            // 1. Display products priced above 5000
//            Console.WriteLine("\nProducts priced above 5000:");

//            var expensive = products.Where(p => p.Price > 5000);

//            foreach (var p in expensive)
//            {
//                Console.WriteLine(p.Name + " - " + p.Price);
//            }

//            // 2. Display only product names
//            Console.WriteLine("\nProduct Names:");

//            var names = products.Select(p => p.Name);

//            foreach (var name in names)
//            {
//                Console.WriteLine(name);
//            }

//            // 3. Sort products by price in descending order
//            Console.WriteLine("\nProducts sorted by price:");

//            var sorted = products.OrderByDescending(p => p.Price);

//            foreach (var p in sorted)
//            {
//                Console.WriteLine(p.Name + " - " + p.Price);
//            }

//            // 4. Display three most expensive products
//            Console.WriteLine("\nTop 3 Expensive Products:");

//            var topThree = products.OrderByDescending(p => p.Price).Take(3);

//            foreach (var p in topThree)
//            {
//                Console.WriteLine(p.Name + " - " + p.Price);
//            }

//            // 5. Group products by category
//            Console.WriteLine("\nProducts Grouped by Category:");

//            var groups = products.GroupBy(p => p.Category);

//            foreach (var group in groups)
//            {
//                Console.WriteLine("\nCategory: " + group.Key);

//                foreach (var p in group)
//                {
//                    Console.WriteLine(p.Name);
//                }
//            }

//            // 6. Calculate average product price
//            Console.WriteLine("\nAverage Product Price:");

//            decimal average = products.Average(p => p.Price);

//            Console.WriteLine(average);

//            // 7. Calculate total inventory value
//            Console.WriteLine("\nTotal Inventory Value:");

//            decimal total = products.Sum(p => p.Price * p.Quantity);

//            Console.WriteLine(total);

//            // 8. Display products with quantity below 5
//            Console.WriteLine("\nProducts with Quantity Below 5:");

//            var lowStock = products.Where(p => p.Quantity < 5);

//            foreach (var p in lowStock)
//            {
//                Console.WriteLine(p.Name + " - Quantity: " + p.Quantity);
//            }
//        }
//    }
//}



//using System;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        // 1. Declare delegate
//        public delegate double DeliveryCharge(double distance);

//        // Standard delivery
//        public static double Standard(double distance)
//        {
//            return distance * 10;
//        }

//        // Express delivery
//        public static double Express(double distance)
//        {
//            return distance * 20;
//        }

//        // Premium delivery
//        public static double Premium(double distance)
//        {
//            return distance * 30;
//        }

//        // Calculate delivery using delegate
//        public static void CalculateDelivery(double distance, DeliveryCharge charge)
//        {
//            double result = charge(distance);

//            Console.WriteLine("Delivery Charge: " + result);
//        }

//        static void Main(string[] args)
//        {
//            double distance = 25;

//            // 2. Calculate using all three methods
//            Console.WriteLine("Standard Delivery:");
//            CalculateDelivery(distance, Standard);

//            Console.WriteLine("\nExpress Delivery:");
//            CalculateDelivery(distance, Express);

//            Console.WriteLine("\nPremium Delivery:");
//            CalculateDelivery(distance, Premium);

//            // 3. Using lambda expressions
//            Console.WriteLine("\n===== Using Lambda Expressions =====");

//            DeliveryCharge standard = d => d * 10;
//            DeliveryCharge express = d => d * 20;
//            DeliveryCharge premium = d => d * 30;

//            // 4. Display delivery type and charge
//            Console.WriteLine("\nStandard Delivery:");
//            CalculateDelivery(distance, standard);

//            Console.WriteLine("\nExpress Delivery:");
//            CalculateDelivery(distance, express);

//            Console.WriteLine("\nPremium Delivery:");
//            CalculateDelivery(distance, premium);
//        }
//    }
//}




//using System;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        // Subscriber method 1
//        public static void SendAlert()
//        {
//            Console.WriteLine("Alert! Temperature exceeded 40°C.");
//        }

//        // Subscriber method 2
//        public static void LogTemperature()
//        {
//            Console.WriteLine("Temperature has been logged.");
//        }

//        static void Main(string[] args)
//        {
//            TemperatureSensor sensor = new TemperatureSensor();

//            // Subscribe methods
//            sensor.TemperatureExceeded += SendAlert;
//            sensor.TemperatureExceeded += LogTemperature;

//            // Test temperatures
//            sensor.UpdateTemperature(30);
//            sensor.UpdateTemperature(38);
//            sensor.UpdateTemperature(42);
//            sensor.UpdateTemperature(45);

//            // Unsubscribe SendAlert
//            Console.WriteLine("\nUnsubscribing SendAlert...");
//            sensor.TemperatureExceeded -= SendAlert;

//            // Update temperature to 50
//            sensor.UpdateTemperature(50);
//        }
//    }
//}




//using System;
//using System.Collections.Generic;
//using System.Linq;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            // Initialize students
//            List<Student> students = new List<Student>()
//            {
//                new Student { StudentId = 101, Name = "Rahul", CourseId = 1 },
//                new Student { StudentId = 102, Name = "Priya", CourseId = 2 },
//                new Student { StudentId = 103, Name = "Amit", CourseId = 1 },
//                new Student { StudentId = 104, Name = "Sneha", CourseId = 3 },
//                new Student { StudentId = 105, Name = "Kiran", CourseId = 5 }
//            };

//            // Initialize courses
//            List<Course> courses = new List<Course>()
//            {
//                new Course { CourseId = 1, CourseName = "C#" },
//                new Course { CourseId = 2, CourseName = "Angular" },
//                new Course { CourseId = 3, CourseName = "SQL" },
//                new Course { CourseId = 4, CourseName = "Python" }
//            };

//            // 1. Inner Join
//            Console.WriteLine("\n--- Inner Join ---");

//            var result = students.Join(
//                courses,
//                s => s.CourseId,
//                c => c.CourseId,
//                (s, c) => new { s.Name, c.CourseName });

//            foreach (var item in result)
//            {
//                Console.WriteLine(item.Name + " - " + item.CourseName);
//            }

//            // 2. Left Join
//            Console.WriteLine("\n--- Left Join ---");

//            var leftJoin = students.GroupJoin(
//                courses,
//                s => s.CourseId,
//                c => c.CourseId,
//                (s, courseList) => new { s, courseList })
//                .SelectMany(
//                    x => x.courseList.DefaultIfEmpty(),
//                    (x, c) => new
//                    {
//                        x.s.Name,
//                        CourseName = c == null ? "Not Assigned" : c.CourseName
//                    });

//            foreach (var item in leftJoin)
//            {
//                Console.WriteLine(item.Name + " - " + item.CourseName);
//            }

//            // 3. Display Not Assigned students
//            Console.WriteLine("\n--- Students Without Matching Course ---");

//            foreach (var item in leftJoin)
//            {
//                if (item.CourseName == "Not Assigned")
//                {
//                    Console.WriteLine(item.Name);
//                }
//            }

//            // 4. Group students by CourseId and display count
//            Console.WriteLine("\n--- Student Count by CourseId ---");

//            var groups = students.GroupBy(s => s.CourseId);

//            foreach (var group in groups)
//            {
//                Console.WriteLine("CourseId: " + group.Key +
//                                  " Count: " + group.Count());
//            }
//        }
//    }
//}





//using System;

//namespace ConsoleApp23
//{
//    internal class Program
//    {
//        static void Main(string[] args)
//        {
//            string text = "Welcome to C Sharp";
//            string word = "madam";

//            // 1. Word Count
//            Console.WriteLine("Word Count: " + text.WordCount());

//            // 2. Reverse Text
//            Console.WriteLine("Reverse Text: " + text.ReverseText());

//            // 3. Check Palindrome
//            Console.WriteLine("Is Palindrome: " + word.IsPalindrome());

//            // 4. Remove Spaces
//            Console.WriteLine("Without Spaces: " + text.RemoveSpaces());
//        }
//    }
//}




using System;
using System.Collections.Generic;

namespace ConsoleApp23
{
    class Program
    {
        static void Main(string[] args)
        {
            List<SupportTicket> tickets = new List<SupportTicket>()
            {
                new SupportTicket { TicketId = 101, Description = "Server issue", Priority = 1, Status = "Open" },
                new SupportTicket { TicketId = 102, Description = "Login issue", Priority = 2, Status = "Open" },
                new SupportTicket { TicketId = 103, Description = "Software issue", Priority = 3, Status = "Closed" },
                new SupportTicket { TicketId = 104, Description = "Printer issue", Priority = 4, Status = "Open" },
                new SupportTicket { TicketId = 105, Description = "Network issue", Priority = 5, Status = "Pending" }
            };

            // 1. Classify priorities
            foreach (var ticket in tickets)
            {
                string result = ticket.Priority switch
                {
                    1 => "Critical",
                    2 => "High",
                    3 => "Medium",
                    4 => "Low",
                    _ => "Invalid"
                };

                Console.WriteLine(ticket.Description + " - " + result);
            }

            // 2. Find priority 1 and Open tickets
            Console.WriteLine("\nOpen Critical Tickets:");

            foreach (var ticket in tickets)
            {
                if (ticket is { Priority: 1, Status: "Open" })
                {
                    Console.WriteLine(ticket.Description);
                }
            }

            // 3. Null pattern matching
            Console.WriteLine("\nNull Check:");

            SupportTicket? missingTicket = null;

            if (missingTicket is null)
            {
                Console.WriteLine("Ticket is missing.");
            }
            else
            {
                Console.WriteLine("Ticket found.");
            }
        }
    }
}
