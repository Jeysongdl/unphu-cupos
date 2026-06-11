using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using UnphuCuposApi.Data;
using UnphuCuposApi.DTOs;
using UnphuCuposApi.Models;

namespace UnphuCuposApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        [HttpPost("registro")]
        public async Task<IActionResult> Registrar(RegistroDto request)
        {
            if (await _context.Estudiantes.AnyAsync(e => e.Matricula == request.Matricula))
                return BadRequest("El usuario ya está registrado.");

            var nuevoEstudiante = new Estudiante
            {
                Matricula = request.Matricula,
                Nombre = request.Nombre,
                CorreoInstitucional = request.CorreoInstitucional,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password),
                Rol = request.Rol // Guardamos el rol
            };

            _context.Estudiantes.Add(nuevoEstudiante);
            await _context.SaveChangesAsync();

            return Ok("Usuario registrado exitosamente.");
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login(LoginDto request)
        {
            var estudiante = await _context.Estudiantes.FirstOrDefaultAsync(e => e.Matricula == request.Matricula);
            
            if (estudiante == null || !BCrypt.Net.BCrypt.Verify(request.Password, estudiante.PasswordHash))
                return BadRequest("Credenciales incorrectas.");

            var token = CrearToken(estudiante);
            // Devolvemos el Rol en el JSON
            return Ok(new { Token = token, Matricula = estudiante.Matricula, Nombre = estudiante.Nombre, Rol = estudiante.Rol });
        }

        private string CrearToken(Estudiante estudiante)
        {
            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.NameIdentifier, estudiante.Matricula),
                new Claim(ClaimTypes.Name, estudiante.Nombre),
                new Claim(ClaimTypes.Role, estudiante.Rol) // <--- El Token ahora sabe el rol
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_configuration.GetSection("AppSettings:Token").Value!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha512Signature);
            var token = new JwtSecurityToken(
                claims: claims,
                expires: DateTime.Now.AddDays(1),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}