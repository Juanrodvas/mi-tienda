// Funcionamiento de la tienda. Para cambiar artículos edita productos.js

const $ = (id) => document.getElementById(id);

const formato = new Intl.NumberFormat("es-CO", {
  style: "currency", currency: TIENDA.moneda, maximumFractionDigits: 0,
});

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
    const activa = c === categoriaActual;
    const b = boton(c, activa ? "boton" : "boton boton-claro", () => {
      categoriaActual = c;
      pintarFiltros();
      pintarProductos();
    });
    b.setAttribute("aria-pressed", activa);
    return b;
  }));
}

// Quita tildes y mayúsculas para que "lampara" encuentre "Lámpara"
const normalizar = (t) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

function pintarProductos() {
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
      boton("Agregar al carrito", "boton", () => cambiarCantidad(p.id, 1)),
    );
    return tarjeta;
  }));

  $("sin-resultados").hidden = visibles.length > 0;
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
$("cerrar-carrito").addEventListener("click", () => $("carrito").close());
// Clic fuera del panel también lo cierra
$("carrito").addEventListener("click", (e) => {
  if (e.target === $("carrito") && e.offsetX < 0) $("carrito").close();
});
$("buscar").addEventListener("input", pintarProductos);

document.title = TIENDA.nombre;
$("marca").textContent = TIENDA.nombre;
$("pie").textContent = `© ${new Date().getFullYear()} ${TIENDA.nombre}`;
pintarFiltros();
pintarProductos();
pintarCarrito();
