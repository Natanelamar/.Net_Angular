namespace LoginAPI.Models
{
    public class Order
    {
        public int Id { get; set; }
        public int SiteId { get; set; }
        public string Material { get; set; }
        public int Quantity { get; set; }
        public string Date { get; set; }
    }
}
