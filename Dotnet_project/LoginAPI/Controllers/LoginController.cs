using Microsoft.AspNetCore.Mvc;
using LoginAPI.Models; 
using System.Text.Json;

namespace LoginAPI.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class LoginController : ControllerBase
    {
         private readonly ILogger<LoginController> _logger;

    public LoginController(ILogger<LoginController> logger)
    {
        _logger = logger;
    }

        [HttpPost]
        public IActionResult Login([FromBody] LoginRequest request)
        {

           
            _logger.LogInformation($"Username: {request.Username}, Email: {request.Email}");
            if (string.IsNullOrEmpty(request.Username) || string.IsNullOrEmpty(request.Email))
            {
                return BadRequest("Name and Email are required");
            }

            string usersJson = System.IO.File.ReadAllText("Data/users.json");
            var users = JsonSerializer.Deserialize<List<User>>(usersJson);

            User matchUser = null;
            foreach(var user in users)
            {
                if(user.Email == request.Email)
                {
                    matchUser = user;
                    break;
                }
            }

            if(matchUser == null)
            {
                return BadRequest("User not found");
            }

            return Ok(matchUser);
        }
    }
}
