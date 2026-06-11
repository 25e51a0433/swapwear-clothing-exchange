
export function calculateValue({ brand = "", condition = "Good", category = "Shirt" }) {
  const premium = ["zara", "h&m", "nike", "adidas", "puma", "levis", "uniqlo"];
  const luxury = ["gucci", "prada", "armani", "versace", "burberry"];

  let base = 500;
  const cat = category.toLowerCase();

  if (cat.includes("shoe") || cat.includes("sneaker")) base = 1800;
  else if (cat.includes("jacket") || cat.includes("coat")) base = 1400;
  else if (cat.includes("dress")) base = 1200;
  else if (cat.includes("jeans")) base = 1000;
  else if (cat.includes("shirt")) base = 700;

  const b = brand.toLowerCase();
  if (luxury.some(x => b.includes(x))) base *= 3;
  else if (premium.some(x => b.includes(x))) base *= 1.7;

  const multiplier = { "New": 1, "Like New": 0.85, "Good": 0.65, "Fair": 0.4 }[condition] || 0.65;
  return Math.round(base * multiplier);
}
