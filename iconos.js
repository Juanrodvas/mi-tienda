// Dibujos de línea que se muestran cuando un artículo no tiene foto
const ICONOS = {
  audifonos: '<path d="M20 58V48a30 30 0 0 1 60 0v10"/><rect x="14" y="54" width="16" height="26" rx="7"/><rect x="70" y="54" width="16" height="26" rx="7"/>',
  parlante: '<rect x="27" y="14" width="46" height="72" rx="10"/><circle cx="50" cy="60" r="15"/><circle cx="50" cy="60" r="5"/><circle cx="50" cy="30" r="6"/>',
  reloj: '<rect x="28" y="28" width="44" height="44" rx="13"/><path d="M36 28l4-18h20l4 18M36 72l4 18h20l4-18M50 39v12l9 6M72 44h5v10h-5"/>',
  teclado: '<rect x="8" y="29" width="84" height="42" rx="6"/><path d="M18 40h4M31 40h4M44 40h4M57 40h4M70 40h4M81 40h1M18 50h4M31 50h4M44 50h4M57 50h4M70 50h12M18 61h4M31 61h38M78 61h4"/>',
  mouse: '<rect x="30" y="14" width="40" height="72" rx="20"/><path d="M50 14v28M30 42h40"/><rect x="46" y="23" width="8" height="12" rx="4"/>',
  camara: '<circle cx="50" cy="40" r="27"/><circle cx="50" cy="40" r="13"/><circle cx="50" cy="40" r="4"/><path d="M38 64l-8 20h40l-8-20"/>',
  cargador: '<rect x="27" y="32" width="46" height="52" rx="9"/><path d="M39 32V16M61 32V16M54 44L42 60h16L46 74"/>',
  bateria: '<rect x="30" y="12" width="40" height="76" rx="8"/><path d="M40 24h20M40 76h2M49 76h2M58 76h2M54 36L43 52h14L46 66"/>',
  generico: '<rect x="20" y="20" width="60" height="60" rx="8"/><path d="M35 20V8M50 20V8M65 20V8M35 92V80M50 92V80M65 92V80M20 35H8M20 50H8M20 65H8M92 35H80M92 50H80M92 65H80"/><rect x="36" y="36" width="28" height="28" rx="3"/>',
};

function crearIcono(nombre) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("class", "icono");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = Object.hasOwn(ICONOS, nombre) ? ICONOS[nombre] : ICONOS.generico;
  return svg;
}
