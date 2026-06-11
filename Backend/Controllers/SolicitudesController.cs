using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UnphuCuposApi.Data;
using UnphuCuposApi.Models;

namespace UnphuCuposApi.Controllers
{
    [Authorize]
    [Route("api/[controller]")]
    [ApiController]
    public class SolicitudesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SolicitudesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/solicitudes/22-0355
        [HttpGet("{matricula}")]
        public async Task<ActionResult<IEnumerable<SolicitudCupo>>> GetMisSolicitudes(string matricula)
        {
            var solicitudes = await _context.SolicitudesCupo
                                            .Where(s => s.MatriculaEstudiante == matricula)
                                            .OrderByDescending(s => s.FechaSolicitud)
                                            .ToListAsync();
            return Ok(solicitudes);
        }

        // POST: api/solicitudes
        [HttpPost]
        public async Task<ActionResult<SolicitudCupo>> PostSolicitud(SolicitudCupo solicitud)
        {
            _context.SolicitudesCupo.Add(solicitud);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetMisSolicitudes), new { matricula = solicitud.MatriculaEstudiante }, solicitud);
        }

        // GET: api/solicitudes/todas
        [Authorize(Roles = "Admin")]
        [HttpGet("todas")]
        public async Task<ActionResult<IEnumerable<SolicitudCupo>>> GetTodasSolicitudes()
        {
            // Trae todas las solicitudes de la base de datos, ordenadas por las más recientes
            var solicitudes = await _context.SolicitudesCupo
                                            .OrderByDescending(s => s.FechaSolicitud)
                                            .ToListAsync();
            return Ok(solicitudes);
        }

        // DTO temporal para recibir el estado
        public class ActualizarEstadoDto
        {
            public string Estado { get; set; } = string.Empty;
        }

        // PUT: api/solicitudes/{id}/estado
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/estado")]
        public async Task<IActionResult> ActualizarEstado(int id, [FromBody] ActualizarEstadoDto request)
        {
            var solicitud = await _context.SolicitudesCupo.FindAsync(id);
            
            if (solicitud == null)
                return NotFound("La solicitud no existe.");

            // Validamos que el estado sea correcto para evitar errores en la base de datos
            if (request.Estado != "Aprobado" && request.Estado != "Rechazado" && request.Estado != "Pendiente")
                return BadRequest("Estado no válido.");

            solicitud.Estado = request.Estado;
            await _context.SaveChangesAsync();

            return Ok(new { Mensaje = "Estado actualizado correctamente", Solicitud = solicitud });
        }

        // DELETE: api/solicitudes/{id}
        [Authorize(Roles = "Admin")]
        
        [HttpDelete("{id}")]
        public async Task<IActionResult> EliminarSolicitud(int id)
        {
            var solicitud = await _context.SolicitudesCupo.FindAsync(id);
            
            if (solicitud == null)
                return NotFound("La solicitud no existe.");

            _context.SolicitudesCupo.Remove(solicitud);
            await _context.SaveChangesAsync();

            return Ok(new { Mensaje = "Solicitud eliminada permanentemente del sistema." });
        }
    }
}