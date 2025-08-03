document.addEventListener("DOMContentLoaded", () => {
  const carritoContainer = document.getElementById("carrito-container");
  const totalCarrito = document.getElementById("total-carrito");
  const btnVaciar = document.getElementById("vaciar-carrito");

  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  function mostrarCarrito() {
    carritoContainer.innerHTML = "";

    if (carrito.length === 0) {
      carritoContainer.innerHTML = "<p class='text-center'>El carrito está vacío.</p>";
      totalCarrito.textContent = "0.00";
      return;
    }

    carrito.forEach((producto, index) => {
      const item = document.createElement("div");
      item.className = "col-12 col-md-6 col-lg-4";

      item.innerHTML = `
        <div class="card h-100">
          <img src="${producto.image}" class="card-img-top" alt="${producto.title}">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">${producto.title}</h5>
            <p class="card-text">$${producto.price} x ${producto.cantidad}</p>
            <p class="fw-bold">Subtotal: $${(producto.price * producto.cantidad).toFixed(2)}</p>
            <button class="btn btn-outline-danger mt-auto" data-index="${index}">Eliminar</button>
          </div>
        </div>
      `;

      carritoContainer.appendChild(item);
    });

    calcularTotal();
    activarBotonesEliminar();
  }

  function calcularTotal() {
    const total = carrito.reduce((sum, prod) => sum + prod.price * prod.cantidad, 0);
    totalCarrito.textContent = total.toFixed(2);
  }

  function activarBotonesEliminar() {
    const botonesEliminar = document.querySelectorAll(".btn-outline-danger");

    botonesEliminar.forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = parseInt(btn.getAttribute("data-index"));
        carrito.splice(index, 1);
        guardarYActualizar();
      });
    });
  }

  btnVaciar.addEventListener("click", () => {
    if (confirm("¿Estás seguro de vaciar el carrito?")) {
      carrito = [];
      guardarYActualizar();
    }
  });

  function guardarYActualizar() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
  }

  mostrarCarrito();
});
