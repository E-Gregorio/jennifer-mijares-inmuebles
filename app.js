const WHATSAPP_NUMBER = "584142392612";
const GENERAL_MESSAGE = "Hola Dra. Jennifer, me gustaría recibir asesoría inmobiliaria.";

const state = { properties: [], operation: "Todos", type: "Todos", zone: "" };
const propertyGrid = document.querySelector("#property-grid");
const propertyCount = document.querySelector("#property-count");
const emptyState = document.querySelector("#empty-state");

const money = (value, currency = "USD") => `$${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value)} ${currency}`;
const whatsappUrl = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
const propertyMessage = (property) => `Hola Dra. Jennifer, estoy interesado(a) en la propiedad “${property.titulo}” (${property.codigo}). ¿Podemos conversar?`;
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const safeImageUrl = (value = "") => {
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
};

function renderProperty(property) {
  const title = escapeHtml(property.titulo);
  const image = escapeHtml(safeImageUrl(property.imagen));
  const imageMarkup = image ? `<img src="${image}" alt="${title}" loading="lazy" />` : `<div class="property-image-fallback" role="img" aria-label="Imagen no disponible"></div>`;
  const bedrooms = property.habitaciones ? `<span>${escapeHtml(property.habitaciones)} hab.</span>` : "";
  return `<article class="property-card"><div class="property-image-wrap">${imageMarkup}<span class="property-badge">${escapeHtml(property.operacion)}</span></div><div class="property-content"><p class="property-type">${escapeHtml(property.tipo)}</p><h3>${title}</h3><p class="property-location">${escapeHtml(property.ubicacion)}</p><div class="property-price-row"><strong class="property-price">${money(Number(property.precio) || 0, property.moneda)}</strong><span class="property-code">${escapeHtml(property.codigo)}</span></div><div class="property-specs">${bedrooms}<span>${escapeHtml(property.banos)} baños</span><span>${escapeHtml(property.estacionamientos)} estac.</span><span>${escapeHtml(property.metros)} m²</span></div><div class="property-card-footer"><button class="property-detail-button" type="button" data-property-id="${escapeHtml(property.id)}">Ver ficha completa</button><a href="${whatsappUrl(propertyMessage(property))}" target="_blank" rel="noopener noreferrer">Consultar ↗</a></div></div></article>`;
}

function renderCatalog() {
  const filtered = state.properties.filter((property) => {
    const operationMatch = state.operation === "Todos" || property.operacion === state.operation;
    const typeMatch = state.type === "Todos" || property.tipo === state.type;
    const zoneMatch = !state.zone || `${property.ubicacion} ${property.titulo}`.toLowerCase().includes(state.zone.toLowerCase());
    return operationMatch && typeMatch && zoneMatch;
  });
  propertyGrid.innerHTML = filtered.map(renderProperty).join("");
  propertyCount.textContent = `${filtered.length} ${filtered.length === 1 ? "propiedad disponible" : "propiedades disponibles"}`;
  emptyState.hidden = filtered.length !== 0;
}

function syncFilterButtons() {
  document.querySelectorAll("[data-filter='operation']").forEach((button) => button.classList.toggle("is-active", button.dataset.value === state.operation));
  document.querySelectorAll("[data-filter='type']").forEach((button) => button.classList.toggle("is-active", button.dataset.value === state.type));
}

function bindPropertyDetails() {
  const dialog = document.querySelector("#property-dialog");
  const image = document.querySelector("#dialog-image");
  const type = document.querySelector("#dialog-type");
  const title = document.querySelector("#property-dialog-title");
  const location = document.querySelector("#dialog-location");
  const price = document.querySelector("#dialog-price");
  const specs = document.querySelector("#dialog-specs");
  const description = document.querySelector("#dialog-description");
  const whatsapp = document.querySelector("#dialog-whatsapp");
  const close = () => { if (dialog.open) dialog.close(); };
  document.querySelector("#dialog-close").addEventListener("click", close);
  dialog.addEventListener("click", (event) => { if (event.target === dialog) close(); });
  propertyGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-property-id]");
    if (!button) return;
    const property = state.properties.find((item) => item.id === button.dataset.propertyId);
    if (!property) return;
    const imageUrl = safeImageUrl(property.imagen);
    image.src = imageUrl;
    image.alt = property.titulo;
    image.hidden = !imageUrl;
    type.textContent = property.tipo;
    title.textContent = property.titulo;
    location.textContent = property.ubicacion;
    price.textContent = money(Number(property.precio) || 0, property.moneda);
    specs.innerHTML = [property.habitaciones && `${property.habitaciones} hab.`, `${property.banos} baños`, `${property.estacionamientos} estac.`, `${property.metros} m²`].filter(Boolean).map((item) => `<span>${escapeHtml(item)}</span>`).join("");
    description.textContent = property.descripcion || "Solicita más información y coordinemos una visita.";
    whatsapp.href = whatsappUrl(propertyMessage(property));
    dialog.showModal();
  });
}

function bindFilters() {
  document.querySelectorAll(".filter-button").forEach((button) => button.addEventListener("click", () => {
    if (button.dataset.filter === "operation") state.operation = button.dataset.value;
    if (button.dataset.filter === "type") state.type = button.dataset.value;
    renderCatalog();
    syncFilterButtons();
  }));
  document.querySelector("#clear-filters").addEventListener("click", () => {
    state.operation = "Todos"; state.type = "Todos"; state.zone = ""; renderCatalog(); syncFilterButtons();
  });
  document.querySelector("#quick-search").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.operation = form.get("operation"); state.type = form.get("type"); state.zone = String(form.get("zone") || "").trim();
    renderCatalog(); syncFilterButtons();
    document.querySelector("#propiedades").scrollIntoView({ behavior: "smooth" });
  });
  propertyGrid.addEventListener("click", (event) => {
    const link = event.target.closest("[data-property-interest]");
    if (!link) return;
    const message = document.querySelector("#contact-form textarea[name='message']");
    if (message && !message.value.trim()) message.value = `Me interesa conocer más detalles sobre ${link.dataset.propertyInterest}.`;
  });
  bindPropertyDetails();
}

function bindBudgetTool() {
  const capitalInput = document.querySelector("#capital-input");
  const reserveInput = document.querySelector("#reserve-input");
  const reserveOutput = document.querySelector("#reserve-output");
  const result = document.querySelector("#budget-result");
  const copy = document.querySelector("#budget-copy");
  const contact = document.querySelector("#budget-contact");
  reserveInput.addEventListener("input", () => { reserveOutput.value = `${reserveInput.value}%`; reserveOutput.textContent = `${reserveInput.value}%`; });
  document.querySelector("#budget-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const capital = Number(capitalInput.value);
    const reserve = Number(reserveInput.value);
    const budget = Math.max(0, capital * (1 - reserve / 100));
    result.textContent = money(budget);
    copy.textContent = `Con una reserva del ${reserve}%, este sería tu monto de referencia para buscar una propiedad.`;
    contact.href = whatsappUrl(`Hola Dra. Jennifer, tengo un capital aproximado de ${money(capital)} y quisiera conversar sobre una búsqueda inmobiliaria.`);
  });
}

function bindContactForm() {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [`Hola Dra. Jennifer, soy ${data.get("name")}.`, `Me interesa: ${data.get("interest")}.`, `WhatsApp: ${data.get("phone")}.`, `Correo: ${data.get("email") || "No indicado"}.`, `Zona: ${data.get("zone") || "No indicada"}.`, `Tipo de inmueble: ${data.get("propertyType")}.`, `Mensaje: ${data.get("message") || "Sin comentarios adicionales"}.`].join("\n");
    status.textContent = "Abriendo WhatsApp con tu solicitud...";
    window.open(whatsappUrl(message), "_blank", "noopener");
  });
}

function bindNavigation() {
  const menu = document.querySelector(".main-nav");
  const toggle = document.querySelector(".menu-toggle");
  toggle.addEventListener("click", () => { const open = menu.classList.toggle("is-open"); toggle.setAttribute("aria-expanded", String(open)); });
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); }));
  const sections = document.querySelectorAll("[data-section]");
  const links = document.querySelectorAll(".nav-link");
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const sectionKey = entry.target.dataset.nav || entry.target.dataset.section;
    const activeLink = [...links].find((link) => link.getAttribute("href") === `#${sectionKey}`);
    if (!activeLink) return;
    links.forEach((link) => link.classList.toggle("is-current", link === activeLink));
  }), { rootMargin: "-35% 0px -55%", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

function bindScrollTools() {
  const header = document.querySelector(".site-header");
  const topButton = document.querySelector("#back-to-top");
  const progress = document.querySelector("#scroll-progress");
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    header.classList.toggle("is-scrolled", window.scrollY > 30);
    topButton.classList.toggle("is-visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", update, { passive: true });
  topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  update();
}

function bindGeneralWhatsApp() { document.querySelectorAll("[data-whatsapp-general]").forEach((link) => { link.href = whatsappUrl(GENERAL_MESSAGE); }); }

async function init() {
  document.querySelector("#current-year").textContent = new Date().getFullYear();
  bindGeneralWhatsApp(); bindFilters(); bindBudgetTool(); bindContactForm(); bindNavigation(); bindScrollTools();
  const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); } }), { threshold: .1 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  try {
    const response = await fetch("data/inmuebles.json");
    if (!response.ok) throw new Error("No se pudo cargar el inventario");
    state.properties = await response.json(); renderCatalog();
  } catch (error) {
    propertyGrid.innerHTML = `<p class="empty-state">No pudimos cargar el inventario. Revisa que la página se esté ejecutando desde un servidor local.</p>`;
    console.error(error);
  }
}

init();
