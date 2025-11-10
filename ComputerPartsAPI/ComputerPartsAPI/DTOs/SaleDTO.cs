namespace ComputerPartsAPI.DTOs
{
    public class SaleDTO
    {
        public int SaleId { get; set; }
        public int ProductId { get; set; }
        public string ProductName { get; set; } = string.Empty;
        public int Quantity { get; set; }
        public decimal UnitPrice { get; set; }
        public decimal TotalAmount { get; set; }
        public string? CustomerName { get; set; }
        public DateTime SaleDate { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateSaleDTO
    {
        public int ProductId { get; set; }
        public int Quantity { get; set; }
        public string? CustomerName { get; set; }
        public string? Notes { get; set; }
    }
}