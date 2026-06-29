
/* =========================================================
   DONNÉES PRODUITS
========================================================= */
const PRODUCTS = [
  {id:1,  name:"iPhone 13 Simple 256Go",            cat:"Téléphones", image:"iphone13.jpg", price:350000, old:400000, rating:4.8, reviews:312, tag:"promo"},
  {id:2,  name:"N°5 Chanel",            cat:"Parfum",image:"chanelP.jpg" , price:25000, old:0,      rating:4.7, reviews:201, tag:"new"},
   {id:3,  name:"Culotte DIOR",                  cat:"Sous-vêtement",image:"dessous Dior.jpg" , price:5000, old:0, rating:4.4, reviews:128, tag:""},
        {id:4,  name:"Harouf",                     cat:"Parfum",image:"harouf.jpg" , price:12000, old:0,      rating:4.3, reviews:96,  tag:""},
             {id:5,  name:"Jack Daniel",              cat:"Alcool",   image:"jackD.jpg"   , price:13500,  old:0,  rating:4.5, reviews:184, tag:""},
           {id:6,  name:"Pack de jus",         cat:"Jus", image:"jus.jpg"   , price:4000,  old:0,      rating:4.6, reviews:142, tag:""},
         {id:7,  name:"Oreo",           cat:"Aliment",  image:"oreo.jpg"    , price:3500,  old:0,      rating:4.2, reviews:67,  tag:"new"},
     {id:8,  name:"Pain",              cat:"Aliment",image:"pain.jpg", price:100,  old:0,  rating:4.5, reviews:159, tag:"new"},
  {id:9,  name:"Remole",                cat:"Vin",image:"remole.jpg", price:10000,  old:0,      rating:4.4, reviews:88,  tag:""},
  {id:10, name:"Red Label",                 cat:"Alcool",image:"redlabel.jpg", price:13000,  old:0,  rating:4.3, reviews:74,  tag:""},
  {id:11, name:"Pomme",      cat:"fruit",    image:"pomme.jpg", price:250,  old:0,      rating:4.1, reviews:53,  tag:""},
           {id:12, name:"Ensemble robe",           cat:"Vêtement",     image:"robe.jpg", price:21000,  old:26000,  rating:4.6, reviews:121, tag:"promo"},
        {id:13, name:"jacket",                cat:"Vêtement",     image:"PULL.jpg", price:5500,  old:0,      rating:4.4, reviews:99,  tag:""},
  {id:14, name:"Ensemble sous-vêtement pour femme",                 cat:"Sous-vêtement",     image:"sousvetement.jpg", price:5000,  old:0,      rating:4.0, reviews:41,  tag:"new"},
          {id:15, name:"Abonnement snap+",         cat:"Abonnement",       image:"snap+abonnement.jpg", price:2500,  old:5000,  rating:4.5, reviews:113, tag:"promo"},
       {id:16, name:"Sauvage Dior",             cat:"Parfum",       image:"sauvageD.jpg", price:35000,  old:0,      rating:4.3, reviews:87,  tag:""},
       {id:17, name:"Pantalon prada",        cat:"Vêtement",       image:"pantalonprada.jpg", price:16000,  old:20000,  rating:4.2, reviews:59,  tag:"promo"},
     {id:18, name:"Palette d'oeuf",               cat:"Aliment",     image:"Palettedoeuf.jpg", price:3500, old:0, rating:4.6, reviews:77,  tag:""},
    {id:19, name:"Nike Kobe 6 Protro",               cat:"Chaussure",     image:"IMG-20260619-WA0215.jpg", price:66500, old:0, rating:4.6, reviews:77,  tag:""},
      {id:20, name:"Nike Kobe 5",               cat:"Chaussure",     image:"IMG-20260619-WA0217.jpg", price:56500, old:0, rating:4.6, reviews:77,  tag:""},
        {id:21, name:"Nike Lebron 21",               cat:"Chaussure",     image:"IMG-20260619-WA0219.jpg", price:56500, old:0, rating:4.6, reviews:77,  tag:""},
         {id:22, name:"Miss Dior",               cat:"Parfum",     image:"parfummissdior.jpg", price:"39000", old:0, rating:4.6, reviews:77,  tag:""},
     {id:23, name:"Aire force blanche",               cat:"Chaussure",     image:"AireforceB.jpg", price:13500, old:0, rating:4.6, reviews:77,  tag:""},
    {id:24, name:"11 pro S",               cat:"Téléphones",     image:"11pro.jpg", price:100000, old:0, rating:4.6, reviews:77,  tag:""},
  {id:25, name:"Evoluderm produit",               cat:"Cosmetic",     image:"Evoluderm.jpg", price:6500, old:0, rating:4.6, reviews:77,  tag:""},
  {id:26, name:"Chips lay's",               cat:"Aliment",     image:"lay's.jpg", price:500, old:0, rating:4.6, reviews:77,  tag:""},
  {id:27, name:"Nivea paumade",               cat:"Cosmetic",     image:"nivea.jpg", price:5500, old:0, rating:2.4, reviews:77,  tag:""},
  {id:28, name:"Led",               cat:"Accessoire",     image:"led.jpg", price:4500, old:0, rating:4.6, reviews:77,  tag:""},
  {id:29, name:"Savon Dove",               cat:"Cosmetic",     image:"dove.jpg", price:2500, old:0, rating:4.6, reviews:77,  tag:""},
];

const CATEGORIES = ["Tous","Promos","Téléphones","Aliment","Parfum","Vêtement","Jus","Vin","fruit","Alcool","Abonnement","Sous-vêtement", "Aliment", "Chaussure","Cosmetic"];

/* =========================================================
   ÉTAT (en mémoire — pas de localStorage)
========================================================= */
let state = {
  cart: {},          // {productId: qty}
  favorites: new Set(),
  activeCat: "Tous",
  searchTerm: ""
};

const fmt = n => n.toLocaleString('fr-FR') + " FCFA";

/* =========================================================
   RENDU CATALOGUE
========================================================= */
function renderCatNav(){
  const nav = document.getElementById('catNav');
  nav.innerHTML = CATEGORIES.map(c =>
    `<button class="cat-chip ${c===state.activeCat?'active':''}" onclick="filterCategory('${c}')">${c}</button>`
  ).join('');
}

function getFilteredProducts(){
  return PRODUCTS.filter(p => {
    const matchCat = state.activeCat === "Tous"
      ? true
      : state.activeCat === "Promos"
        ? p.tag === "promo"
        : p.cat === state.activeCat;
    const matchSearch = state.searchTerm === "" ||
      p.name.toLowerCase().includes(state.searchTerm.toLowerCase()) ||
      p.cat.toLowerCase().includes(state.searchTerm.toLowerCase());
    return matchCat && matchSearch;
  });
}

function renderProducts(){
  const grid = document.getElementById('productGrid');
  const list = getFilteredProducts();
  document.getElementById('resultCount').textContent = `${list.length} résultat${list.length>1?'s':''}`;

  if(list.length === 0){
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:50px;color:var(--text-dim)">
      <div style="font-size:40px;margin-bottom:10px">🔍</div>
      Aucun produit ne correspond à votre recherche.
    </div>`;
    return;
  }

  grid.innerHTML = list.map(p => {
    const isFav = state.favorites.has(p.id);
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5-Math.round(p.rating));
    return `
    <div class="card">
      <div class="card-img" onclick="quickView(${p.id})">
        ${p.tag === 'promo' ? '<span class="tag promo">PROMO</span>' : ''}
        ${p.tag === 'new' ? '<span class="tag new">NOUVEAU</span>' : ''}
        <button class="card-fav ${isFav?'active':''}" onclick="event.stopPropagation();toggleFav(${p.id})">♥</button>
        ${p.image ? `<img src="${p.image}" alt="${p.name}" style="width: 400px; height: 400px;">` : `<span style="font-size:54px">${p.image}</span>`}
      </div>
      <div class="card-body">
        <div class="card-cat">${p.cat}</div>
        <div class="card-title">${p.name}</div>
        <div class="card-rating">${stars} <span class="count">(${p.reviews})</span></div>
        <div class="card-price-row">
          <span class="card-price">${fmt(p.price)}</span>
          ${p.old ? `<span class="card-old-price">${fmt(p.old)}</span>` : ''}
        </div>
        <button class="card-add" id="addBtn-${p.id}" onclick="addToCart(${p.id})">Ajouter au panier</button>
      </div>
    </div>`;
  }).join('');
}

function filterCategory(cat){
  state.activeCat = cat;
  renderCatNav();
  renderProducts();
  document.getElementById('catalogue').scrollIntoView({behavior:'smooth', block:'start'});
}

function onSearch(val){
  state.searchTerm = val;
  renderProducts();
}

function quickView(id){
  const p = PRODUCTS.find(x=>x.id===id);
  showToast(`${p.emoji} ${p.name} — ${fmt(p.price)}`);
}

/* =========================================================
   FAVORIS
========================================================= */
function toggleFav(id){
  if(state.favorites.has(id)){
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
    showToast("Ajouté à vos favoris ♥");
  }
  renderProducts();
  updateFavBadge();
}
function updateFavBadge(){
  const badge = document.getElementById('favBadge');
  const n = state.favorites.size;
  badge.style.display = n>0 ? 'flex' : 'none';
  badge.textContent = n;
}
function toggleFavView(){
  if(state.favorites.size === 0){
    showToast("Aucun favoris trouvé");
    return;
  }
  state.activeCat = "Tous";
  state.searchTerm = "";
  document.getElementById('searchInput').value = "";
  renderCatNav();
  const grid = document.getElementById('productGrid');
  const favs = PRODUCTS.filter(p=>state.favorites.has(p.id));
  document.getElementById('resultCount').textContent = `${favs.length} favori${favs.length>1?'s':''}`;
  grid.innerHTML = favs.map(p => `
    <div class="card">
      <div class="card-img" onclick="quickView(${p.id})">
        <button class="card-fav active" onclick="event.stopPropagation();toggleFav(${p.id});toggleFavView()">♥</button>
        <span style="font-size:54px"> ${p.image ? `<img src="${p.image}" alt="${p.name}" style="width: 400px; height: 400px;">` : `<span style="font-size:54px">${p.image}</span>`}</span>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.cat}</div>
        <div class="card-title">${p.name}</div>
        <div class="card-price-row"><span class="card-price">${fmt(p.price)}</span></div>
        <button class="card-add" onclick="addToCart(${p.id})">Ajouter au panier</button>
      </div>
    </div>`).join('');
  document.getElementById('catalogue').scrollIntoView({behavior:'smooth'});
}

/* =========================================================
   PANIER
========================================================= */
function addToCart(id){
  state.cart[id] = (state.cart[id] || 0) + 1;
  updateCartBadge();
  renderCartDrawer();
  const btn = document.getElementById(`addBtn-${id}`);
  if(btn){
    const original = btn.textContent;
    btn.textContent = "✓ Ajouté";
    btn.classList.add('added');
    setTimeout(()=>{ btn.textContent = original; btn.classList.remove('added'); }, 1200);
  }
  const p = PRODUCTS.find(x=>x.id===id);
  showToast(`${p.name} ajouté au panier`);
}

function changeQty(id, delta){
  state.cart[id] = (state.cart[id]||0) + delta;
  if(state.cart[id] <= 0) delete state.cart[id];
  updateCartBadge();
  renderCartDrawer();
}

function removeFromCart(id){
  delete state.cart[id];
  updateCartBadge();
  renderCartDrawer();
}

function cartCount(){
  return Object.values(state.cart).reduce((a,b)=>a+b,0);
}
function cartSubtotal(){
  return Object.entries(state.cart).reduce((sum,[id,qty])=>{
    const p = PRODUCTS.find(x=>x.id===Number(id));
    return sum + (p ? p.price*qty : 0);
  },0);
}

function updateCartBadge(){
  const badge = document.getElementById('cartBadge');
  const n = cartCount();
  badge.style.display = n>0 ? 'flex' : 'none';
  badge.textContent = n;
}

function renderCartDrawer(){
  const body = document.getElementById('cartBody');
  const foot = document.getElementById('cartFoot');
  const ids = Object.keys(state.cart);

  if(ids.length === 0){
    body.innerHTML = `<div class="cart-empty"><div class="em">🛒</div>Votre panier est vide.<br>Découvrez nos produits !</div>`;
    foot.style.display = 'none';
    return;
  }

  body.innerHTML = ids.map(id=>{
    const p = PRODUCTS.find(x=>x.id===Number(id));
    const qty = state.cart[id];
    return `
    <div class="cart-item">
      <div class="ci-img"> ${p.image ? `<img src="${p.image}" alt="${p.name}" style="width: 100px; height: 100px;">` : `<span style="font-size:54px">${p.image}</span>`}
      </div>
      <div class="ci-info">
        <div class="ci-title">${p.name}</div>
        <div class="ci-price">${fmt(p.price)}</div>
        <div class="ci-qty">
          <button onclick="changeQty(${p.id},-1)">−</button>
          <span>${qty}</span>
          <button onclick="changeQty(${p.id},1)">+</button>
          <button class="ci-remove" onclick="removeFromCart(${p.id})">Supprimer</button>
        </div>
      </div>
    </div>`;
  }).join('');

  const subtotal = cartSubtotal();
  const shipping = subtotal >= 15000 || subtotal === 1000? 10000 : 2000;
  foot.style.display = 'block';
  document.getElementById('cartSubtotal').textContent = fmt(subtotal);
  document.getElementById('cartShipping').textContent = shipping === 0 ? 'Offerte' : fmt(shipping);
  document.getElementById('cartTotal').textContent = fmt(subtotal + shipping);
}

function openCart(){
  renderCartDrawer();
  document.getElementById('cartDrawer').classList.add('active');
  document.getElementById('overlay').classList.add('active');
}
function closeCart(){
  document.getElementById('cartDrawer').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
}

/* =========================================================
   LOGIN MODAL
========================================================= */
function openLogin(){ document.getElementById('loginModal').classList.add('active'); }
function closeLogin(){ document.getElementById('loginModal').classList.remove('active'); }
function showLogin(){
  document.getElementById('registerBox').style.display='none';
  document.getElementById('loginBox').style.display='block';
}
function showRegister(){
  document.getElementById('loginBox').style.display='none';
  document.getElementById('registerBox').style.display='block';
}
function fakeAuth(verb){
  closeLogin();
  showToast(`Vous êtes maintenant ${verb} 👋`);
}

/* =========================================================
   CHECKOUT
========================================================= */
let selectedPay = 'mtn';
function selectPay(method, btn){
  selectedPay = method;
  document.querySelectorAll('.pay-opt').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
}

function openCheckout(){
  if(cartCount() === 0){
    showToast("Votre panier est vide");
    return;
  }
  const subtotal = cartSubtotal();
  const shipping = subtotal >= 50000 ? 0 : 2000;
  document.getElementById('checkoutSummary').innerHTML = `
    <div class="row"><span>${cartCount()} article(s)</span><span>${fmt(subtotal)}</span></div>
    <div class="row"><span>Livraison</span><span>${shipping===0?'Offerte':fmt(shipping)}</span></div>
    <div class="row tot"><span>Total à payer</span><span>${fmt(subtotal+shipping)}</span></div>
  `;
  closeCart();
  document.getElementById('checkoutModal').classList.add('active');
}
function closeCheckout(){ document.getElementById('checkoutModal').classList.remove('active'); }

function confirmOrder(){
  const name = document.getElementById('ckName').value.trim();
  const phone = document.getElementById('ckPhone').value.trim();
  const address = document.getElementById('ckAddress').value.trim();
  if(!name || !phone || !address){
    showToast("Merci de remplir tous les champs");
    return;
  }
  const orderNum = 'ZM-' + Math.floor(100000 + Math.random()*900000);
  document.getElementById('orderNumber').textContent = orderNum;
  closeCheckout();
  document.getElementById('successModal').classList.add('active');

  // reset état
  state.cart = {};
  updateCartBadge();
  ['ckName','ckPhone','ckAddress'].forEach(id=>document.getElementById(id).value='');
}
function closeSuccess(){ document.getElementById('successModal').classList.remove('active'); }

/* =========================================================
   OVERLAY GLOBAL (clic à l'extérieur)
========================================================= */
function closeAllOverlays(){ closeCart(); }
document.getElementById('loginModal').addEventListener('click', e=>{ if(e.target.id==='loginModal') closeLogin(); });
document.getElementById('checkoutModal').addEventListener('click', e=>{ if(e.target.id==='checkoutModal') closeCheckout(); });
document.getElementById('successModal').addEventListener('click', e=>{ if(e.target.id==='successModal') closeSuccess(); });

/* =========================================================
   TOAST
========================================================= */
let toastTimer;
function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2400);
}

function scrollToTop(){ window.scrollTo({top:0, behavior:'smooth'}); }

/* =========================================================
   INIT
========================================================= */
function init(){
  renderCatNav();
  renderProducts();
  document.getElementById('statProducts').textContent = PRODUCTS.length + '+';
  updateCartBadge();
  updateFavBadge();
}
init();
