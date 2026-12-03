const productos = [
  {
    id: 1,
    nombre: "Nike Running Rosa",
    marca: "Nike",
    categoria: "Dama",
    precio: 1899,
    descripcion: "Tenis ligero para correr y entrenar.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/nike-running-rosa.jpg"
  },
  {
    id: 2,
    nombre: "Adidas Superstar Dama",
    marca: "Adidas",
    categoria: "Dama",
    precio: 1799,
    descripcion: "El clásico de punta de concha.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/adidas-superstar-dama.jpg"
  },
  {
    id: 3,
    nombre: "Flexi Mocasín Dama",
    marca: "Flexi",
    categoria: "Dama",
    precio: 1099,
    descripcion: "Comodidad todo el día, varios colores.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/flexi-mocasin-dama.jpg"
  },
  {
    id: 4,
    nombre: "Nike Air Force 1 Blanco",
    marca: "Nike",
    categoria: "Caballero",
    precio: 2299,
    descripcion: "Icono urbano en piel blanca.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/nike-air-force-blanco.jpg"
  },
  {
    id: 5,
    nombre: "Nike Casual Gris",
    marca: "Nike",
    categoria: "Caballero",
    precio: 1699,
    descripcion: "Tenis cómodo para uso diario.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/nike-gris.jpg"
  },
  {
    id: 6,
    nombre: "Nike SB Blanco",
    marca: "Nike",
    categoria: "Caballero",
    precio: 1599,
    descripcion: "Malla transpirable y suela flexible.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/nike-sb-blanco.jpg"
  },
  {
    id: 7,
    nombre: "Adidas Superstar Caballero",
    marca: "Adidas",
    categoria: "Caballero",
    precio: 1899,
    descripcion: "Blanco con las tres franjas negras.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/adidas-superstar-caballero.jpg"
  },
  {
    id: 8,
    nombre: "Flexi Oxford Café",
    marca: "Flexi",
    categoria: "Caballero",
    precio: 1299,
    descripcion: "Piel genuina para oficina y eventos.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/flexi-oxford-cafe.jpg"
  },
  {
    id: 9,
    nombre: "Flexi Casual Gamuza",
    marca: "Flexi",
    categoria: "Caballero",
    precio: 1199,
    descripcion: "Estilo casual con suela acolchada.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/flexi-casual-gamuza.jpg"
  },
  {
    id: 10,
    nombre: "Flexi Vestir Negro",
    marca: "Flexi",
    categoria: "Caballero",
    precio: 1399,
    descripcion: "Elegante y ligero, de agujeta.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/flexi-vestir-negro.jpg"
  },
  {
    id: 11,
    nombre: "Tenis Infantil Unicornio",
    marca: "Flexi",
    categoria: "Niños",
    precio: 699,
    descripcion: "Colorido y resistente para jugar.",
    tallas: [16, 17, 18, 19, 20, 21],
    imagen: "img/ninos-unicornio.jpg"
  },
  {
    id: 12,
    nombre: "Zapato Bebé Blanco",
    marca: "Flexi",
    categoria: "Niños",
    precio: 449,
    descripcion: "Suave para sus primeros pasos.",
    tallas: [12, 13, 14, 15],
    imagen: "img/bebe-blanco.jpg"
  },
  {
    id: 13,
    nombre: "Zapato Bebé Rosa",
    marca: "Flexi",
    categoria: "Niños",
    precio: 399,
    descripcion: "Tierno y cómodo, con velcro.",
    tallas: [12, 13, 14, 15],
    imagen: "img/bebe-rosa.jpg"
  },
  {
    id: 14,
    nombre: "Converse Chuck Taylor Verde",
    marca: "Converse",
    categoria: "Dama",
    precio: 1299,
    descripcion: "Bota de lona clásica en color verde.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/converse-verde.jpg"
  },
  {
    id: 15,
    nombre: "Puma RS Dama",
    marca: "Puma",
    categoria: "Dama",
    precio: 1999,
    descripcion: "Suela gruesa y colores llamativos.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/puma-rs-dama.jpg"
  },
  {
    id: 16,
    nombre: "Vans Authentic Negro",
    marca: "Vans",
    categoria: "Dama",
    precio: 1199,
    descripcion: "Lona negra con suela blanca.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/vans-authentic.jpg"
  },
  {
    id: 17,
    nombre: "Vans Old Skool Negro",
    marca: "Vans",
    categoria: "Dama",
    precio: 1499,
    descripcion: "El clásico de skate con franja lateral.",
    tallas: [22, 23, 24, 25, 26],
    imagen: "img/vans-old-skool.jpg"
  },
  {
    id: 18,
    nombre: "Converse Chuck Taylor Bota Blanco",
    marca: "Converse",
    categoria: "Caballero",
    precio: 1399,
    descripcion: "Bota de lona blanca que combina con todo.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/converse-bota-blanco.jpg"
  },
  {
    id: 19,
    nombre: "Puma RS Azul",
    marca: "Puma",
    categoria: "Caballero",
    precio: 2099,
    descripcion: "Estilo retro con amortiguación.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/puma-rs-azul.jpg"
  },
  {
    id: 20,
    nombre: "New Balance Clásico Gris",
    marca: "New Balance",
    categoria: "Caballero",
    precio: 1999,
    descripcion: "Gamuza gris, cómodo para diario.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/new-balance-gris.jpg"
  },
  {
    id: 21,
    nombre: "New Balance Verde Olivo",
    marca: "New Balance",
    categoria: "Caballero",
    precio: 2199,
    descripcion: "Diseño moderno y suela ligera.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/new-balance-verde.jpg"
  },
  {
    id: 22,
    nombre: "Reebok Running Neón",
    marca: "Reebok",
    categoria: "Caballero",
    precio: 1799,
    descripcion: "Para correr, con detalles neón.",
    tallas: [25, 26, 27, 28, 29],
    imagen: "img/reebok-running-neon.jpg"
  }
];
