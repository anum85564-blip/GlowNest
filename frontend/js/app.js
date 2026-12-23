const API = "/api";
const money = n => `Rs. ${Number(n || 0).toLocaleString("en-PK")}`;
const getCart = () => JSON.parse(localStorage.getItem("glownest_cart") || "[]");
const saveCart = cart => { localStorage.setItem("glownest_cart", JSON.stringify(cart)); updateCartCount(); };
function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(el => el.textContent = count);
}
function addToCart(product) {
  const cart = getCart();
  const existing = cart.find(item => item._id === product._id);
  if (existing) existing.quantity += 1;
  else cart.push({ _id: product._id, name: product.name, price: product.salePrice ?? product.price, image: product.image, quantity: 1 });
  saveCart(cart);
  alert(`${product.name} added to your bag.`);
}
function header(active="") {
 return `<div class="top-ribbon"><span>✧ Complimentary delivery on orders over Rs. 5,000</span><span>Thoughtful beauty. Everyday glow.</span><span>Need help? <a href="/contact.html">Contact us</a></span></div>
 <header class="glownest-header"><div class="nav-shell"><button class="mobile-menu" onclick="document.getElementById('mobileNav').classList.toggle('hidden')" aria-label="Toggle menu">☰</button>
 <a href="/" class="brand-lockup" aria-label="GlowNest home"><span class="brand-mark">✿</span><span class="brand-name">GlowNest<small>BEAUTY · CARE · SELF-LOVE</small></span></a>
 <nav class="desktop-nav"><a href="/" class="${active==='home'?'active':''}">Home</a><a href="/shop.html">Shop <span>⌄</span></a><div class="nav-dropdown"><a href="/shop.html">Categories <span>⌄</span></a><div class="dropdown-panel"><a href="/category.html?name=Skin%20Care">Skin care</a><a href="/category.html?name=Hair%20Care">Hair care</a><a href="/category.html?name=Body%20Care">Body care</a><a href="/category.html?name=Makeup">Makeup</a><a href="/category.html?name=Fragrances">Fragrances</a><a href="/category.html?name=Accessories">Accessories</a></div></div><a href="/shop.html?sort=new">New arrivals</a><a href="/shop.html">Best sellers</a><a href="/contact.html">Our story</a></nav>
 <div class="nav-actions"><a class="nav-icon" href="/login.html" title="Account">♙ <small>Account</small></a><a class="nav-icon bag-link" href="/cart.html" title="Shopping bag">♡ <small>Bag <b data-cart-count>0</b></small></a></div></div>
 <nav id="mobileNav" class="mobile-nav hidden"><a href="/">Home</a><a href="/shop.html">Shop all</a><a href="/category.html?name=Skin%20Care">Skin care</a><a href="/category.html?name=Hair%20Care">Hair care</a><a href="/category.html?name=Body%20Care">Body care</a><a href="/category.html?name=Makeup">Makeup</a><a href="/category.html?name=Fragrances">Fragrances</a><a href="/category.html?name=Accessories">Accessories</a></nav></header>`;
}
function footer() {
 return `<footer class="bg-[#292522] text-white mt-20"><div class="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-4 gap-10">
 <div><div class="serif text-3xl tracking-widest">glownest.</div><p class="text-white/60 text-sm mt-4 leading-7">Everyday essentials for your feel-good rituals. Thoughtfully chosen, simply beautiful.</p></div>
 <div><h4 class="text-xs tracking-widest uppercase mb-4">Explore</h4><div class="grid gap-3 text-sm text-white/65"><a href="/shop.html">Shop all</a><a href="/category.html?name=Skin%20Care">Skin care</a><a href="/category.html?name=Hair%20Care">Hair care</a></div></div>
 <div><h4 class="text-xs tracking-widest uppercase mb-4">Help</h4><div class="grid gap-3 text-sm text-white/65"><a href="/contact.html">Contact us</a><a href="/cart.html">Your bag</a><a href="/login.html">My account</a></div></div>
 <div><h4 class="text-xs tracking-widest uppercase mb-4">Stay in the loop</h4><p class="text-sm text-white/65 mb-3">New arrivals and little notes of self-care.</p><form onsubmit="event.preventDefault();alert('Thank you for subscribing!')"><input required type="email" placeholder="Your email address" class="w-full bg-transparent border-b border-white/40 py-3 text-sm"><button class="mt-4 text-xs tracking-widest uppercase">Subscribe →</button></form></div>
 </div><div class="border-t border-white/15 py-5 text-center text-[10px] tracking-widest text-white/50">© 2026 GLOWNEST. DEMO STORE — MADE FOR LEARNING.</div></footer>`;
}
async function fetchProducts(params="") {
 const res = await fetch(`${API}/products${params}`);
 if (!res.ok) throw new Error("Unable to load products");
 return res.json();
}
function productCard(p) {
 const price = p.salePrice ?? p.price;
 const discount = p.salePrice ? Math.round((1 - p.salePrice/p.price)*100) : 0;
 return `<article class="product-card"><a href="/product.html?id=${p._id}"><div class="image-wrap relative aspect-[4/5]"><img class="w-full h-full object-cover" src="${p.image}" alt="${p.name}" loading="lazy">${discount?`<span class="absolute top-3 left-3 bg-white px-3 py-1 text-[10px] tracking-widest">${discount}% OFF</span>`:""}</div><div class="pt-4"><p class="text-[9px] tracking-[.18em] uppercase text-[#a96868]">${p.category}</p><h3 class="serif text-lg mt-1">${p.name}</h3><p class="product-purpose">${p.description}</p><div class="flex gap-3 mt-2 text-sm"><span>${money(price)}</span>${p.salePrice?`<span class="text-gray-400 line-through">${money(p.price)}</span>`:""}</div></div></a><button class="mt-4 w-full border border-[#d8cec4] py-3 text-[10px] tracking-widest uppercase hover:bg-[#292522] hover:text-white" onclick='addToCart(${JSON.stringify(p).replace(/'/g,"&#39;")})'>Add to bag</button></article>`;
}
document.addEventListener("DOMContentLoaded", updateCartCount);
