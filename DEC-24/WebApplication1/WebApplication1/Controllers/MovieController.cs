
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class MovieController : Controller
    {
        // Action 1 - Index
        public IActionResult Index()
        {
            ViewData["MovieName"] = "Interstellar";
            ViewData["Director"] = "Christopher Nolan";
            ViewData["Genre"] = "Science Fiction";
            ViewData["Duration"] = "169 minutes";
            ViewData["ReleaseYear"] = 2014;

            return View();
        }

        // Action 2 - Recommendations
        public IActionResult Recommendations()
        {
            // Passing a list using ViewBag
            ViewBag.Movies = new List<string>
            {
                "Inception",
                "The Dark Knight",
                "The Prestige",
                "Tenet",
                "Dunkirk"
            };

            // Set a ViewData value
            ViewData["FeaturedMovie"] = "Interstellar";

            return View();
        }
    }
}
