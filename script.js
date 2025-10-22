// Sample menu data (30+ items)
const MENU = [
  {id:1, name:'Margherita Pizza', desc:'Classic cheese & tomato', price:299, category:'Pizza', img:'https://images.unsplash.com/photo-1548365328-9b0d3f3d2a1b?q=80&w=800&auto=format&fit=crop'},
  {id:2, name:'Pepperoni Feast', desc:'Spicy pepperoni & cheese', price:349, category:'Pizza', img:'https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=800&auto=format&fit=crop'},
  {id:3, name:'Veggie Burger', desc:'Grilled patty, lettuce & tomato', price:199, category:'Burgers', img:'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop'},
  {id:4, name:'Chicken Burger', desc:'Crispy chicken, special sauce', price:229, category:'Burgers', img:'https://images.unsplash.com/photo-1606756797553-4e2d8f87f4b3?q=80&w=800&auto=format&fit=crop'},
  {id:5, name:'Paneer Butter Masala', desc:'Creamy tomato gravy', price:249, category:'Indian', img:'https://images.unsplash.com/photo-1601924638867-3ec1a6f1bfbf?q=80&w=800&auto=format&fit=crop'},
  {id:6, name:'Butter Naan (2 pcs)', desc:'Soft tandoori naan', price:79, category:'Indian', img:'https://images.unsplash.com/photo-1606756797553-4e2d8f87f4b3?q=80&w=800&auto=format&fit=crop'},
  {id:7, name:'Sushi Platter', desc:'Assorted sushi', price:499, category:'Asian', img:'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop'},
  {id:8, name:'Pad Thai', desc:'Stir-fried rice noodles', price:279, category:'Asian', img:'https://images.unsplash.com/photo-1543353071-087092ec3937?q=80&w=800&auto=format&fit=crop'},
  {id:9, name:'Tandoori Chicken', desc:'Smoky grilled chicken', price:299, category:'Indian', img:'https://images.unsplash.com/photo-1604908177522-040ed6e3cf0d?q=80&w=800&auto=format&fit=crop'},
  {id:10, name:'Chow Mein', desc:'Stir-fried noodles with veggies', price:199, category:'Asian', img:'https://images.unsplash.com/photo-1601050690597-24d8d3cd59ad?q=80&w=800&auto=format&fit=crop'},
  {id:11, name:'Caesar Salad', desc:'Crisp romaine with dressing', price:179, category:'Salads', img:'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop'},
  {id:12, name:'Greek Salad', desc:'Feta, olives, cucumber, tomato', price:199, category:'Salads', img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop'},
  {id:13, name:'French Fries', desc:'Crispy golden fries', price:99, category:'Snacks', img:'https://images.unsplash.com/photo-1550450005-09c9d82d69e8?q=80&w=800&auto=format&fit=crop'},
  {id:14, name:'Nachos', desc:'Cheesy nachos with salsa', price:149, category:'Snacks', img:'https://images.unsplash.com/photo-1604908554073-6b4a0943aa4b?q=80&w=800&auto=format&fit=crop'},
  {id:15, name:'Ice Cream Sundae', desc:'Vanilla ice cream with toppings', price:129, category:'Desserts', img:'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?q=80&w=800&auto=format&fit=crop'},
  {id:16, name:'Chocolate Brownie', desc:'Fudgy chocolate brownie', price:99, category:'Desserts', img:'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop'},
  {id:17, name:'Mango Smoothie', desc:'Fresh mango blended drink', price:149, category:'Beverages', img:'https://images.unsplash.com/photo-1604908554301-39e7e4a7a3b8?q=80&w=800&auto=format&fit=crop'},
  {id:18, name:'Cold Coffee', desc:'Iced coffee with cream', price:129, category:'Beverages', img:'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=800&auto=format&fit=crop'},
  {id:19, name:'Pasta Alfredo', desc:'Creamy white sauce pasta', price:249, category:'Italian', img:'https://images.unsplash.com/photo-1629119173282-01c9f35d7a9f?q=80&w=800&auto=format&fit=crop'},
  {id:20, name:'Pasta Arrabbiata', desc:'Spicy tomato sauce pasta', price:229, category:'Italian', img:'https://images.unsplash.com/photo-1629119182063-51ac3e3da72a?q=80&w=800&auto=format&fit=crop'},
  {id:21, name:'BBQ Wings', desc:'Smoky barbecue chicken wings', price:199, category:'Snacks', img:'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800&auto=format&fit=crop'},
  {id:22, name:'Spring Rolls', desc:'Crispy veggie rolls', price:149, category:'Asian', img:'https://images.unsplash.com/photo-1601050690597-24d8d3cd59ad?q=80&w=800&auto=format&fit=crop'},
  {id:23, name:'Fish Curry', desc:'Spicy coastal curry', price:299, category:'Indian', img:'https://images.unsplash.com/photo-1604908177522-040ed6e3cf0d?q=80&w=800&auto=format&fit=crop'},
  {id:24, name:'Dal Tadka', desc:'Yellow lentils with ghee tadka', price:179, category:'Indian', img:'https://images.unsplash.com/photo-1601924638867-3ec1a6f1bfbf?q=80&w=800&auto=format&fit=crop'},
  {id:25, name:'Ramen Bowl', desc:'Japanese noodle soup', price:349, category:'Asian', img:'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=800&auto=format&fit=crop'},
  {id:26, name:'Chicken Biryani', desc:'Aromatic spiced rice with chicken', price:299, category:'Indian', img:'https://images.unsplash.com/photo-1604908177522-040ed6e3cf0d?q=80&w=800&auto=format&fit=crop'},
  {id:27, name:'Mutton Biryani', desc:'Rich & flavorful mutton rice', price:399, category:'Indian', img:'https://images.unsplash.com/photo-1604908177522-040ed6e3cf0d?q=80&w=800&auto=format&fit=crop'},
  {id:28, name:'Veg Biryani', desc:'Fragrant rice with vegetables', price:249, category:'Indian', img:'https://images.unsplash.com/photo-1604908177522-040ed6e3cf0d?q=80&w=800&auto=format&fit=crop'},
  {id:29, name:'Falafel Wrap', desc:'Chickpea falafel in pita', price:199, category:'Middle Eastern', img:'https://images.unsplash.com/photo-1604908554073-6b4a0943aa4b?q=80&w=800&auto=format&fit=crop'},
  {id:30, name:'Shawarma Roll', desc:'Spiced chicken wrap', price:229, category:'Middle Eastern', img:'https://images.unsplash.com/photo-1604908554301-39e7e4a7a3b8?q=80&w=800&auto=format&fit=crop'}
];

// app state
let state = {cart:{}, filter: null, search:'', sort:'popular'};

// DOM refs
const menuEl = document.getElementById('menu');
const categoriesEl = document.getElementById('categories');
const searchEl = document.getElementById('search');
const sortEl = document.getElementById('sort');
const cartCountEl = document.getElementById('cart-count');
const openCartBtn = document.getElementById('open-cart');
const cartPanelRoot = document.getElementById('cartPanel');

function init(){
    console.log('Initializing app...');
    renderCategories();
    renderMenu(MENU);
    searchEl.addEventListener('input', onSearch);
    sortEl.addEventListener('change', onSort);
    document.getElementById('clear-cart').addEventListener('click', clearCart);
    document.getElementById('checkout').addEventListener('click', doCheckout);
    openCartBtn.addEventListener('click', toggleCartPanel);
    loadCart();
}

function renderCategories(){
  const cats = Array.from(new Set(MENU.map(i=>i.category)));
  categoriesEl.innerHTML = '';
  const all = document.createElement('div'); all.className='chip'; all.textContent='All'; all.onclick=()=>{state.filter=null; renderMenu(filtered())}; categoriesEl.appendChild(all);
  cats.forEach(c=>{
    const d = document.createElement('div'); d.className='chip'; d.textContent=c; d.onclick=()=>{state.filter=c; renderMenu(filtered())}; categoriesEl.appendChild(d);
  })
}

function filtered(){
  let out = MENU.slice();
  if(state.filter) out = out.filter(i=>i.category===state.filter);
  if(state.search) out = out.filter(i=> (i.name+i.desc+i.category).toLowerCase().includes(state.search.toLowerCase()));
  if(state.sort==='price-asc') out.sort((a,b)=>a.price-b.price);
  if(state.sort==='price-desc') out.sort((a,b)=>b.price-a.price);
  return out;
}

function renderMenu(items){
  menuEl.innerHTML='';
  if(items.length===0){ menuEl.innerHTML='<div class="empty">No items match your search.</div>'; return}
  items.forEach(item=>{
    const c = document.createElement('div'); c.className='card';
    c.innerHTML = `
      <img class="food-img" src="${item.img}" alt="${item.name}" />
      <div style="margin-top:10px"><div class="title">${item.name}</div><div class="desc">${item.desc}</div></div>
      <div class="meta"><div class="price">₹${item.price}</div><div class="tag">${item.category}</div></div>
      <div class="add">
        <div class="qty"><button data-op="dec" data-id="${item.id}">−</button><span id="q-${item.id}">1</span><button data-op="inc" data-id="${item.id}">+</button></div>
        <button class="btn primary" data-add="${item.id}">Add</button>
      </div>
    `;
    menuEl.appendChild(c);
  })
  // attach events
  menuEl.querySelectorAll('[data-add]').forEach(b=> b.addEventListener('click', e=>{
    const id = +e.currentTarget.getAttribute('data-add'); const qty = +document.getElementById('q-'+id).textContent || 1; addToCart(id, qty);
  }))
  menuEl.querySelectorAll('[data-op]').forEach(btn=> btn.addEventListener('click', e=>{
    const id = +e.currentTarget.getAttribute('data-id'); const op = e.currentTarget.getAttribute('data-op'); const el = document.getElementById('q-'+id); let q = +el.textContent;
    q = op==='inc'? q+1 : Math.max(1, q-1); el.textContent = q;
  }))
}

function onSearch(e){ state.search = e.target.value; renderMenu(filtered()); }
function onSort(e){ state.sort = e.target.value; renderMenu(filtered()); }

// CART
function addToCart(id, qty=1){
  const item = MENU.find(i=>i.id===id); if(!item) return;
  if(state.cart[id]) state.cart[id].qty += qty; else state.cart[id] = {item, qty};
  saveCart(); flashBadge();
}
function saveCart(){ localStorage.setItem('qb_cart', JSON.stringify(state.cart)); renderCartCount(); }
function loadCart(){ try{ state.cart = JSON.parse(localStorage.getItem('qb_cart')) || {}; }catch{ state.cart = {} } renderCartCount(); }
function renderCartCount(){ const count = Object.values(state.cart).reduce((s,c)=>s+c.qty,0); if(count>0){ cartCountEl.style.display='flex'; cartCountEl.textContent=count; } else cartCountEl.style.display='none'; }
function flashBadge(){ renderCartCount(); openCartPanel(); }

function buildCartPanel(){
  const items = Object.values(state.cart);
  if(items.length===0){ cartPanelRoot.innerHTML = '<div class="cart-panel"><div class="empty">Your cart is empty — add delicious food!</div></div>'; return }
  const subtotal = items.reduce((s,c)=>s + c.item.price*c.qty, 0);
  let html = '<div class="cart-panel"><h3>Your order</h3>';
  items.forEach(c=>{
    html += `<div class="cart-item"><img src="${c.item.img}" alt=""><div style="flex:1"><div style="font-weight:700">${c.item.name}</div><div class="desc">₹${c.item.price} × ${c.qty}</div></div><div style="text-align:right"><div style="font-weight:700">₹${c.item.price*c.qty}</div><div style="margin-top:8px"><button class="btn" data-dec="${c.item.id}">−</button><button class="btn" data-inc="${c.item.id}">+</button><button class="btn" data-rm="${c.item.id}">Remove</button></div></div></div>`;
  })
  html += `<div class="cart-footer"><div><div class="desc">Subtotal</div><div style="font-weight:700">₹${subtotal}</div></div><div><button id="cartCheckout" class="btn primary">Checkout</button></div></div></div>`;
  cartPanelRoot.innerHTML = html;

  // attach cart buttons
  cartPanelRoot.querySelectorAll('[data-inc]').forEach(b=> b.addEventListener('click', e=>{ const id=+e.currentTarget.getAttribute('data-inc'); state.cart[id].qty++; saveCart(); buildCartPanel(); }))
  cartPanelRoot.querySelectorAll('[data-dec]').forEach(b=> b.addEventListener('click', e=>{ const id=+e.currentTarget.getAttribute('data-dec'); state.cart[id].qty = Math.max(0, state.cart[id].qty -1); if(state.cart[id].qty===0) delete state.cart[id]; saveCart(); buildCartPanel(); }))
  cartPanelRoot.querySelectorAll('[data-rm]').forEach(b=> b.addEventListener('click', e=>{ const id=+e.currentTarget.getAttribute('data-rm'); delete state.cart[id]; saveCart(); buildCartPanel(); }))
  const chk = document.getElementById('cartCheckout'); if(chk) chk.addEventListener('click', doCheckout);
}

function toggleCartPanel(){ if(cartPanelRoot.style.display==='none' || !cartPanelRoot.style.display) openCartPanel(); else closeCartPanel(); }
function openCartPanel(){ buildCartPanel(); cartPanelRoot.style.display='block'; }
function closeCartPanel(){ cartPanelRoot.style.display='none'; }

function clearCart(){ state.cart = {}; saveCart(); buildCartPanel(); }

// Initialize when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);

document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('profileDropdown');
    if (dropdown && !e.target.closest('.profile')) {
        dropdown.classList.remove('show');
    }
});

function toggleDropdown(e) {
    e.stopPropagation(); // Prevent immediate close when clicking profile
    const dropdown = document.getElementById('profileDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

function showForm(type){
  closeForm('loginForm');
  closeForm('signupForm');
  document.getElementById(type+'Form').classList.add('show');
}

function closeForm(formId){
  document.getElementById(formId).classList.remove('show');
}

function switchForm(toForm){
  closeForm('loginForm');
  closeForm('signupForm');
  document.getElementById(toForm+'Form').classList.add('show');
}

// Handle Signup
function handleSignup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const password = document.getElementById("signupPassword").value.trim();

  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  const user = { name, email, password };
  localStorage.setItem("qb_user", JSON.stringify(user));

  alert("Signup successful! You can now log in.");
  switchForm('login');
}

// Handle Login
function handleLogin() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    console.log("Login attempt:", { email, password }); // Log input values

    const user = JSON.parse(localStorage.getItem("qb_user"));
    console.log("User from localStorage:", user); // Log retrieved user data

    if (!user) {
        alert("No account found. Please sign up first.");
        return;
    }

    if (user.email === email && user.password === password) {
        console.log("Login successful!"); // Log success
        alert("Welcome back, " + user.name + "!");
        document.querySelector(".username").textContent = user.name;
        closeForm('loginForm');
        document.getElementById('profileDropdown').classList.remove('show');

        // Show logout, hide login/signup
        document.getElementById("loginLink").style.display = "none";
        document.getElementById("signupLink").style.display = "none";
        document.getElementById("logoutLink").style.display = "flex";
    } else {
        console.log("Login failed!"); // Log failure
        alert("Invalid email or password!");
    }
}

// Handle Logout
function handleLogout() {
  localStorage.removeItem("qb_user");
  document.querySelector(".username").textContent = "Guest";

  // Show login/signup, hide logout
  document.getElementById("loginLink").style.display = "flex";
  document.getElementById("signupLink").style.display = "flex";
  document.getElementById("logoutLink").style.display = "none";

  alert("You have been logged out.");
}

// Do Checkout
function doCheckout() {
    const user = JSON.parse(localStorage.getItem("qb_user"));
    if (!user) {
        alert("You must be logged in to checkout.");
        return;
    }

    const items = Object.values(state.cart);
    if (items.length === 0) {
        alert('Your cart is empty. Add some food first!');
        return;
    }

    const subtotal = items.reduce((s, c) => s + c.item.price * c.qty, 0);
    const discount = subtotal >= 399 ? Math.round(subtotal * 0.10) : 0;
    const total = subtotal - discount + 40; // flat delivery

    alert(`Order summary:\nItems: ${items.length}\nSubtotal: ₹${subtotal}\nDiscount: ₹${discount}\nDelivery: ₹40\nTotal: ₹${total}\n\n(This is a demo checkout. No real payment is taken.)`);
    // reset cart for demo
    state.cart = {};
    saveCart();
    renderCartCount();
    closeCartPanel();
}

// (Optional) Keep user logged in after reload
document.addEventListener("DOMContentLoaded", () => {
  const user = JSON.parse(localStorage.getItem("qb_user"));
  if (user) {
    document.querySelector(".username").textContent = user.name;
  }
});

