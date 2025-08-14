using Microsoft.AspNetCore.Mvc;
using LoginAPI.Models;
using System.Text.Json;

namespace LoginAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class SitesController : ControllerBase
    {
        [HttpGet]
        public IActionResult GetSites([FromQuery] string email)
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


            var sitesjson = System.IO.File.ReadAllText("Data/sites.json");
            var sites = JsonSerializer.Deserialize<List<Sites>>(sitesjson);
            
            
            sites = sites.Where(site => site.ManagerEmail == email).ToList();
            return Ok(sites);
        }
    }
}