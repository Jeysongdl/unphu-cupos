namespace UnphuCuposApi.Models
{
    public class Estudiante
    {
        public int Id { get; set; }
        public string Matricula { get; set; } = string.Empty; // Servirá como ID para admins también
        public string Nombre { get; set; } = string.Empty;
        public string CorreoInstitucional { get; set; } = string.Empty;
        public string PasswordHash { get; set; } = string.Empty;
        public string Rol { get; set; } = "Estudiante"; // Por defecto es estudiante
    }
}