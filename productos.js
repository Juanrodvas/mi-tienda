// ============================================================
//  ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
// ============================================================

const TIENDA = {
  nombre: "MI TIENDA",
  // Tu WhatsApp con indicativo del país, solo números. Ejemplo Colombia: "573001234567"
  whatsapp: "",
  moneda: "COP",
  // id del artículo que se muestra en grande. Pon 0 para quitar esa sección
  destacado: 103,
};

// Cada artículo va entre llaves { } y separado por coma.
//   id          : un número que no se repita
//   nombre      : nombre del artículo
//   precio      : solo números, sin puntos ni signo $
//   categoria   : sirve para los botones de filtro
//   descripcion : texto corto
//   specs       : características cortas, por ejemplo ["Bluetooth", "USB-C"]
//   imagen      : ruta de la foto, por ejemplo "imagenes/audifonos.jpg" (o "" si no hay foto)
//   icono       : dibujo que se muestra si no hay foto. Opciones:
//                 audifonos, parlante, reloj, teclado, mouse, camara, cargador, bateria
//
// Los de abajo son de EJEMPLO: cámbialos por los tuyos.
const PRODUCTOS = [
  { id: 101, nombre: "Audífonos inalámbricos", precio: 149000, categoria: "Audio",
    descripcion: "Diadema acolchada y sonido envolvente.",
    specs: ["Bluetooth", "USB-C"], imagen: "", icono: "audifonos" },
  { id: 102, nombre: "Parlante portátil", precio: 119000, categoria: "Audio",
    descripcion: "Compacto, para llevar a cualquier parte.",
    specs: ["Bluetooth", "Recargable"], imagen: "", icono: "parlante" },
  { id: 103, nombre: "Reloj inteligente", precio: 189000, categoria: "Relojes",
    descripcion: "Notificaciones y actividad en tu muñeca.",
    specs: ["Pantalla táctil", "Deporte"], imagen: "", icono: "reloj" },
  { id: 104, nombre: "Teclado mecánico", precio: 175000, categoria: "Computación",
    descripcion: "Teclas firmes para escribir y jugar.",
    specs: ["USB", "Retroiluminado"], imagen: "", icono: "teclado" },
  { id: 105, nombre: "Mouse inalámbrico", precio: 59000, categoria: "Computación",
    descripcion: "Ligero, cómodo y silencioso.",
    specs: ["2.4 GHz", "Silencioso"], imagen: "", icono: "mouse" },
  { id: 106, nombre: "Cámara web", precio: 99000, categoria: "Computación",
    descripcion: "Para clases y videollamadas.",
    specs: ["Full HD", "Micrófono"], imagen: "", icono: "camara" },
  { id: 107, nombre: "Cargador rápido", precio: 45000, categoria: "Accesorios",
    descripcion: "Carga tu celular en menos tiempo.",
    specs: ["USB-C", "Compacto"], imagen: "", icono: "cargador" },
  { id: 108, nombre: "Batería portátil", precio: 89000, categoria: "Accesorios",
    descripcion: "Energía extra cuando estés fuera.",
    specs: ["10.000 mAh", "Doble salida"], imagen: "", icono: "bateria" },
];
