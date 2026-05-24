using Microsoft.AspNetCore.Mvc;
using ProductInventory.API.DTOs;
using ProductInventory.API.Models;
using System.Text.Json;

namespace ProductInventory.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly string _filePath = "products.json";

        private List<Product> ReadProducts()
        {
            if (!System.IO.File.Exists(_filePath))
                return new List<Product>();
            var json = System.IO.File.ReadAllText(_filePath);
            return JsonSerializer.Deserialize<List<Product>>(json) ?? new List<Product>();
        }

        private void SaveProducts(List<Product> products)
        {
            var json = JsonSerializer.Serialize(products,
                new JsonSerializerOptions { WriteIndented = true });
            System.IO.File.WriteAllText(_filePath, json);
        }

        [HttpGet]
        public ActionResult<IEnumerable<Product>> GetAll()
        {
            return Ok(ReadProducts());
        }

        [HttpGet("{id}")]
        public ActionResult<Product> GetById(int id)
        {
            var products = ReadProducts();
            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null) return NotFound();
            return Ok(product);
        }

        [HttpPost]
        public ActionResult<Product> Create(ProductDto dto)
        {
            var products = ReadProducts();
            var newId = products.Count > 0 ? products.Max(p => p.Id) + 1 : 1;
            var product = new Product
            {
                Id = newId,
                Name = dto.Name,
                Category = dto.Category,
                Price = dto.Price,
                Quantity = dto.Quantity
            };
            products.Add(product);
            SaveProducts(products);
            return CreatedAtAction(nameof(GetById), new { id = product.Id }, product);
        }

        [HttpPut("{id}")]
        public IActionResult Update(int id, ProductDto dto)
        {
            var products = ReadProducts();
            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null) return NotFound();
            product.Name = dto.Name;
            product.Category = dto.Category;
            product.Price = dto.Price;
            product.Quantity = dto.Quantity;
            SaveProducts(products);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            var products = ReadProducts();
            var product = products.FirstOrDefault(p => p.Id == id);
            if (product == null) return NotFound();
            products.Remove(product);
            SaveProducts(products);
            return NoContent();
        }
    }
}
