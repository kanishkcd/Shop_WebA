export default function handler(req, res) {
  const products = [
    { id: 1, name: "Laptop", price: 50000, description: "High performance laptop", image: "https://via.placeholder.com/400x300?text=Laptop" },
    { id: 2, name: "Smartphone", price: 20000, description: "Latest smartphone model", image: "https://via.placeholder.com/400x300?text=Smartphone" },
    { id: 3, name: "Headphones", price: 2000, description: "Noise-cancelling headphones", image: "https://via.placeholder.com/400x300?text=Headphones" },
    { id: 4, name: "Smartwatch", price: 5000, description: "Track your health & fitness", image: "https://via.placeholder.com/400x300?text=Smartwatch" }
  ];

  const { id } = req.query;
  if (id) {
    const product = products.find(p => p.id === parseInt(id));
    if (product) return res.status(200).json(product);
    return res.status(404).json({ message: "Product not found" });
  }
  res.status(200).json(products);
}
