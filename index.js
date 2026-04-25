const types = [
  "Chair", "Table", "Sofa", "Desk", "Bed", "Shelf", "Cabinet",
  "Wardrobe", "TV Stand", "Bookshelf", "Nightstand", "Coffee Table"
];

const materials = [
  "Wooden", "Metal", "Glass", "Marble", "Bamboo", "Leather", "Fabric"
];

const styles = [
  "Modern", "Classic", "Industrial", "Minimalist", "Scandinavian", "Vintage"
];

const colors = [
  "Black", "White", "Brown", "Gray", "Beige", "Dark Oak", "Walnut"
];

const rooms = [
  "Living Room", "Bedroom", "Office", "Dining Room"
];

const brands = [
  "IKEA", "Ashley", "Wayfair", "Herman Miller", "Steelcase"
];

const data = [];

for (let i = 1; i <= 150; i++) {
  const type = types[Math.floor(Math.random() * types.length)];
  const material = materials[Math.floor(Math.random() * materials.length)];
  const style = styles[Math.floor(Math.random() * styles.length)];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const room = rooms[Math.floor(Math.random() * rooms.length)];
  const brand = brands[Math.floor(Math.random() * brands.length)];

  const price = Math.floor(Math.random() * 900) + 100;

  data.push({
    id: i,
    name: `${style} ${material} ${type}`,
    price: price,
    category: room,
    brand: brand,
    color: color,
    rating: (Math.random() * 2 + 3).toFixed(1), // 3.0–5.0
    stock: Math.floor(Math.random() * 50),
    image: `https://source.unsplash.com/300x300/?${type.toLowerCase()}&sig=${i}`
  });
}

console.log(data);