const NUMERO_WHATSAPP = "529516076387";

let categoriaActual = "Todos";
let carrito = [];

const listaProductos = document.getElementById("listaProductos");
const mensajeVacio = document.getElementById("mensajeVacio");
const buscador = document.getElementById("buscador");
const selectOrden = document.getElementById("ordenar");
const selectMarca = document.getElementById("marca");

const botonCarrito = document.getElementById("botonCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const panelCarrito = document.getElementById("panelCarrito");
const fondoOscuro = document.getElementById("fondoOscuro");
const cerrarCarrito = document.getElementById("cerrarCarrito");
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const nombreCliente = document.getElementById("nombreCliente");
const botonEnviar = document.getElementById("botonEnviar");
const botonVaciar = document.getElementById("botonVaciar");

const botonMenu = document.getElementById("botonMenu");
const menu = document.getElementById("menu");
const aviso = document.getElementById("aviso");

function formatoPrecio(numero) {
  return "$" + numero.toLocaleString("es-MX");
}

function mostrarProductos() {
  const texto = buscador.value.toLowerCase().trim();
  const orden = selectOrden.value;
  const marca = selectMarca.value;

  let resultado = productos.filter(function (producto) {
    const coincideCategoria = categoriaActual === "Todos" || producto.categoria === categoriaActual;
    const coincideMarca = marca === "Todas" || producto.marca === marca;
    const coincideTexto = producto.nombre.toLowerCase().includes(texto);
    return coincideCategoria && coincideMarca && coincideTexto;
  });

  if (orden === "menor") {
    resultado.sort(function (a, b) {
      return a.precio - b.precio;
    });
  } else if (orden === "mayor") {
    resultado.sort(function (a, b) {
      return b.precio - a.precio;
    });
  }

  listaProductos.innerHTML = "";

  if (resultado.length === 0) {
    mensajeVacio.style.display = "block";
    return;
  }
  mensajeVacio.style.display = "none";

  resultado.forEach(function (producto) {
    let opcionesTalla = "";
    producto.tallas.forEach(function (talla) {
      opcionesTalla += `<option value="${talla}">${talla}</option>`;
    });

    listaProductos.innerHTML += `
      <article class="tarjeta">
        <div class="tarjeta-imagen">
          <img src="${producto.imagen}" alt="${producto.nombre}" loading="lazy">
        </div>
        <div class="tarjeta-info">
          <div class="tarjeta-etiquetas">
            <span class="tarjeta-marca">${producto.marca}</span>
            <span class="tarjeta-categoria">${producto.categoria}</span>
          </div>
          <h3>${producto.nombre}</h3>
          <p>${producto.descripcion}</p>
          <p class="precio">${formatoPrecio(producto.precio)}</p>
          <div class="tarjeta-acciones">
            <select id="talla-${producto.id}" class="select-talla" aria-label="Talla">
              ${opcionesTalla}
            </select>
            <button class="boton boton-pequeno" onclick="agregarAlCarrito(${producto.id})">Agregar</button>
          </div>
        </div>
      </article>
    `;
  });
}

function cambiarCategoria(categoria, botonPresionado) {
  categoriaActual = categoria;

  const botones = document.querySelectorAll(".boton-categoria");
  botones.forEach(function (boton) {
    boton.classList.remove("activo");
  });
  botonPresionado.classList.add("activo");

  mostrarProductos();
}

function agregarAlCarrito(id) {
  const producto = productos.find(function (p) {
    return p.id === id;
  });

  const talla = document.getElementById("talla-" + id).value;

  const productoEnCarrito = carrito.find(function (item) {
    return item.id === id && item.talla === talla;
  });

  if (productoEnCarrito) {
    productoEnCarrito.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      nombre: producto.nombre,
      precio: producto.precio,
      talla: talla,
      cantidad: 1
    });
  }

  actualizarCarrito();
  mostrarAviso("✅ " + producto.nombre + " (talla " + talla + ") agregado");
}

function cambiarCantidad(indice, cambio) {
  carrito[indice].cantidad += cambio;

  if (carrito[indice].cantidad <= 0) {
    eliminarDelCarrito(indice);
    return;
  }
  actualizarCarrito();
}

function eliminarDelCarrito(indice) {
  carrito.splice(indice, 1);
  actualizarCarrito();
}

function vaciarCarrito() {
  if (carrito.length === 0) return;

  if (confirm("¿Seguro que quieres vaciar el carrito?")) {
    carrito = [];
    actualizarCarrito();
  }
}

function actualizarCarrito() {
  listaCarrito.innerHTML = "";
  let total = 0;
  let piezas = 0;

  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<p class="carrito-vacio">Tu carrito está vacío 🛒</p>`;
  }

  carrito.forEach(function (item, indice) {
    const subtotal = item.precio * item.cantidad;
    total = total + subtotal;
    piezas = piezas + item.cantidad;

    listaCarrito.innerHTML += `
      <div class="item-carrito">
        <div class="item-info">
          <h4>${item.nombre}</h4>
          <p>Talla ${item.talla} · ${formatoPrecio(item.precio)} c/u</p>
          <div class="item-cantidad">
            <button onclick="cambiarCantidad(${indice}, -1)" aria-label="Restar">−</button>
            <span>${item.cantidad}</span>
            <button onclick="cambiarCantidad(${indice}, 1)" aria-label="Sumar">+</button>
          </div>
        </div>
        <div class="item-derecha">
          <strong>${formatoPrecio(subtotal)}</strong>
          <button class="eliminar" onclick="eliminarDelCarrito(${indice})" aria-label="Eliminar">🗑️</button>
        </div>
      </div>
    `;
  });

  totalCarrito.textContent = formatoPrecio(total) + " MXN";
  contadorCarrito.textContent = piezas;
  botonEnviar.disabled = carrito.length === 0;

  guardarCarrito();
}

function guardarCarrito() {
  localStorage.setItem("carritoDestroyer", JSON.stringify(carrito));
}

function cargarCarrito() {
  const guardado = localStorage.getItem("carritoDestroyer");
  if (guardado) {
    return JSON.parse(guardado);
  }
  return [];
}

function enviarPedido() {
  if (carrito.length === 0) return;

  let mensaje = "¡Hola, Zapatería Destroyer! 👋\nQuiero hacer el siguiente pedido:\n\n";
  let total = 0;

  carrito.forEach(function (item, indice) {
    const subtotal = item.precio * item.cantidad;
    total = total + subtotal;
    mensaje += (indice + 1) + ". " + item.nombre +
               " | Talla " + item.talla +
               " | Cantidad: " + item.cantidad +
               " | " + formatoPrecio(subtotal) + "\n";
  });

  mensaje += "\n*Total: " + formatoPrecio(total) + " MXN*";

  const nombre = nombreCliente.value.trim();
  if (nombre !== "") {
    mensaje += "\n\nMi nombre es: " + nombre;
  }

  const enlace = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje);

  window.open(enlace, "_blank");
}

function abrirCarrito() {
  panelCarrito.classList.add("abierto");
  fondoOscuro.classList.add("visible");
}

function cerrarPanelCarrito() {
  panelCarrito.classList.remove("abierto");
  fondoOscuro.classList.remove("visible");
}

function alternarMenu() {
  menu.classList.toggle("abierto");
}

function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.classList.add("visible");

  setTimeout(function () {
    aviso.classList.remove("visible");
  }, 2500);
}

buscador.addEventListener("input", mostrarProductos);
selectOrden.addEventListener("change", mostrarProductos);
selectMarca.addEventListener("change", mostrarProductos);

botonCarrito.addEventListener("click", abrirCarrito);
cerrarCarrito.addEventListener("click", cerrarPanelCarrito);
fondoOscuro.addEventListener("click", cerrarPanelCarrito);
botonEnviar.addEventListener("click", enviarPedido);
botonVaciar.addEventListener("click", vaciarCarrito);
botonMenu.addEventListener("click", alternarMenu);

const enlacesMenu = document.querySelectorAll(".enlace-menu");
enlacesMenu.forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    menu.classList.remove("abierto");
  });
});

document.getElementById("anio").textContent = new Date().getFullYear();

carrito = cargarCarrito();
mostrarProductos();
actualizarCarrito();
