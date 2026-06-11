using Microsoft.EntityFrameworkCore;
using UnphuCuposApi.Models;

namespace UnphuCuposApi.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Estudiante> Estudiantes { get; set; }
        public DbSet<SolicitudCupo> SolicitudesCupo { get; set; }
    }
}