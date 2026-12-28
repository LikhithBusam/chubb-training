//using Microsoft.AspNetCore.Mvc;

//namespace WebApplication1.Controllers
//{
//    public class EmployeeController : Controller
//    {
//        public IActionResult Index()
//        {
//            return View();
//        }
//        public IActionResult Department()
//        {
//            return View();
//        }

//        public IActionResult Salary()
//        {
//            return View();
//        }
//    }
//}



using Microsoft.AspNetCore.Mvc;
using WebApplication1.Models.Entities;

namespace WebApplication1.Controllers
{
    public class EmployeeController : Controller
    {
        // GET: Employee/Register
        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        // POST: Employee/Register
        [HttpPost]
        [ValidateAntiForgeryToken]
        public IActionResult Register(Employee employee)
        {
            if (ModelState.IsValid)
            {
                return View("Details", employee);
            }

            return View(employee);
        }
    }
}
