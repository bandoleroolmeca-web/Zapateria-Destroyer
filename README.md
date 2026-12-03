# 👟 Zapatería Destroyer — Sitio web con carrito de compras

**Proyecto Final de Desarrollo Web**

| | |
|---|---|
| **Alumno** | Kalid Rafael Rodríguez Silva |
| **Universidad** | Universidad Anáhuac Oaxaca |
| **Área temática** | Comercio electrónico local / Servicios |
| **Fecha de entrega** | 04 de diciembre de 2026 |

---

## 🔗 Enlaces y Entregables del Proyecto

| Entregable | Enlace / Estado |
|---|---|
| 🌐 **Sitio web publicado** (URL principal) | https://www.zapateriadestroyer.dpdns.org |
| 🌐 **Sitio web publicado** (Respaldo GitHub Pages) | https://bandoleroolmeca-web.github.io/Zapateria-Destroyer/ |
| 💻 **Repositorio con el código fuente** | https://github.com/bandoleroolmeca-web/Zapateria-Destroyer |
| 📄 **Documentación del proyecto** | Incluida en este documento |
| 🎤 **Presentación y demostración** | Lista para exposición en vivo del sitio y explicación técnica del código |

---

## 1. Descripción del Proyecto y Necesidad Atendida

**Zapatería Destroyer** es una tienda de calzado ubicada en el centro de Oaxaca de Juárez. Este proyecto consiste en el diseño, desarrollo y publicación de un catálogo web interactivo con carrito de compras orientado al sector comercio, que permite a los clientes:

- 👀 **Explorar** el catálogo de calzado con fotografías, precios y tallas disponibles.
- 🔍 **Buscar** modelos en tiempo real por nombre y filtrarlos por categoría, marca y orden de precio.
- 🛒 **Agregar** artículos a un carrito de compras persistente.
- 💬 **Generar y enviar** el pedido completo directamente al WhatsApp de la tienda.

### Problemática que resuelve

Muchas zapaterías locales operan exclusivamente en mostrador y carecen de presencia digital. Este sitio resuelve esa brecha permitiendo que los clientes consulten disponibilidad, modelos y precios desde cualquier dispositivo y concreten su compra mediante **WhatsApp** (el canal de comunicación más utilizado en Oaxaca).

De este modo, el negocio digitaliza sus ventas sin asumir los costos ni la complejidad de integrar pasarelas de pago bancarias.

### Datos del comercio

| | |
|---|---|
| 📱 **WhatsApp de pedidos** | +52 951 607 6387 |
| 📍 **Ubicación** | Mina #512, Oaxaca de Juárez, Oaxaca, México |
| 🕘 **Horario de atención** | Lunes a sábado de 9:00 a 19:00 hrs. |

---

## 2. Tecnologías Utilizadas

### Tecnologías base (Núcleo del desarrollo)

| Tecnología | Aplicación en el proyecto |
|---|---|
| **HTML5** | Estructura semántica del sitio: navegación, portada, catálogo dinámico, sección Nosotros, contacto y panel lateral de carrito. |
| **CSS** | Diseño minimalista (paleta blanco y azul), Flexbox, CSS Grid, variables CSS y *media queries* para interfaz responsiva. |
| **JavaScript** | Renderizado dinámico del catálogo, buscador en tiempo real, filtros combinados, lógica del carrito y construcción del mensaje de pedido. |

### Tecnologías adicionales y servicios en la nube (Valor agregado)

| Tecnología / Servicio | Aporte de valor al proyecto |
|---|---|
| **Web Storage API** (`localStorage`) | Persistencia de datos en el navegador para conservar los productos del carrito aunque el usuario recargue o cierre la pestaña. |
| **API de WhatsApp** (`wa.me`) | Integración directa que abre el chat comercial con el desglose codificado del pedido, tallas, cantidades y total. |
| **Google Fonts** | Carga optimizada de la tipografía Poppins para mejorar la legibilidad y estética visual. |
| **Git y GitHub** | Control de versiones y alojamiento público del código fuente. |
| **GitHub Pages** | Servicio de hosting estático gratuito en la nube para el despliegue continuo del sitio. |
| **DigitalPlat FreeDomain** | Gestión de DNS y asignación de dominio propio (`zapateriadestroyer.dpdns.org`) con certificado SSL/HTTPS. |

---

## 3. Arquitectura y Estructura del Proyecto

### Estructura de carpetas y archivos

```
Zapateria-Destroyer/
├── index.html          → Estructura principal de la página
├── README.md           → Documentación técnica y funcional del proyecto
├── css/
│   └── styles.css      → Hojas de estilo y reglas responsivas
├── js/
│   ├── productos.js    → Base de datos local de productos (arreglos de objetos)
│   └── app.js          → Lógica de negocio: filtros, carrito, persistencia y API de WhatsApp
└── img/                → Banco de 22 fotografías optimizadas de calzado
```

---

## 4. Uso de Inteligencia Artificial

En cumplimiento con los lineamientos del proyecto, se utilizó la IA como herramienta de guía y apoyo técnico durante el desarrollo para:

1. **Organización y arquitectura del proyecto:** orientación sobre cómo estructurar y separar correctamente los archivos del sitio (`index.html`, hojas de estilo en `css/`, imágenes en `img/` y la división entre los datos en `productos.js` y la lógica en `app.js`).

2. **Renderizado dinámico de tarjetas:** explicación detallada de cómo generar e inyectar automáticamente las tarjetas de productos en el HTML utilizando arreglos de objetos y plantillas literales en JavaScript.

3. **Vinculación con WhatsApp:** comprensión de cómo construir dinámicamente la URL de la API de WhatsApp (`wa.me`) y utilizar `encodeURIComponent()` para enviar el resumen del pedido con formato legible.

4. **Pruebas locales y persistencia (`localStorage`):** apoyo para entender el funcionamiento del entorno de pruebas local (`localhost`) y cómo almacenar y recuperar los productos del carrito en el navegador mediante `localStorage`.

5. **Despliegue y dominio personalizado:** acompañamiento paso a paso en el proceso de subir el repositorio a GitHub, activar GitHub Pages y configurar los registros DNS para vincular y cambiar al dominio propio (`zapateriadestroyer.dpdns.org`).

---

## 5. Créditos Visuales

Las fotografías de catálogo provienen de [Unsplash](https://unsplash.com) bajo su licencia gratuita de uso comercial y educativo.

**Autores:** dan carlson, Ryan Plomp, Hunter Johnson, Joseph Barrientos, Noémi Macavei-Katócz, Keenan Constance, Erik-Jan Leusink, Greg Rosenke, Eric Prouzet, Radek Skrzypczak, Fernanda Greppe, Mon Petit Chou Photography, mrchrisby, Andrew Itaga, Lucas Faragoza, Jessica Tuttle, Klim Musalimov, Nick Nice, Mnz, @felirbe y LexScope.

> Las marcas mencionadas pertenecen a sus respectivos propietarios y se emplean únicamente con fines descriptivos de catálogo.

---

**Zapatería Destroyer** · Mina #512, Oaxaca de Juárez, Oaxaca · 2026
