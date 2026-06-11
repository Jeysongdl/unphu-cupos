namespace UnphuCuposApi.DTOs
{
    public class LoginDto
    {
        public string Matricula { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
    }

    public class RegistroDto
    {
        public string Matricula { get; set; } = string.Empty;
        public string Nombre { get; set; } = string.Empty;
        public string CorreoInstitucional { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Rol { get; set; } = "Estudiante"; // Nuevo campo
    }
}