using Microsoft.EntityFrameworkCore;
using ExamenPracticoAPI.Models;

namespace ExamenPracticoAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Producto> Productos { get; set; }
        public DbSet<Categoria> Categorias { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            modelBuilder.Entity<Categoria>().HasData(
                new Categoria { Id = 1, Nombre = "Gama Premium" },
                new Categoria { Id = 2, Nombre = "Gama Media Alta" },
                new Categoria { Id = 3, Nombre = "Accesorios Tech" }
            );

            modelBuilder.Entity<Producto>().HasData(
                new Producto
                {
                    Id = 1,
                    Nombre = "iPhone 15 Pro Max",
                    Descripcion = "Titanio natural, Chip A17 Pro, Cámara de 48MP.",
                    Precio = 25999.00m,
                    Imagen = "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500",
                    CategoriaId = 1
                },
                new Producto
                {
                    Id = 2,
                    Nombre = "Samsung Galaxy S24 Ultra",
                    Descripcion = "S-Pen integrado, Inteligencia Artificial Galaxy AI.",
                    Precio = 26499.00m,
                    Imagen = "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500",
                    CategoriaId = 1
                }
            );
        }
    }
}