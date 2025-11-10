using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ComputerPartsAPI.Data;
using ComputerPartsAPI.Models;
using ComputerPartsAPI.DTOs;

namespace ComputerPartsAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProductsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Products
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProductDTO>>> GetProducts()
        {
            var products = await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Supplier)
                .OrderBy(p => p.Name)
                .ToListAsync();

            var productDTOs = products.Select(p => new ProductDTO
            {
                ProductId = p.ProductId,
                Name = p.Name,
                SKU = p.SKU,
                Description = p.Description,
                CategoryId = p.CategoryId,
                CategoryName = p.Category?.Name,
                SupplierId = p.SupplierId,
                SupplierName = p.Supplier?.Name,
                CostPrice = p.CostPrice,
                SellingPrice = p.SellingPrice,
                QuantityInStock = p.QuantityInStock,
                ReorderLevel = p.ReorderLevel,
                StockStatus = p.StockStatus,
                CreatedAt = p.CreatedAt
            }).ToList();

            return Ok(productDTOs);
        }

        // GET: api/Products/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ProductDTO>> GetProduct(int id)
        {
            var product = await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Supplier)
                .FirstOrDefaultAsync(p => p.ProductId == id);

            if (product == null)
            {
                return NotFound();
            }

            var productDTO = new ProductDTO
            {
                ProductId = product.ProductId,
                Name = product.Name,
                SKU = product.SKU,
                Description = product.Description,
                CategoryId = product.CategoryId,
                CategoryName = product.Category?.Name,
                SupplierId = product.SupplierId,
                SupplierName = product.Supplier?.Name,
                CostPrice = product.CostPrice,
                SellingPrice = product.SellingPrice,
                QuantityInStock = product.QuantityInStock,
                ReorderLevel = product.ReorderLevel,
                StockStatus = product.StockStatus,
                CreatedAt = product.CreatedAt
            };

            return Ok(productDTO);
        }

        // GET: api/Products/low-stock
        [HttpGet("low-stock")]
        public async Task<ActionResult<IEnumerable<ProductDTO>>> GetLowStockProducts()
        {
            var products = await _context.Products
                .Include(p => p.Category)
                .Include(p => p.Supplier)
                .Where(p => p.QuantityInStock <= p.ReorderLevel)
                .OrderBy(p => p.QuantityInStock)
                .ToListAsync();

            var productDTOs = products.Select(p => new ProductDTO
            {
                ProductId = p.ProductId,
                Name = p.Name,
                SKU = p.SKU,
                CategoryName = p.Category?.Name,
                SupplierName = p.Supplier?.Name,
                QuantityInStock = p.QuantityInStock,
                ReorderLevel = p.ReorderLevel,
                StockStatus = p.StockStatus
            }).ToList();

            return Ok(productDTOs);
        }

        // GET: api/Products/stock-alerts
        [HttpGet("stock-alerts")]
        public async Task<ActionResult<IEnumerable<StockAlert>>> GetStockAlerts()
        {
            var alerts = await _context.Products
                .Where(p => p.QuantityInStock <= p.ReorderLevel)
                .Select(p => new StockAlert
                {
                    ProductId = p.ProductId,
                    ProductName = p.Name,
                    CurrentStock = p.QuantityInStock,
                    ReorderLevel = p.ReorderLevel,
                    Status = p.StockStatus,
                    AlertMessage = p.QuantityInStock == 0
                        ? $"{p.Name} is out of stock!"
                        : $"{p.Name} is low on stock ({p.QuantityInStock} remaining)"
                })
                .ToListAsync();

            return Ok(alerts);
        }

        // POST: api/Products
        [HttpPost]
        public async Task<ActionResult<ProductDTO>> PostProduct(CreateProductDTO createDto)
        {
            var product = new Product
            {
                Name = createDto.Name,
                SKU = createDto.SKU,
                Description = createDto.Description,
                CategoryId = createDto.CategoryId,
                SupplierId = createDto.SupplierId,
                CostPrice = createDto.CostPrice,
                SellingPrice = createDto.SellingPrice,
                QuantityInStock = createDto.QuantityInStock,
                ReorderLevel = createDto.ReorderLevel
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetProduct), new { id = product.ProductId }, product);
        }

        // PUT: api/Products/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProduct(int id, UpdateProductDTO updateDto)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound();
            }

            product.Name = updateDto.Name;
            product.SKU = updateDto.SKU;
            product.Description = updateDto.Description;
            product.CategoryId = updateDto.CategoryId;
            product.SupplierId = updateDto.SupplierId;
            product.CostPrice = updateDto.CostPrice;
            product.SellingPrice = updateDto.SellingPrice;
            product.QuantityInStock = updateDto.QuantityInStock;
            product.ReorderLevel = updateDto.ReorderLevel;
            product.UpdatedAt = DateTime.Now;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProductExists(id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        // PUT: api/Products/5/stock
        [HttpPut("{id}/stock")]
        public async Task<IActionResult> UpdateStock(int id, [FromBody] int quantity)
        {
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound();
            }

            product.QuantityInStock = quantity;
            product.UpdatedAt = DateTime.Now;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Products/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProduct(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null)
            {
                return NotFound();
            }

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ProductExists(int id)
        {
            return _context.Products.Any(e => e.ProductId == id);
        }
    }
}