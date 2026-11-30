// ============================================================
//  ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR
// ============================================================

const TIENDA = {
  nombre: "MI TIENDA",
  // Tu WhatsApp con indicativo del país, solo números. Ejemplo Colombia: "573001234567"
  whatsapp: "",
  moneda: "COP",
};

// Cada artículo va entre llaves { } y separado por coma.
//   id          : un número que no se repita
//   nombre      : nombre del artículo
//   precio      : solo números, sin puntos ni signo $
//   categoria   : sirve para los botones de filtro
//   descripcion : texto corto
//   imagen      : ruta de la foto, por ejemplo "imagenes/camiseta.jpg" (o "" si no hay foto)
//
// Los de abajo son de EJEMPLO: cámbialos por los tuyos.
const PRODUCTOS = [
  { id: 1, nombre: "Camiseta básica", precio: 45000, categoria: "Ropa",
    descripcion: "Algodón suave, corte recto.", imagen: "" },
  { id: 2, nombre: "Buzo con capota", precio: 98000, categoria: "Ropa",
    descripcion: "Abrigado, con bolsillo frontal.", imagen: "" },
  { id: 3, nombre: "Gorra clásica", precio: 35000, categoria: "Accesorios",
    descripcion: "Talla única, ajustable.", imagen: "" },
  { id: 4, nombre: "Bolso de lona", precio: 52000, categoria: "Accesorios",
    descripcion: "Resistente, para uso diario.", imagen: "" },
  { id: 5, nombre: "Taza de cerámica", precio: 28000, categoria: "Hogar",
    descripcion: "350 ml, apta para microondas.", imagen: "" },
  { id: 6, nombre: "Lámpara de mesa", precio: 120000, categoria: "Hogar",
    descripcion: "Luz cálida, diseño minimalista.", imagen: "" },
];
