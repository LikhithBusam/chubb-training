////using Microsoft.AspNetCore.Mvc;

////namespace WebApplication1.Controllers
////{
////    public class StudentController : Controller
////    {
////        public string Index()
////        {
////            return "this is an index page";
////        }

////        public string firstname()
////        {
////            return "this is a details firstname";
////        }
////        public string LastName()
////        {
////            return "this is a details lastname";
////        }
////    }
////}

//using Microsoft.AspNetCore.Mvc;
//using WebApplication1.Models;

//namespace WebApplication1.Controllers
//{
//    public class StudentController : Controller
//    {
//        //public IActionResult Index()
//        // {
//        //     return View();
//        // }
//        // public IActionResult FirstName()
//        // {
//        //     return View();
//        // }
//        // public IActionResult LastName()
//        // {
//        //     return View();
//        // }

//        public IActionResult Index()
//        {
//            //ViewData["Name"] = "Likhtih";
//            //ViewData["Age"] = 25;
//            //ViewData["Course"] = "Computer Science";
//            //ViewData["Marks"] = 90;


//            //List<String> studentNames = new List<string>()
//            //{
//            //    "Likhtih","Gopi","Busam","kavya"
//            //};

//            //ViewData["Students"] = studentNames;



//            //ViewBag.Name = "Likhtih"; // viewbag is a dynamic object that allows you to pass data from the controller to the view. It is a property of the Controller class and can be used to store any type of data, including strings, numbers, objects, and collections.
//            //ViewBag.Age = 25;
//            //ViewBag.Course = "Computer Science";
//            //ViewBag.Marks = 90;


//            //List<String> studentNames = new List<string>()
//            //{
//            //    "Likhtih","Gopi","Busam","kavya"
//            //};

//            //ViewBag.Students = studentNames;

//            //    ViewData["Name"] = "Likhtih";
//            //    ViewBag.Course = "cse";

//            //    TempData["Message"] = "This is a temporary message from the controller to the view.";
//            //    return RedirectToAction("Details");
//            //}

//            //public IActionResult Details()
//            //{ 
//            //    return View();


//            Student student = new Student
//            {
//                Id = 1,
//                Name = "Likhtih",
//                Course = "Computer Science",
//                Marks = 90
//            };
//            return View(student);
//        }


//    }
//}





using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{
    public class StudentController : Controller
    {
        [HttpGet]
        public IActionResult Index()
        {
            Student student = new Student
            {
                Id = 101,
                Name = "Rahul",
                Course = "C#",
                Marks = 85
            };

            return View(student);
        }

        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Create(Student student)
        {
            if (ModelState.IsValid)
            {
                return View("Details", student);
            }

            return View(student);
        }
    }
}
