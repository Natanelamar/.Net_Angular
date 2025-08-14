using Microsoft.AspNetCore.Mvc;
using LoginAPI.Models;
using System.Text.Json;

namespace LoginAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class OrdersController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetOrders([FromQuery] string email)
        {

            var usersjson = System.IO.File.ReadAllText("Data/users.json");
            var users = JsonSerializer.Deserialize<List<User>>(usersjson);

            User matchUser = null;
            foreach(var user in users)
            {
                if(user.Email == email)
                {
                    matchUser = user;
                    break;
                }
            }

            if(matchUser == null)
            {
                return BadRequest("User not found");
            }


            if(matchUser.Role == "sub-manager")
            {
                return BadRequest("Only main manager can access this data");
            }


            string ordersJson = System.IO.File.ReadAllText("Data/orders.json");
            var orders = JsonSerializer.Deserialize<List<Order>>(ordersJson);
            return Ok(orders);
        }  
    }
}