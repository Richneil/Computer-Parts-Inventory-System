using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ComputerPartsAPI.Data;
using ComputerPartsAPI.Models;
using ComputerPartsAPI.DTOs;

namespace ComputerPartsAPI.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SalesController : ControllerBase
    {
        private readonly AppDbContext _context;

        public SalesController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Sales
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SaleDTO>>> GetSales()
        {
            var sales = await _context.Sales
                .Include(s => s.Product)
                .OrderByDescending(s => s.SaleDate)
                .ToListAsync();

            var saleDTOs = sales.Select(s => new SaleDTO
            {
                SaleId = s.SaleId,
                ProductId = s.ProductId,
                ProductName = s.Product?.Name ?? "Unknown",
                Quantity = s.Quantity,
                UnitPrice = s.UnitPrice,
                TotalAmount = s.TotalAmount,
                CustomerName = s.CustomerName,
                SaleDate = s.SaleDate,
                Notes = s.Notes
            }).ToList();

            return Ok(saleDTOs);
        }

        // GET: api/Sales/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SaleDTO>> GetSale(int id)
        {
            var sale = await _context.Sales
                .Include(s => s.Product)
                .FirstOrDefaultAsync(s => s.SaleId == id);

            if (sale == null)
            {
                return NotFound();
            }

            var saleDTO = new SaleDTO
            {
                SaleId = sale.SaleId,
                ProductId = sale.ProductId,
                ProductName = sale.Product?.Name ?? "Unknown",
                Quantity = sale.Quantity,
                UnitPrice = sale.UnitPrice,
                TotalAmount = sale.TotalAmount,
                CustomerName = sale.CustomerName,
                SaleDate = sale.SaleDate,
                Notes = sale.Notes
            };

            return Ok(saleDTO);
        }

        // POST: api/Sales
        [HttpPost]
        public async Task<ActionResult<Sale>> PostSale(CreateSaleDTO createDto)
        {
            var product = await _context.Products.FindAsync(createDto.ProductId);

            if (product == null)
            {
                return NotFound("Product not found");
            }

            if (product.QuantityInStock < createDto.Quantity)
            {
                return BadRequest("Insufficient stock");
            }

            var sale = new Sale
            {
                ProductId = createDto.ProductId,
                Quantity = createDto.Quantity,
                UnitPrice = product.SellingPrice,
                TotalAmount = product.SellingPrice * createDto.Quantity,
                CustomerName = createDto.CustomerName,
                Notes = createDto.Notes
            };

            // Update product stock
            product.QuantityInStock -= createDto.Quantity;
            product.UpdatedAt = DateTime.Now;

            _context.Sales.Add(sale);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetSale), new { id = sale.SaleId }, sale);
        }

        // GET: api/Sales/stats
        [HttpGet("stats")]
        public async Task<ActionResult<object>> GetSalesStats()
        {
            var totalSales = await _context.Sales.CountAsync();
            var totalRevenue = await _context.Sales.SumAsync(s => s.TotalAmount);
            var todaySales = await _context.Sales
                .Where(s => s.SaleDate.Date == DateTime.Today)
                .CountAsync();
            var todayRevenue = await _context.Sales
                .Where(s => s.SaleDate.Date == DateTime.Today)
                .SumAsync(s => s.TotalAmount);

            return Ok(new
            {
                TotalSales = totalSales,
                TotalRevenue = totalRevenue,
                TodaySales = todaySales,
                TodayRevenue = todayRevenue
            });
        }

        // DELETE: api/Sales/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSale(int id)
        {
            var sale = await _context.Sales
                .Include(s => s.Product)
                .FirstOrDefaultAsync(s => s.SaleId == id);

            if (sale == null)
            {
                return NotFound();
            }

            // Restore stock
            if (sale.Product != null)
            {
                sale.Product.QuantityInStock += sale.Quantity;
            }

            _context.Sales.Remove(sale);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}