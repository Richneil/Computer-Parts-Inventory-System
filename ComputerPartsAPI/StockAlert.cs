namespace ComputerPartsAPI.Models
{
    public class StockAlert
    {
        public int ProductId { get; set; }
        public string ProductName { get; set; } = string.Empty;
        public int CurrentStock { get; set; }
        public int ReorderLevel { get; set; }
        public string Status { get; set; } = string.Empty;
        public string AlertMessage { get; set; } = string.Empty;
    }
}