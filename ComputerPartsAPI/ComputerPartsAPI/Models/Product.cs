using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ComputerPartsAPI.Models
{
    public class Product
    {
        [Key]
        public int ProductId { get; set; }

        [Required]
        [StringLength(200)]
        public string Name { get; set; } = string.Empty;

        [StringLength(100)]
        public string? SKU { get; set; }

        [StringLength(1000)]
        public string? Description { get; set; }

        [Required]
        public int CategoryId { get; set; }

        [ForeignKey("CategoryId")]
        public Category? Category { get; set; }

        public int? SupplierId { get; set; }

        [ForeignKey("SupplierId")]
        public Supplier? Supplier { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal CostPrice { get; set; }

        [Required]
        [Column(TypeName = "decimal(18,2)")]
        public decimal SellingPrice { get; set; }

        [Required]
        public int QuantityInStock { get; set; }

        [Required]
        public int ReorderLevel { get; set; }

        
        
        [NotMapped]
        public string StockStatus
        {
            get
            {
                if (QuantityInStock == 0) return "Out of Stock";
                if (QuantityInStock <= ReorderLevel) return "Low Stock";
                return "In Stock";
            }
        }

        
        // removed "= DateTime.Now;"
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }

        // Navigation property
        public ICollection<Sale> Sales { get; set; } = new List<Sale>();
    }
}