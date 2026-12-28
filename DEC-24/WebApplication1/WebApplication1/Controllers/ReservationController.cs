
using Microsoft.AspNetCore.Mvc;

namespace WebApplication1.Controllers
{
    public class ReservationController : Controller
    {
        // Action 1 - Book
        public IActionResult Book()
        {
            // Store booking confirmation using TempData
            TempData["Message"] = "Your hotel booking is successful!";

            // Store hotel name using ViewData
            ViewData["HotelName"] = "Taj Hotel";

            // Store room type using ViewBag
            ViewBag.RoomType = "Deluxe Room";

            // Redirect to Confirmation action
            return RedirectToAction("Confirmation");
        }

        // Action 2 - Confirmation
        public IActionResult Confirmation()
        {
            // Retrieve TempData without consuming it
            ViewBag.Message = TempData.Peek("Message");

            // Retain TempData for the next request
            TempData.Keep("Message");

            // ViewData and ViewBag values from Book()
            // are not available after redirect
            ViewBag.HotelName = ViewData["HotelName"];
            ViewBag.RoomType = ViewBag.RoomType;

            return View();
        }
    }
}
