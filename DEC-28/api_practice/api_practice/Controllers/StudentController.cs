
using Microsoft.AspNetCore.Mvc;
using api_practice.Models.Entities;

namespace api_practice.Controllers
{
    public class StudentController : Controller
    {
        // GET: Student/Index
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

        // GET: Student/Create
        [HttpGet]
        public IActionResult Create()
        {
            return View();
        }

        // POST: Student/Create
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Create(Student student)
        {
            return View("Details", student);
        }
    }
}
