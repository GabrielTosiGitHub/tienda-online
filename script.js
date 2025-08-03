document.addEventListener("DOMContentLoaded", () => {
  const API_URL = "https://fakestoreapi.com/products";

  const contenedor = document.getElementById("productos-container");
  const botonesFiltro = document.querySelectorAll(".filter-btn");
  const cartCount = document.getElementById("cart-count");

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let todosLosProductos = [];

  // Obtener productos desde la API
  async function obtenerProductos() {
    try {
      const respuesta = await fetch(API_URL);
      todosLosProductos = await respuesta.json();
      mostrarProductos(todosLosProductos);
    } catch (error) {
      console.error("Error al obtener productos:", error);
      contenedor.innerHTML = "<p class='text-danger'>Error al cargar productos.</p>";
    }
  }

  // Mostrar productos en el DOM
  function mostrarProductos(productos) {
    contenedor.innerHTML = "";

    productos.forEach((producto) => {
      const card = document.createElement("div");
      card.className = "col-12 col-sm-6 col-md-4 col-lg-3";

      card.innerHTML = `
        <div class="card h-100">
          <img src="${producto.image}" class="card-img-top" alt="${producto.title}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${producto.title}</h5>
            <p class="card-text text-muted">$${producto.price}</p>
            <button class="btn btn-primary mt-auto" data-id="${producto.id}">Agregar al carrito</button>
          </div>
        </div>
      `;

      contenedor.appendChild(card);
    });

    activarBotonesAgregar();
  }

  // Activar botones de agregar al carrito
  function activarBotonesAgregar() {
    const botones = document.querySelectorAll(".card button");

    botones.forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.getAttribute("data-id"));
        const producto = todosLosProductos.find(p => p.id === id);

        if (producto) {
          agregarAlCarrito(producto);
        } else {
          console.error("Producto no encontrado con ID:", id);
        }
      });
    });
  }

  // Agregar al carrito
  function agregarAlCarrito(producto) {
    const existente = carrito.find(item => item.id === producto.id);

    if (existente) {
      existente.cantidad += 1;
    } else {
      carrito.push({ ...producto, cantidad: 1 });
    }

    guardarCarrito();
    actualizarContadorCarrito();
  }

  function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }

  function actualizarContadorCarrito() {
    cartCount.textContent = carrito.reduce((total, prod) => total + prod.cantidad, 0);
  }

  // Filtros por categoría
  botonesFiltro.forEach((btn) => {
    btn.addEventListener("click", () => {
      const categoria = btn.dataset.category;
      if (categoria === "all") {
        mostrarProductos(todosLosProductos);
      } else {
        const filtrados = todosLosProductos.filter(prod => prod.category === categoria);
        mostrarProductos(filtrados);
      }
    });
  });

  obtenerProductos();
  actualizarContadorCarrito();
});

// --- Reseñas simuladas ---
const reseñas = [
  {
    texto: "“Muy buenos productos y atención excelente. El envío fue rápido y todo llegó perfecto.”",
    autor: "Ana M."
  },
  {
    texto: "“Compré por primera vez y quedé encantado. Todo como en la descripción.”",
    autor: "Carlos G."
  },
  {
    texto: "“¡Excelente servicio! Rápido, claro y los productos de buena calidad.”",
    autor: "Lucía R."
  },
  {
    texto: "“Todo llegó en tiempo y forma. La calidad superó mis expectativas.”",
    autor: "Martín T."
  }
];

// Mostrar reseñas en el DOM
function mostrarReseñas() {
  const contenedor = document.getElementById("reseñas-container");
  contenedor.innerHTML = "";

  reseñas.forEach((item) => {
    const col = document.createElement("div");
    col.className = "col-md-4";

    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <p class="card-text">${item.texto}</p>
          <h6 class="card-subtitle mt-3 text-muted">— ${item.autor}</h6>
        </div>
      </div>
    `;

    contenedor.appendChild(col);
  });
}

// Ejecutar al cargar
document.addEventListener("DOMContentLoaded", mostrarReseñas);
