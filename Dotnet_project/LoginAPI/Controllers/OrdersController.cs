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
        
        [HttpGet("site-order")]
        public IActionResult GetOrdersBySiteId([FromQuery] int siteId)
        {
            string ordersJson = System.IO.File.ReadAllText("Data/orders.json");
            var orders = JsonSerializer.Deserialize<List<Order>>(ordersJson);
            orders = orders.Where(order => order.SiteId == siteId).ToList();
            return Ok(orders);
        }

        [HttpPost("site-order/new-order")]
        public IActionResult CreateOrder([FromBody] Order newOrder)
        {
            try
            {
                string ordersJson = System.IO.File.ReadAllText("Data/orders.json");
                var orders = JsonSerializer.Deserialize<List<Order>>(ordersJson);
                
                int newId = orders.Any() ? orders.Max(o => o.Id) + 1 : 1;
                newOrder.Id = newId;
                
                orders.Add(newOrder);
                
                string updatedJson = JsonSerializer.Serialize(orders, new JsonSerializerOptions { WriteIndented = true });
                System.IO.File.WriteAllText("Data/orders.json", updatedJson);
                
                return Ok(newOrder);
            }
            catch (Exception ex)
            {
                return BadRequest($"Failed to create order: {ex.Message}");
            }
        }
 
    }
}