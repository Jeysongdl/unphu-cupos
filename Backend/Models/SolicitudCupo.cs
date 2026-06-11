using System;

namespace UnphuCuposApi.Models
{
    public class SolicitudCupo
    {
        public int Id { get; set; }
        public string MatriculaEstudiante { get; set; } = string.Empty;
        public string CodigoAsignatura { get; set; } = string.Empty;
        public string SeccionLlenada { get; set; } = string.Empty;
        public string Motivo { get; set; } = string.Empty;
        public string Comentarios { get; set; } = string.Empty;
        public string Estado { get; set; } = "Pendiente"; // Pendiente, Aprobado, Rechazado
        public DateTime FechaSolicitud { get; set; } = DateTime.UtcNow;
    }
}