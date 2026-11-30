// Funcionamiento de la tienda. Para cambiar artículos edita productos.js

const $ = (id) => document.getElementById(id);

const formato = new Intl.NumberFormat("es-CO", {
  style: "currency", currency: TIENDA.moneda, maximumFractionDigits: 0,
});

// Preferencia del sistema "reducir movimiento"
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)");

let categoriaActual = "Todos";
let carrito = leerCarrito(); // { idProducto: cantidad }

// El carrito se guarda en el navegador para que no se pierda al recargar
function leerCarrito() {
  try {
    const guardado = JSON.parse(localStorage.getItem("carrito")) || {};
    // Se descartan artículos que ya no existen
    return Object.fromEntries(Object.entries(guardado).filter(
      ([id, n]) => PRODUCTOS.some((p) => p.id === Number(id)) && n > 0
    ));
  } catch {
    return {};
  }
}

function guardarCarrito() {
  try {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  } catch { /* navegación privada: el carrito solo dura mientras la página esté abierta */ }
}

function crear(etiqueta, clase, texto) {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto !== undefined) el.textContent = texto;
  return el;
}

function boton(texto, clase, alHacerClic) {
  const b = crear("button", clase, texto);
  b.type = "button";
  b.addEventListener("click", alHacerClic);
  return b;
}

function pintarFiltros() {
  const categorias = ["Todos", ...new Set(PRODUCTOS.map((p) => p.categoria))];
  $("filtros").replaceChildren(...categorias.map((c) => {
    const b = boton(c, "boton", () => {
      if (c === categoriaActual) return;
      categoriaActual = c;
      marcarFiltro();
      pintarProductos();
    });
    return b;
  }));
  marcarFiltro();
}

// Solo cambia el estilo de los botones (sin crearlos de nuevo) para que se vea la transición
function marcarFiltro() {
  for (const b of $("filtros").children) {
    const activa = b.textContent === categoriaActual;
    b.classList.toggle("boton-claro", !activa);
    b.setAttribute("aria-pressed", activa);
  }
}

// Cada tarjeta aparece cuando entra en la pantalla, una detrás de otra
const observador = new IntersectionObserver((entradas) => {
  entradas.filter((e) => e.isIntersecting).forEach(({ target }, orden) => {
    target.style.animationDelay = `${orden * 90}ms`;
    target.classList.replace("oculto", "entra");
    // Al terminar se quita la clase para que funcione el efecto al pasar el mouse
    target.addEventListener("animationend", () => target.classList.remove("entra"), { once: true });
    observador.unobserve(target);
  });
}, { threshold: 0.1 });

// Quita tildes y mayúsculas para que "lampara" encuentre "Lámpara"
const normalizar = (t) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function pintarProductos(animar = true) {
  observador.disconnect();
  const busqueda = normalizar($("buscar").value.trim());
  const visibles = PRODUCTOS.filter((p) =>
    (categoriaActual === "Todos" || p.categoria === categoriaActual) &&
    normalizar(p.nombre + " " + p.descripcion).includes(busqueda)
  );

  $("rejilla").replaceChildren(...visibles.map((p) => {
    const tarjeta = crear("article", "producto");
    const foto = crear("div", "foto");
    if (p.imagen) {
      const img = crear("img");
      img.src = p.imagen;
      img.alt = p.nombre;
      img.loading = "lazy";
      img.addEventListener("error", () => foto.replaceChildren(p.nombre.charAt(0)));
      foto.append(img);
    } else {
      foto.append(p.nombre.charAt(0));
    }
    tarjeta.append(
      foto,
      crear("span", "categoria", p.categoria),
      crear("h3", "", p.nombre),
      crear("p", "descripcion", p.descripcion),
      crear("p", "precio", formato.format(p.precio)),
      botonAgregar(p.id),
    );
    if (animar) {
      tarjeta.classList.add("oculto");
      observador.observe(tarjeta);
    }
    return tarjeta;
  }));

  $("sin-resultados").hidden = visibles.length > 0;
}

// Al agregar, el botón confirma por un momento y el carrito "salta"
function botonAgregar(id) {
  let espera;
  const b = boton("Agregar al carrito", "boton", () => {
    cambiarCantidad(id, 1);
    b.textContent = "Agregado ✓";
    clearTimeout(espera);
    espera = setTimeout(() => (b.textContent = "Agregar al carrito"), 900);
    if (!sinMovimiento.matches) {
      $("abrir-carrito").animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }],
        { duration: 350, easing: "ease-out" },
      );
    }
  });
  return b;
}

// Espera a que termine la animación de salida antes de cerrar el carrito
function cerrarCarrito() {
  const panel = $("carrito");
  if (!panel.open || panel.classList.contains("cerrando")) return;
  panel.classList.add("cerrando");
  Promise.allSettled(panel.getAnimations().map((a) => a.finished)).then(() => {
    panel.close();
    panel.classList.remove("cerrando");
  });
}

function cambiarCantidad(id, cambio) {
  const nueva = (carrito[id] || 0) + cambio;
  if (nueva > 0) carrito[id] = nueva;
  else delete carrito[id];
  guardarCarrito();
  pintarCarrito();
}

// Artículos que están en el carrito, con su cantidad
function lineas() {
  return PRODUCTOS.filter((p) => carrito[p.id]).map((p) => ({ ...p, cantidad: carrito[p.id] }));
}

const calcularTotal = () => lineas().reduce((s, l) => s + l.precio * l.cantidad, 0);

function pintarCarrito() {
  const items = lineas();

  $("lista-carrito").replaceChildren(...items.map((l) => {
    const fila = crear("li");
    const info = crear("div");
    info.append(crear("strong", "", l.nombre), crear("small", "", formato.format(l.precio * l.cantidad)));

    const controles = crear("div", "cantidad");
    const menos = boton("−", "boton boton-claro", () => cambiarCantidad(l.id, -1));
    menos.setAttribute("aria-label", "Quitar uno de " + l.nombre);
    const mas = boton("+", "boton boton-claro", () => cambiarCantidad(l.id, 1));
    mas.setAttribute("aria-label", "Agregar uno de " + l.nombre);
    controles.append(menos, crear("span", "", l.cantidad), mas);

    fila.append(info, controles);
    return fila;
  }));

  $("contador").textContent = items.reduce((s, l) => s + l.cantidad, 0);
  $("total").textContent = formato.format(calcularTotal());
  $("carrito-vacio").hidden = items.length > 0;
  $("pedido").hidden = items.length === 0;
}

function enlaceWhatsApp(nombre, direccion) {
  const mensaje = [
    "Hola, quiero hacer este pedido:",
    "",
    ...lineas().map((l) => `• ${l.cantidad} x ${l.nombre}: ${formato.format(l.precio * l.cantidad)}`),
    "",
    `Total: ${formato.format(calcularTotal())}`,
    `Nombre: ${nombre}`,
    `Dirección: ${direccion}`,
  ].join("\n");
  return `https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

$("pedido").addEventListener("submit", (evento) => {
  evento.preventDefault();
  if (!TIENDA.whatsapp) {
    $("aviso").textContent = "Falta configurar el número de WhatsApp de la tienda (archivo productos.js).";
    return;
  }
  const datos = new FormData(evento.target);
  window.open(enlaceWhatsApp(datos.get("nombre"), datos.get("direccion")), "_blank", "noopener");
});

$("abrir-carrito").addEventListener("click", () => $("carrito").showModal());
$("cerrar-carrito").addEventListener("click", cerrarCarrito);
// Clic fuera del panel también lo cierra
$("carrito").addEventListener("click", (e) => {
  if (e.target === $("carrito") && e.offsetX < 0) cerrarCarrito();
});
// Tecla Escape
$("carrito").addEventListener("cancel", (e) => {
  e.preventDefault();
  cerrarCarrito();
});
// Al escribir no se anima, para que la lista no parpadee
$("buscar").addEventListener("input", () => pintarProductos(false));

document.title = TIENDA.nombre;
$("marca").textContent = TIENDA.nombre;
$("pie").textContent = `© ${new Date().getFullYear()} ${TIENDA.nombre}`;
pintarFiltros();
pintarProductos();
pintarCarrito();
