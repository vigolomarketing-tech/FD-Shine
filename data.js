// CONFIG — FD Shine (demo Vigolo Web Studio)
const CONFIG = {
  negocio: {
    nombre: "FD SHINE",
    rubro: "Productos de detailing y cuidado del vehículo",
    localidad: "Longchamps",
    eslogan: "Productos premium para el cuidado de tu vehículo",
  },
  contacto: {
    whatsapp: "5491153377217",
    mensajeWhatsapp: "¡Hola FD Shine! Vi su web y quería consultar...",
    instagram: "https://instagram.com/fdshine",
    instagramUser: "@fdshine",
    zona: "Longchamps, zona sur",
    envios: "Envíos: consultá por privado",
  },
  // Precios de la lista vigente (dic 2026)
  categorias: ["Todo", "Químicos", "Accesorios", "Perfumes", "Combos"],
  productos: [
    { id: "cera", cat: "Químicos", nombre: "Cera Carnauba", detalle: "Brillo profundo y protección. Spray 500 ml.", precio: 7000, foto: "img/cera.webp", tag: "Más pedido" },
    { id: "silicona", cat: "Químicos", nombre: "Silicona Pura", detalle: "Para cubiertas, plásticos y gomas.", variantes: [["250 ml", 6900], ["500 ml", 11500], ["1 L", 19000]], color: "#e8eef2" },
    { id: "interior", cat: "Químicos", nombre: "Revividor de Interior", detalle: "Devuelve el color y deja un acabado mate. 500 ml.", precio: 10900, foto: "img/interior.webp" },
    { id: "shampoo", cat: "Químicos", nombre: "Shampoo pH Neutro", detalle: "Espuma rica que no ataca la cera. 1 litro.", precio: 6900, foto: "img/shampoo.webp" },
    { id: "apc", cat: "Químicos", nombre: "APC Desengrasante", detalle: "Concentrado multiuso para sacar la grasa. 1 litro.", precio: 6500, foto: "img/apc.webp" },
    { id: "removef", cat: "Químicos", nombre: "Removef", detalle: "Removedor de contaminantes. 1 litro.", precio: 8500, color: "#9b2fd1" },
    { id: "alumaf", cat: "Químicos", nombre: "Alumaf", detalle: "Limpia llantas y aluminio. 1 litro.", precio: 8500, color: "#ff2f7d" },
    { id: "microfibra", cat: "Accesorios", nombre: "Microfibra 80x40", detalle: "Doble cara, máxima absorción, sin rayas.", precio: 7500, foto: "img/microfibra.webp" },
    { id: "guante", cat: "Accesorios", nombre: "Guante de Lavado", detalle: "Chenille XL, limpia y no deja marcas.", precio: 6500, foto: "img/guante.webp" },
    { id: "aplicador", cat: "Accesorios", nombre: "Pad Aplicador", detalle: "Para ceras y selladores. Precio por unidad.", precio: 1600, foto: "img/aplicador.webp" },
    { id: "cepillo", cat: "Accesorios", nombre: "Cepillo 3D", detalle: "Cepillo largo con mango para pasarruedas.", precio: 15000, foto: "img/cepillo.webp" },
    { id: "perfume", cat: "Perfumes", nombre: "Perfume Full Car", detalle: "Aromatizador colgante. Llevando 3, salen $ 10.000.", precio: 3500, foto: "img/perfumes.webp", promo: { cant: 3, total: 10000 } },
    { id: "combo-llantas", cat: "Combos", nombre: "Combo Alumaf + Removef", detalle: "Los dos de 1 litro. Ahorrás $ 1.500.", precio: 15500, foto: "img/alumaf-removef.webp", tag: "Promo" },
  ],
};
