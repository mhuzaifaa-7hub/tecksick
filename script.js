// Products: change names, specs and prices here (prices in Pakistani rupees).
const products = [
  { id: 1, name: "AMD Ryzen 5 7600 (Tray)", category: "CPU", price: 52999, specs: ["6 cores / 12 threads", "Up to 5.1 GHz", "Socket AM5"] },
  { id: 2, name: "Intel Core i5-14400F", category: "CPU", price: 41999, specs: ["10 cores / 16 threads", "Up to 4.7 GHz", "Socket LGA1700"] },
  { id: 3, name: "ZOTAC RTX 5060 Twin Edge OC", category: "GPU", price: 165999, specs: ["8GB GDDR7", "128-bit memory bus", "Dual fan"] },
  { id: 4, name: "Manli Nebula RTX 5070", category: "GPU", price: 214990, specs: ["12GB GDDR7", "192-bit memory bus", "For 1440p gaming"] },
  { id: 5, name: "MSI B650M Project Zero", category: "Motherboard", price: 61999, specs: ["Socket AM5", "DDR5 memory", "Micro-ATX"] },
  { id: 13, name: "Gigabyte B760M H DDR4", category: "Motherboard", price: 33999, specs: ["Socket LGA1700", "DDR4 memory", "Micro-ATX"] },
  { id: 6, name: "ADATA Premier 16GB DDR5", category: "RAM", price: 62990, specs: ["16GB single stick", "5600 MT/s", "Desktop UDIMM"] },
  { id: 7, name: "Kingston FURY Beast 32GB DDR5", category: "RAM", price: 151500, specs: ["32GB capacity", "6000 MT/s", "CL36 latency"] },
  { id: 8, name: "HIKSEMI Wave(P) 1TB SSD", category: "Storage", price: 35490, specs: ["1TB capacity", "M.2 NVMe", "PCIe Gen 3"] },
  { id: 9, name: "Seagate BarraCuda 2TB HDD", category: "Storage", price: 44000, specs: ["2TB capacity", "3.5 inch SATA", "7200 RPM"] },
  { id: 10, name: "DeepCool PK650D", category: "PSU", price: 14499, specs: ["650 watts", "80 PLUS Bronze", "Non-modular"] },
  { id: 11, name: "DeepCool CC560 ARGB", category: "Case", price: 16500, specs: ["Mid tower", "Tempered glass side", "4 ARGB fans"] },
  { id: 12, name: "DeepCool AK400", category: "Cooling", price: 9499, specs: ["Tower air cooler", "4 heat pipes", "120mm fan"] }
];

const titles = { CPU: "Processors", GPU: "Graphics Cards", Motherboard: "Motherboards", RAM: "RAM Memory", Storage: "Storage", PSU: "Power Supplies", Case: "PC Cases", Cooling: "Cooling" };

// Illustrations drawn with SVG, so no image files are needed.
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("");
const fan = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#0a1220" stroke="#00d4ff" stroke-width="3"/>` +
  repeat(7, i => `<path d="M${x} ${y}q${r * .55} ${-r * .15} ${r * .45} ${-r * .75}" stroke="#7fa8bd" stroke-width="5" fill="none" transform="rotate(${i * 51.4} ${x} ${y})"/>`) +
  `<circle cx="${x}" cy="${y}" r="${r * .25}" fill="#8a5cff"/>`;
const label = (x, y, text, size = 16) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Orbitron,Arial" font-weight="800" font-size="${size}" fill="#e6f7ff">${text}</text>`;

const art = {
  CPU: () => `<rect x="90" y="30" width="120" height="120" rx="8" fill="#14663f"/>` +
    repeat(10, i => `<path d="M${99 + i * 11} 20v10M${99 + i * 11} 150v10M80 ${39 + i * 11}h10M210 ${39 + i * 11}h10" stroke="#f2c14e" stroke-width="5"/>`) +
    `<rect x="108" y="48" width="84" height="84" rx="6" fill="#b9c4ce"/><text x="150" y="96" text-anchor="middle" font-family="Orbitron,Arial" font-size="20" fill="#18222d">CPU</text>`,
  GPU: () => `<rect x="35" y="45" width="240" height="90" rx="12" fill="#1c2b42" stroke="#8a5cff" stroke-width="3"/>` +
    fan(100, 90, 35) + fan(195, 90, 35) + `<rect x="22" y="35" width="12" height="125" fill="#b9c4ce"/><rect x="70" y="135" width="130" height="12" fill="#f2c14e"/>` + label(253, 96, "RTX", 12),
  Motherboard: () => `<rect x="65" y="10" width="170" height="160" rx="8" fill="#10202f" stroke="#00d4ff" stroke-width="2"/>
    <path d="M75 100h40l20 20h50M75 140h70l15-15h60" stroke="#1d7d99" fill="none" stroke-width="2"/>
    <rect x="105" y="30" width="55" height="55" fill="#b9c4ce"/><rect x="117" y="42" width="31" height="31" fill="#384858"/>` +
    repeat(4, i => `<rect x="${176 + i * 12}" y="22" width="7" height="85" fill="#8a5cff"/>`) +
    `<rect x="75" y="22" width="18" height="65" fill="#607486"/><rect x="90" y="115" width="115" height="9" fill="#d5dee6"/><rect x="90" y="150" width="115" height="9" fill="#d5dee6"/><circle cx="212" cy="145" r="12" fill="#f2c14e"/>`,
  RAM: () => `<rect x="35" y="55" width="230" height="65" rx="6" fill="#14663f"/><path d="M35 55l15-18h200l15 18v35H35z" fill="#2b3b55" stroke="#00d4ff" stroke-width="2"/>` +
    label(150, 78, "DDR5", 20) + repeat(28, i => `<rect x="${42 + i * 7.8}" y="120" width="5" height="18" fill="#f2c14e"/>`),
  SSD: () => `<rect x="40" y="65" width="220" height="50" rx="4" fill="#14663f"/><rect x="65" y="72" width="55" height="36" fill="#111925"/><rect x="132" y="72" width="55" height="36" fill="#111925"/><rect x="198" y="78" width="30" height="24" fill="#8a5cff"/><rect x="28" y="72" width="12" height="36" fill="#f2c14e"/><circle cx="252" cy="90" r="5" fill="#b9c4ce"/>` + label(150, 145, "NVMe M.2"),
  HDD: () => `<rect x="85" y="12" width="130" height="156" rx="10" fill="#8796a6"/><circle cx="150" cy="78" r="55" fill="#d5dee6"/><circle cx="150" cy="78" r="14" fill="#5b6a7a"/><path d="M195 145L155 92" stroke="#26364a" stroke-width="9" stroke-linecap="round"/><circle cx="195" cy="145" r="11" fill="#26364a"/>`,
  PSU: () => `<rect x="60" y="30" width="180" height="120" rx="10" fill="#1b2536" stroke="#7fa8bd" stroke-width="2"/>` + fan(125, 90, 48) + label(207, 85, "650W", 14) + label(207, 108, "BRONZE", 9),
  Case: () => `<rect x="90" y="8" width="125" height="160" rx="10" fill="#111c2e" stroke="#00d4ff" stroke-width="3"/><rect x="100" y="20" width="85" height="136" rx="6" fill="#1b3550"/>` +
    fan(125, 50, 18) + fan(125, 90, 18) + fan(125, 130, 18) + `<rect x="150" y="80" width="32" height="16" fill="#8a5cff"/><circle cx="200" cy="30" r="5" fill="#ff3d71"/><path d="M105 168v8M200 168v8" stroke="#7fa8bd" stroke-width="10"/>`,
  Cooling: () => repeat(12, i => `<rect x="95" y="${25 + i * 10}" width="110" height="5" fill="#b9c4ce"/>`) + `<path d="M110 15v155M190 15v155" stroke="#d98c4a" stroke-width="8"/>` + fan(150, 85, 50)
};

function picture(p) {
  const type = p.category === "Storage" ? (p.name.includes("HDD") ? "HDD" : "SSD") : p.category;
  return `<svg class="art" viewBox="0 0 300 180" role="img" aria-label="Illustration of ${p.name}">${art[type]()}</svg>`;
}

let cart = [];
try { cart = JSON.parse(localStorage.getItem("techSickCart")) || []; } catch (e) {}
let category = "All";

const $ = (id) => document.getElementById(id);
const money = (n) => "Rs " + n.toLocaleString("en-PK");

function showCategories() {
  const names = ["All", ...new Set(products.map(p => p.category))];
  $("categories").innerHTML = names
    .map(n => `<button class="${n === category ? "active" : ""}" data-category="${n}">${n}</button>`)
    .join("");
}

function showProducts() {
  const text = $("search").value.trim().toLowerCase();
  const list = products.filter(p =>
    (category === "All" || p.category === category) &&
    (p.name + " " + p.category).toLowerCase().includes(text));

  if ($("sort").value === "low") list.sort((a, b) => a.price - b.price);
  if ($("sort").value === "high") list.sort((a, b) => b.price - a.price);

  const card = p => `
    <article class="card">
      ${picture(p)}
      <h3>${p.name}</h3>
      <ul class="specs">${p.specs.map(x => `<li>${x}</li>`).join("")}</ul>
      <p class="price">${money(p.price)}</p>
      <button class="btn small" data-add="${p.id}">Add to cart</button>
    </article>`;

  $("products").innerHTML = Object.keys(titles).map(key => {
    const items = list.filter(p => p.category === key);
    return items.length ? `<section class="group"><h2>${titles[key]}</h2><div class="grid">${items.map(card).join("")}</div></section>` : "";
  }).join("") || "<p>No parts found.</p>";
}

function showCart() {
  $("cartItems").innerHTML = cart.map((item, i) => {
    const p = products.find(x => x.id === item.id);
    return `<div class="cart-item">
      <span>${p.name} x ${item.qty}<br>${money(p.price * item.qty)}</span>
      <button data-remove="${i}">Remove</button>
    </div>`;
  }).join("") || "<p>Your cart is empty.</p>";

  const total = cart.reduce((sum, i) => sum + products.find(p => p.id === i.id).price * i.qty, 0);
  $("cartTotal").textContent = money(total);
  $("cartCount").textContent = cart.reduce((sum, i) => sum + i.qty, 0);
  try { localStorage.setItem("techSickCart", JSON.stringify(cart)); } catch (e) {}
}

document.addEventListener("click", (e) => {
  const { category: chosen, add, remove } = (e.target.closest("button") || e.target).dataset;
  if (chosen) { category = chosen; showCategories(); showProducts(); }
  if (add) {
    const found = cart.find(i => i.id === Number(add));
    if (found) found.qty++; else cart.push({ id: Number(add), qty: 1 });
    $("cartStatus").textContent = "";
    showCart();
    $("cart").classList.add("open");
  }
  if (remove !== undefined) { cart.splice(Number(remove), 1); showCart(); }
});

$("search").addEventListener("input", showProducts);
$("sort").addEventListener("change", showProducts);
$("cartButton").addEventListener("click", () => $("cart").classList.toggle("open"));
$("closeCart").addEventListener("click", () => $("cart").classList.remove("open"));

$("checkout").addEventListener("click", () => {
  if (!cart.length) { $("cartStatus").textContent = "Add something to your cart first."; return; }
  cart = [];
  showCart();
  $("cartStatus").textContent = "Demo order placed. No real payment was taken.";
});

$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  $("formStatus").textContent = "Thanks! (Demo form: nothing is actually sent.)";
});

showCategories();
showProducts();
showCart();
