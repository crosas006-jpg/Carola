/* ============================================================
   Carola App · Pan & Café
   Todo corre en el navegador. Los datos se guardan en localStorage.
   ============================================================ */

/* ---------- Configuración fácil de editar ---------- */
const CONFIG = {
  moneda: "$",
  puntosPorPesos: 10,        // 1 punto por cada $10
  puntosCanje: 300,          // puntos necesarios para canjear
  descuentoCanje: 65,        // descuento por canje
  cupones: { CAROLA50: { monto: 50, minimo: 150 } },
  horario: "Consulta el horario de tu sucursal en el Instagram de Carola (@carola.pancafe).",
  costoEnvio: 0
};

/* ---------- Datos: menú ---------- */
const PRODUCTOS = [
  { id: "latte-helado", nombre: "Latte helado", cat: "Bebidas", precio: 65, img: "latte-helado", desc: "Espresso con leche fría y hielo. Refrescante y suave.", tags: ["Vegetariano"] },
  { id: "cafe-carola", nombre: "Café Carola", cat: "Bebidas", precio: 55, img: "cafe-carola", desc: "Nuestra mezcla de la casa, tostado medio y caliente.", tags: ["Vegano"] },
  { id: "chai-latte", nombre: "Chai latte", cat: "Bebidas", precio: 60, img: "chai-latte", desc: "Té especiado con leche vaporizada y canela.", tags: ["Vegetariano"] },
  { id: "capuchino", nombre: "Capuchino", cat: "Bebidas", precio: 58, img: "capuchino", desc: "Espresso con espuma de leche cremosa.", tags: ["Vegetariano"] },
  { id: "cuernito", nombre: "Cuernito", cat: "Panadería", precio: 45, img: "cuernito", desc: "Horneado cada mañana, hojaldrado y con mantequilla.", tags: ["Vegetariano"] },
  { id: "croissant-almendra", nombre: "Croissant de almendra", cat: "Panadería", precio: 48, img: "croissant-almendra", desc: "Relleno de crema de almendra y almendra fileteada.", tags: ["Vegetariano"] },
  { id: "concha", nombre: "Concha", cat: "Panadería", precio: 32, img: "concha", desc: "Pan dulce tradicional con cubierta de vainilla.", tags: ["Vegetariano"] },
  { id: "pan-de-elote", nombre: "Pan de elote", cat: "Panadería", precio: 42, img: "pan-de-elote", desc: "Esponjoso, ligeramente dulce y con elote natural.", tags: ["Vegetariano"] },
  { id: "enchiladas-suizas", nombre: "Enchiladas suizas", cat: "Desayunos", precio: 145, img: "enchiladas-suizas", desc: "Tortillas rellenas, salsa verde y queso gratinado.", tags: [] },
  { id: "chilaquiles", nombre: "Chilaquiles con huevo", cat: "Desayunos", precio: 120, img: "chilaquiles", desc: "Totopos en salsa verde o roja con huevo al gusto.", tags: ["Vegetariano"] },
  { id: "hot-cakes", nombre: "Hot cakes de la casa", cat: "Desayunos", precio: 105, img: "hot-cakes", desc: "Tres hot cakes con mantequilla, miel y fruta.", tags: ["Vegetariano"] },
  { id: "bowl-fruta", nombre: "Bowl de fruta y granola", cat: "Desayunos", precio: 95, img: "bowl-fruta", desc: "Fruta de temporada, yogurt y granola sin gluten.", tags: ["Sin gluten", "Vegetariano"] },
  { id: "sandwich", nombre: "Sándwich de la casa", cat: "Desayunos", precio: 110, img: "sandwich", desc: "Pan de masa madre, jamón, queso y verduras frescas.", tags: [] }
];
const CATEGORIAS = ["Todo", "Bebidas", "Panadería", "Desayunos"];

/* ---------- Datos: recetas ---------- */
const RECETAS = [
  {
    id: "r-latte", nombre: "Latte helado casero", img: "latte-helado", tiempo: "5 min", dificultad: "Fácil", porciones: 1,
    ingredientes: [
      { n: "Espresso o café fuerte", c: 60, u: "ml" }, { n: "Leche fría", c: 180, u: "ml" },
      { n: "Hielo", c: 1, u: "taza" }, { n: "Jarabe o azúcar", c: 1, u: "cda" }
    ],
    pasos: ["Prepara el espresso o un café bien concentrado y déjalo enfriar 2 minutos.", "Disuelve el azúcar o el jarabe en el café aún tibio.", "Llena un vaso alto con hielo y vierte la leche fría.", "Agrega el café poco a poco para que se formen capas y sirve de inmediato."],
    tip: "Haz cubos de hielo con café sobrante para que no se diluya."
  },
  {
    id: "r-chai", nombre: "Chai latte especiado", img: "chai-latte", tiempo: "15 min", dificultad: "Fácil", porciones: 2,
    ingredientes: [
      { n: "Agua", c: 200, u: "ml" }, { n: "Leche", c: 300, u: "ml" }, { n: "Té negro (bolsitas)", c: 2, u: "pza" },
      { n: "Canela en raja", c: 1, u: "pza" }, { n: "Clavo de olor", c: 3, u: "pza" }, { n: "Jengibre fresco", c: 2, u: "rebanadas" }, { n: "Miel", c: 2, u: "cdas" }
    ],
    pasos: ["Hierve el agua con la canela, el clavo y el jengibre por 5 minutos.", "Apaga el fuego, agrega el té y deja reposar 4 minutos.", "Calienta la leche aparte sin dejar que hierva.", "Cuela las especias, mezcla el té con la leche y endulza con miel."],
    tip: "Para versión helada, deja enfriar el té y sirve con hielo."
  },
  {
    id: "r-chilaquiles", nombre: "Chilaquiles verdes con huevo", img: "chilaquiles", tiempo: "25 min", dificultad: "Media", porciones: 2,
    ingredientes: [
      { n: "Tomates verdes", c: 6, u: "pza" }, { n: "Chile serrano", c: 2, u: "pza" }, { n: "Cilantro", c: 1, u: "puño" },
      { n: "Totopos", c: 150, u: "g" }, { n: "Huevos", c: 2, u: "pza" }, { n: "Crema", c: 3, u: "cdas" }, { n: "Queso fresco", c: 60, u: "g" }
    ],
    pasos: ["Hierve los tomates y los chiles 8 minutos y licúalos con el cilantro y sal.", "Calienta la salsa en un sartén 3 minutos.", "Agrega los totopos y mezcla 1 minuto, solo para que se bañen.", "Sirve con el huevo estrellado, crema y queso desmoronado."],
    tip: "Si los quieres más crujientes, agrega los totopos justo al servir."
  },
  {
    id: "r-hotcakes", nombre: "Hot cakes esponjosos", img: "hot-cakes", tiempo: "20 min", dificultad: "Fácil", porciones: 3,
    ingredientes: [
      { n: "Harina", c: 200, u: "g" }, { n: "Polvo para hornear", c: 2, u: "cdtas" }, { n: "Azúcar", c: 2, u: "cdas" },
      { n: "Leche", c: 250, u: "ml" }, { n: "Huevo", c: 1, u: "pza" }, { n: "Mantequilla derretida", c: 30, u: "g" }
    ],
    pasos: ["Mezcla los ingredientes secos en un tazón.", "En otro, bate la leche, el huevo y la mantequilla derretida.", "Une ambas mezclas sin batir de más; los grumos pequeños están bien.", "Cocina porciones de 1/4 de taza en sartén a fuego medio hasta ver burbujas, voltea y dora."],
    tip: "Deja reposar la masa 5 minutos para que queden más altos."
  },
  {
    id: "r-enchiladas", nombre: "Enchiladas suizas", img: "enchiladas-suizas", tiempo: "40 min", dificultad: "Media", porciones: 4,
    ingredientes: [
      { n: "Tortillas de maíz", c: 12, u: "pza" }, { n: "Pollo cocido deshebrado", c: 300, u: "g" }, { n: "Tomates verdes", c: 500, u: "g" },
      { n: "Crema", c: 150, u: "ml" }, { n: "Queso Chihuahua o Oaxaca", c: 200, u: "g" }, { n: "Cebolla", c: 0.5, u: "pza" }
    ],
    pasos: ["Hierve los tomates, licúalos con la crema, un poco de cebolla y sal.", "Pasa las tortillas por aceite caliente, solo unos segundos.", "Rellénalas con pollo, enróllalas y acomódalas en un refractario.", "Báñalas con la salsa, cubre con queso y gratina 10 minutos a 200 °C."],
    tip: "Añade un poco del caldo del pollo a la salsa si queda muy espesa."
  },
  {
    id: "r-bowl", nombre: "Bowl de fruta con granola", img: "bowl-fruta", tiempo: "10 min", dificultad: "Fácil", porciones: 1,
    ingredientes: [
      { n: "Yogurt natural", c: 150, u: "g" }, { n: "Fruta picada de temporada", c: 1, u: "taza" },
      { n: "Granola sin gluten", c: 3, u: "cdas" }, { n: "Miel o agave", c: 1, u: "cdta" }
    ],
    pasos: ["Sirve el yogurt en un tazón.", "Acomoda la fruta picada encima.", "Agrega la granola justo antes de comer para que no se humedezca.", "Termina con un hilo de miel."],
    tip: "Revisa que la granola diga “sin gluten” en la etiqueta."
  }
];

/* ---------- Estado ---------- */
const store = {
  get(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const state = {
  cart: store.get("carola_cart", {}),        // { idProducto: cantidad }
  points: store.get("carola_points", 0),
  orders: store.get("carola_orders", []),
  filter: "Todo",
  query: "",
  coupon: null,                              // { codigo, monto }
  usePoints: false
};

/* ---------- Utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const money = n => CONFIG.moneda + Math.round(n).toLocaleString("es-MX");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
const prod = id => PRODUCTOS.find(p => p.id === id);
const imgSrc = n => `images/${n}.svg`;

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => t.classList.remove("show"), 2200);
}
function save() {
  store.set("carola_cart", state.cart);
  store.set("carola_points", state.points);
  store.set("carola_orders", state.orders);
}

/* ---------- Menú ---------- */
function renderFilters() {
  $("#filters").innerHTML = CATEGORIAS.map(c =>
    `<button class="chip ${c === state.filter ? "active" : ""}" data-cat="${c}" role="tab" aria-selected="${c === state.filter}">${c}</button>`).join("");
}
function renderMenu() {
  const q = norm(state.query);
  const list = PRODUCTOS.filter(p =>
    (state.filter === "Todo" || p.cat === state.filter) &&
    (!q || norm(p.nombre + " " + p.desc + " " + p.cat + " " + p.tags.join(" ")).includes(q)));
  $("#menuGrid").innerHTML = list.map(p => `
    <article class="card">
      <img src="${imgSrc(p.img)}" alt="${esc(p.nombre)}" loading="lazy" />
      <div class="card-body">
        <div class="tags">${p.tags.map(t => `<span class="tag ${t === "Sin gluten" ? "green" : ""}">${t}</span>`).join("")}</div>
        <h3>${esc(p.nombre)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="card-foot">
          <span class="price">${money(p.precio)}</span>
          <button class="add-btn" data-add="${p.id}" aria-label="Agregar ${esc(p.nombre)} al pedido">+</button>
        </div>
      </div>
    </article>`).join("");
  $("#menuEmpty").hidden = list.length > 0;
}

/* ---------- Carrito ---------- */
function cartCount() { return Object.values(state.cart).reduce((a, b) => a + b, 0); }
function subtotal() { return Object.entries(state.cart).reduce((s, [id, q]) => s + prod(id).precio * q, 0); }
function discounts() {
  const sub = subtotal();
  let d = 0;
  if (state.coupon) d += state.coupon.monto;
  if (state.usePoints) d += CONFIG.descuentoCanje;
  return Math.min(d, sub);
}
function total() { return Math.max(0, subtotal() - discounts() + (cartCount() ? CONFIG.costoEnvio : 0)); }

function addToCart(id) {
  state.cart[id] = (state.cart[id] || 0) + 1;
  save(); renderCart();
  toast(`${prod(id).nombre} agregado a tu pedido`);
}
function changeQty(id, delta) {
  state.cart[id] = (state.cart[id] || 0) + delta;
  if (state.cart[id] <= 0) delete state.cart[id];
  save(); renderCart();
}
function renderCart() {
  $("#cartCount").textContent = cartCount();
  const items = Object.entries(state.cart);
  const body = $("#cartItems");
  if (!items.length) {
    body.innerHTML = `<div class="empty-cart"><img src="images/hero.svg" alt="" /><p><strong>Tu pedido está vacío.</strong></p><p>Elige algo del menú para empezar.</p></div>`;
    $("#cartFoot").hidden = true;
    return;
  }
  $("#cartFoot").hidden = false;
  body.innerHTML = items.map(([id, q]) => {
    const p = prod(id);
    return `<div class="line">
      <img src="${imgSrc(p.img)}" alt="" />
      <div><h4>${esc(p.nombre)}</h4><small>${money(p.precio)} c/u</small>
        <div class="qty"><button data-dec="${id}" aria-label="Quitar uno">−</button><span>${q}</span><button data-inc="${id}" aria-label="Agregar uno">+</button></div></div>
      <span class="line-price">${money(p.precio * q)}</span></div>`;
  }).join("");
  // Si ya no alcanza para el cupón o los puntos, se revisa
  if (state.coupon && subtotal() < state.coupon.minimo) { state.coupon = null; setMsg("El cupón se quitó: el pedido ya no llega al mínimo."); }
  const chk = $("#usePoints");
  chk.disabled = state.points < CONFIG.puntosCanje;
  if (chk.disabled) { chk.checked = false; state.usePoints = false; }
  $("#tSub").textContent = money(subtotal());
  $("#tDisc").textContent = "-" + money(discounts());
  $("#tTotal").textContent = money(total());
}
function setMsg(t) { $("#couponMsg").textContent = t; }

function applyCoupon() {
  const code = $("#couponInput").value.trim().toUpperCase();
  if (!code) return setMsg("Escribe un código de cupón.");
  const c = CONFIG.cupones[code];
  if (!c) return setMsg("Ese cupón no existe. Revisa que esté bien escrito.");
  if (subtotal() < c.minimo) return setMsg(`Este cupón aplica en pedidos desde ${money(c.minimo)}.`);
  state.coupon = { codigo: code, ...c };
  setMsg(`Cupón ${code} aplicado: -${money(c.monto)}.`);
  renderCart();
}

/* ---------- Abrir / cerrar paneles ---------- */
function openCart() {
  $("#cartDrawer").classList.add("open");
  $("#cartDrawer").setAttribute("aria-hidden", "false");
  $("#overlay").hidden = false;
  renderCart();
}
function closeCart() {
  $("#cartDrawer").classList.remove("open");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  $("#overlay").hidden = true;
}

/* ---------- Checkout ---------- */
function openCheckout() {
  if (!cartCount()) return toast("Agrega algo a tu pedido primero");
  closeCart();
  $("#checkoutTotal").textContent = money(total());
  $("#checkoutModal").showModal();
}
function confirmOrder(e) {
  e.preventDefault();
  const f = new FormData($("#checkoutForm"));
  const tipo = f.get("tipo");
  if (tipo === "domicilio" && !String(f.get("direccion")).trim()) return toast("Escribe la dirección de entrega");
  const tot = total();
  const ganados = Math.floor(tot / CONFIG.puntosPorPesos);
  const num = "C" + String(Date.now()).slice(-6);
  const pedido = {
    num, fecha: new Date().toLocaleString("es-MX", { dateStyle: "medium", timeStyle: "short" }),
    nombre: String(f.get("nombre")).trim(), tipo, pago: f.get("pago"), total: tot, puntos: ganados,
    items: Object.entries(state.cart).map(([id, q]) => `${q}× ${prod(id).nombre}`)
  };
  if (state.usePoints) state.points -= CONFIG.puntosCanje;
  state.points += ganados;
  state.orders.unshift(pedido);
  state.cart = {}; state.coupon = null; state.usePoints = false;
  $("#usePoints").checked = false; $("#couponInput").value = ""; setMsg("");
  save(); renderCart(); renderRewards();
  $("#checkoutModal").close();
  $("#doneText").textContent = tipo === "domicilio"
    ? `Pedido ${num} confirmado, ${pedido.nombre}. Lo llevamos a tu domicilio en unos 30 minutos.`
    : `Pedido ${num} confirmado, ${pedido.nombre}. Estará listo para recoger en unos 15 minutos.`;
  $("#donePoints").textContent = `Ganaste ${ganados} puntos. Ahora tienes ${state.points}.`;
  $("#doneModal").showModal();
}

/* ---------- Recompensas y pedidos ---------- */
function renderRewards() {
  $("#pointsValue").textContent = state.points;
  const pct = Math.min(100, (state.points / CONFIG.puntosCanje) * 100);
  $("#pointsBar").style.width = pct + "%";
  $("#pointsNote").textContent = state.points >= CONFIG.puntosCanje
    ? "Ya puedes canjear una bebida gratis al pagar."
    : `Te faltan ${CONFIG.puntosCanje - state.points} puntos para tu bebida gratis.`;
  $("#ordersList").innerHTML = state.orders.length
    ? state.orders.map(o => `<div class="order">
        <div><strong>Pedido ${o.num}</strong><small>${o.fecha} · ${o.tipo === "domicilio" ? "A domicilio" : "Para llevar"}</small></div>
        <div>${o.items.map(esc).join("<br>")}</div>
        <div><strong>${money(o.total)}</strong><small>+${o.puntos} puntos</small></div></div>`).join("")
    : `<p class="empty">Aún no has hecho pedidos. Cuando hagas el primero aparecerá aquí.</p>`;
}

/* ---------- Recetario ---------- */
function renderRecipes() {
  $("#recipeGrid").innerHTML = RECETAS.map(r => `
    <article class="card">
      <img src="${imgSrc(r.img)}" alt="${esc(r.nombre)}" loading="lazy" />
      <div class="card-body">
        <h3>${esc(r.nombre)}</h3>
        <div class="recipe-meta"><span>${r.tiempo}</span><span>${r.dificultad}</span><span>${r.porciones} porc.</span></div>
        <button class="btn btn-ghost btn-sm" data-recipe="${r.id}">Ver receta</button>
      </div>
    </article>`).join("");
}
function fmtQty(n) {
  const r = Math.round(n * 100) / 100;
  return Number.isInteger(r) ? String(r) : String(r).replace(/\.5$/, " ½").replace(".", ",");
}
function openRecipe(id, porciones) {
  const r = RECETAS.find(x => x.id === id);
  const n = porciones || r.porciones;
  const k = n / r.porciones;
  $("#recipeBody").innerHTML = `
    <div class="drawer-head" style="padding:0 0 10px;border:0"><h2>${esc(r.nombre)}</h2>
      <button class="icon-btn" data-close="recipeModal" aria-label="Cerrar">✕</button></div>
    <div class="recipe-hero">
      <img src="${imgSrc(r.img)}" alt="${esc(r.nombre)}" />
      <div>
        <div class="recipe-meta"><span>${r.tiempo}</span><span>${r.dificultad}</span></div>
        <p>Porciones</p>
        <div class="servings"><button data-serv="${r.id}|${n - 1}" aria-label="Menos porciones">−</button><span>${n}</span><button data-serv="${r.id}|${n + 1}" aria-label="Más porciones">+</button></div>
      </div>
    </div>
    <div class="recipe-cols">
      <div><h3>Ingredientes</h3><ul>${r.ingredientes.map(i => `<li>${fmtQty(i.c * k)} ${i.u} de ${i.n.toLowerCase()}</li>`).join("")}</ul></div>
      <div><h3>Preparación</h3><ol>${r.pasos.map(p => `<li>${esc(p)}</li>`).join("")}</ol></div>
    </div>
    <p class="tip"><strong>Tip Carola:</strong> ${esc(r.tip)}</p>
    ${PRODUCTOS.find(p => p.img === r.img) ? `<button class="btn btn-primary" data-add="${PRODUCTOS.find(p => p.img === r.img).id}">¿Mejor lo pides? Agregar al pedido</button>` : ""}`;
  const m = $("#recipeModal");
  if (!m.open) m.showModal();
}

/* ---------- Bot de ayuda: Cari ---------- */
const BOT_CHIPS = ["¿Cómo pido?", "Recomiéndame algo", "Opciones vegetarianas", "¿Cómo gano puntos?", "Formas de pago", "Recetas"];
const bot = {
  open() {
    $("#botPanel").hidden = false; $("#botFab").hidden = true;
    $("#botFab").setAttribute("aria-expanded", "true");
    if (!$("#botLog").children.length) {
      say("¡Hola! Soy Cari, la asistente de Carola. Te ayudo con el menú, tu pedido, las recompensas y las recetas. ¿Qué se te antoja hoy?");
    }
    $("#botInput").focus();
  },
  close() { $("#botPanel").hidden = true; $("#botFab").hidden = false; $("#botFab").setAttribute("aria-expanded", "false"); }
};
function say(text, who = "bot-msg") {
  const d = document.createElement("div");
  d.className = "msg " + who;
  d.textContent = text;
  $("#botLog").appendChild(d);
  $("#botLog").scrollTop = $("#botLog").scrollHeight;
}
function listaMenu(filtro) {
  return PRODUCTOS.filter(filtro).map(p => `• ${p.nombre} (${money(p.precio)})`).join("\n");
}
const REGLAS = [
  { k: ["hola", "buenas", "hey", "buenos dias", "buenas tardes"], r: () => "¡Hola! ¿En qué te puedo ayudar? Puedo contarte del menú, de cómo pedir o de tus puntos." },
  { k: ["como pido", "como compro", "hacer pedido", "ordenar", "pedir", "comprar"], r: () => "Es muy fácil:\n1. Entra al Menú y toca + en lo que quieras.\n2. Abre “Mi pedido” arriba a la derecha.\n3. Elige si lo recoges o lo llevamos a tu domicilio y confirma.\nGanas puntos con cada pedido." },
  { k: ["recomienda", "recomiendas", "sugieres", "que me das", "antoja", "favorito", "mas pedido"], r: () => "Los favoritos de Carola son el Latte helado, el Cuernito y el Chai latte. Si buscas algo para desayunar, prueba los Chilaquiles con huevo. ¿Quieres que te diga las opciones de bebidas, pan o desayunos?" },
  { k: ["vegetarian", "vegano", "vegana", "sin carne"], r: () => "Opciones vegetarianas:\n" + listaMenu(p => p.tags.includes("Vegetariano") || p.tags.includes("Vegano")) + "\nEl Café Carola es vegano si lo pides sin leche." },
  { k: ["gluten", "celiac", "celiaco"], r: () => "Con la etiqueta “Sin gluten” tenemos:\n" + listaMenu(p => p.tags.includes("Sin gluten")) + "\nSi tienes alergia o celiaquía, avísale al personal antes de pedir." },
  { k: ["bebida", "cafe", "cafes", "te ", "latte", "chai", "capuchino"], r: () => "Nuestras bebidas:\n" + listaMenu(p => p.cat === "Bebidas") },
  { k: ["pan", "panaderia", "croissant", "cuernito", "concha", "elote"], r: () => "Nuestra panadería:\n" + listaMenu(p => p.cat === "Panadería") },
  { k: ["desayuno", "chilaquiles", "enchiladas", "hot cakes", "brunch", "comida", "sandwich"], r: () => "Desayunos y brunch:\n" + listaMenu(p => p.cat === "Desayunos") },
  { k: ["precio", "cuesta", "cuanto", "costo", "barato"], r: () => "Los precios van desde " + money(Math.min(...PRODUCTOS.map(p => p.precio))) + " hasta " + money(Math.max(...PRODUCTOS.map(p => p.precio))) + ". Los ves en cada tarjeta del menú y el total se calcula en “Mi pedido”." },
  { k: ["punto", "recompensa", "premio", "lealtad", "canje"], r: () => `Ganas 1 punto por cada ${money(CONFIG.puntosPorPesos)} de tu pedido. Con ${CONFIG.puntosCanje} puntos canjeas ${money(CONFIG.descuentoCanje)} de descuento (una bebida gratis). Ahora tienes ${state.points} puntos.` },
  { k: ["cupon", "descuento", "promo", "promocion", "codigo"], r: () => `Usa el cupón CAROLA50 al pagar: ${money(CONFIG.cupones.CAROLA50.monto)} de descuento en pedidos desde ${money(CONFIG.cupones.CAROLA50.minimo)}.` },
  { k: ["pago", "pagar", "tarjeta", "efectivo", "mercado pago"], r: () => "Puedes pagar con tarjeta, Mercado Pago o efectivo al recibir. En esta versión de prueba el pago es simulado y no se piden datos reales." },
  { k: ["domicilio", "envio", "entrega", "llevar", "recoger"], r: () => "Puedes elegir “Para llevar” y recoger en Carola, o “A domicilio” y escribir tu dirección. El tiempo estimado es de 15 min para recoger y 30 min a domicilio." },
  { k: ["horario", "abren", "cierran", "hora", "donde", "ubicacion", "direccion", "sucursal"], r: () => "Estamos en Metepec, Estado de México. " + CONFIG.horario },
  { k: ["receta", "recetario", "cocinar", "preparar", "ingrediente"], r: () => "En el Recetario encontrarás: " + RECETAS.map(r => r.nombre).join(", ") + ". Puedes ajustar las porciones y ver el paso a paso.", accion: () => location.hash = "#recetario" },
  { k: ["cancelar", "problema", "queja", "error", "no funciona", "ayuda humana", "persona"], r: () => "Lamento el inconveniente. Para cambios o problemas con un pedido, escríbenos por Instagram (@carola.pancafe) o avisa en la sucursal con tu número de pedido." },
  { k: ["gracias", "genial", "perfecto", "excelente"], r: () => "¡Con gusto! Aquí estaré si necesitas algo más." },
  { k: ["adios", "bye", "hasta luego"], r: () => "¡Hasta pronto! Carola siempre tiene un lugar para ti." }
];
function respond(text) {
  const t = " " + norm(text) + " ";
  // Si menciona un producto, da su detalle
  const p = PRODUCTOS.find(x => t.includes(norm(x.nombre)));
  if (p) return `${p.nombre} — ${money(p.precio)}. ${p.desc} ${p.tags.length ? "(" + p.tags.join(", ") + ")" : ""}\nPuedes agregarlo desde el Menú con el botón +.`;
  const regla = REGLAS.find(r => r.k.some(k => t.includes(" " + k) || t.includes(k + " ") || t.includes(k)));
  if (regla) { setTimeout(() => regla.accion && regla.accion(), 300); return regla.r(); }
  return "No estoy segura de haber entendido. Prueba preguntarme por el menú, cómo pedir, puntos, formas de pago o recetas.";
}
function ask(text) {
  if (!text.trim()) return;
  say(text, "me");
  setTimeout(() => say(respond(text)), 350);
}

/* ---------- Eventos ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("button, a");
  if (!t) return;
  if (t.dataset.cat) { state.filter = t.dataset.cat; renderFilters(); renderMenu(); }
  else if (t.dataset.add) { addToCart(t.dataset.add); }
  else if (t.dataset.inc) { changeQty(t.dataset.inc, 1); }
  else if (t.dataset.dec) { changeQty(t.dataset.dec, -1); }
  else if (t.dataset.recipe) { openRecipe(t.dataset.recipe); }
  else if (t.dataset.serv) { const [id, n] = t.dataset.serv.split("|"); if (+n >= 1 && +n <= 20) openRecipe(id, +n); }
  else if (t.dataset.close) { $("#" + t.dataset.close).close(); }
  else if (t.dataset.chip) { ask(t.dataset.chip); }
});
$("#openCart").addEventListener("click", openCart);
$("#closeCart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
$("#applyCoupon").addEventListener("click", applyCoupon);
$("#usePoints").addEventListener("change", e => { state.usePoints = e.target.checked; renderCart(); });
$("#goCheckout").addEventListener("click", openCheckout);
$("#checkoutForm").addEventListener("submit", confirmOrder);
$("#search").addEventListener("input", e => { state.query = e.target.value; renderMenu(); });
document.querySelectorAll('input[name="tipo"]').forEach(r =>
  r.addEventListener("change", () => { $("#addrWrap").hidden = $('input[name="tipo"]:checked').value !== "domicilio"; }));
$("#botFab").addEventListener("click", bot.open);
$("#botClose").addEventListener("click", bot.close);
$("#botForm").addEventListener("submit", e => { e.preventDefault(); const i = $("#botInput"); ask(i.value); i.value = ""; });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeCart(); });

/* ---------- Inicio ---------- */
$("#botChips").innerHTML = BOT_CHIPS.map(c => `<button class="chip" data-chip="${c}">${c}</button>`).join("");
renderFilters(); renderMenu(); renderRecipes(); renderRewards(); renderCart();
