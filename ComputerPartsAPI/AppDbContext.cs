using Microsoft.EntityFrameworkCore;
using ComputerPartsAPI.Models;

namespace ComputerPartsAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Category> Categories { get; set; }
        public DbSet<Supplier> Suppliers { get; set; }
        public DbSet<Product> Products { get; set; }
        public DbSet<Sale> Sales { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed data
            modelBuilder.Entity<Category>().HasData(
                new Category { CategoryId = 1, Name = "Processors", Description = "CPUs and processors" },
                new Category { CategoryId = 2, Name = "Graphics Cards", Description = "GPUs and video cards" },
                new Category { CategoryId = 3, Name = "Motherboards", Description = "Mainboards" },
                new Category { CategoryId = 4, Name = "Memory", Description = "RAM modules" },
                new Category { CategoryId = 5, Name = "Storage", Description = "SSDs and HDDs" },
                new Category { CategoryId = 6, Name = "Power Supplies", Description = "PSUs" },
                new Category { CategoryId = 7, Name = "Cases", Description = "PC cases and chassis" },
                new Category { CategoryId = 8, Name = "Cooling", Description = "Fans and cooling systems" },
                new Category { CategoryId = 9, Name = "Peripherals", Description = "Keyboards, mice, etc." }
            );

            modelBuilder.Entity<Supplier>().HasData(
                new Supplier { SupplierId = 1, Name = "TechSupply Co.", ContactPerson = "John Doe", Phone = "555-0101", Email = "john@techsupply.com" },
                new Supplier { SupplierId = 2, Name = "PC Parts Direct", ContactPerson = "Jane Smith", Phone = "555-0102", Email = "jane@pcpartsdirect.com" },
                new Supplier { SupplierId = 3, Name = "Hardware Hub", ContactPerson = "Mike Johnson", Phone = "555-0103", Email = "mike@hardwarehub.com" }
            );
        }
    }
}