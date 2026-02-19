'use strict';

/* ================= UTILIDADES ================= */

// 🔥 MEJORA: Convierte la clave escrita para que Map soporte number / boolean
function convertirClave(valor) {
  if (valor === "true") return true;
  if (valor === "false") return false;
  if (!isNaN(valor) && valor !== "") return Number(valor);
  return valor;
}

// Toast simple
function mostrarToast(texto, tipo = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${tipo}`;
  toast.textContent = texto;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

/* ================= MAP ================= */

const inventario = new Map();

// LocalStorage Map
function guardarInventario() {
  localStorage.setItem(
    "inventario",
    JSON.stringify(Array.from(inventario.entries()))
  );
}

function cargarInventario() {
  const data = localStorage.getItem("inventario");
  if (data) {
    inventario.clear();
    JSON.parse(data).forEach(([k, v]) => inventario.set(k, v));
  } else {
    inventario.set("pan", 50);
    inventario.set(1, 20);
    inventario.set(true, 10);
  }
}

/* ================= SET ================= */

const clientes = new Set();

// LocalStorage Set
function guardarClientes() {
  localStorage.setItem(
    "clientes",
    JSON.stringify(Array.from(clientes))
  );
}

function cargarClientes() {
  const data = localStorage.getItem("clientes");
  if (data) {
    clientes.clear();
    JSON.parse(data).forEach(c => clientes.add(c));
  } else {
    clientes.add("Juan Pérez");
    clientes.add("María Gómez");
  }
}

/* ================= DOM ================= */

document.addEventListener("DOMContentLoaded", () => {

  // ----- MAP DOM -----
  const inputClave = document.getElementById("clave");
  const inputValor = document.getElementById("valor");
  const btnAgregar = document.getElementById("agregar-map");
  const btnBuscar = document.getElementById("buscar-map");
  const btnEliminar = document.getElementById("eliminar-map");
  const listaMap = document.getElementById("lista-map");

  // ----- SET DOM -----
  const inputCliente = document.getElementById("cliente");
  const btnAgregarCliente = document.getElementById("agregar-cliente");
  const btnBuscarCliente = document.getElementById("buscar-cliente");
  const btnEliminarCliente = document.getElementById("eliminar-cliente");
  const listaSet = document.getElementById("lista-set");

  /* ===== MAP EVENTOS ===== */

  //   Agregar producto o actualizar stock
  btnAgregar.addEventListener("click", () => {
    if (!inputClave.value || !inputValor.value) {
        mostrarToast("⚠️ Debes completar ambos campos", "error");
        return;
    }

    const clave = convertirClave(inputClave.value.trim());
    const cantidad = Number(inputValor.value);

    // 🔥 MEJORA DE INVENTARIO
    if (inventario.has(clave)) {
        const stockActual = inventario.get(clave);
        inventario.set(clave, stockActual + cantidad);
        mostrarToast("➕ Stock actualizado", "success");
    } else {
        inventario.set(clave, cantidad);
        mostrarToast("✅ Producto agregado", "success");
    }

    guardarInventario();
    actualizarListaMap();

    inputClave.value = "";
    inputValor.value = "";
  });

//   Buscar producto por clave
  btnBuscar.addEventListener("click", () => {
    if (!inputClave.value) {
      mostrarToast("⚠️ Ingresa una clave para buscar", "error");
      return;
    }

    const clave = convertirClave(inputClave.value.trim());
    inventario.has(clave)
      ? mostrarToast(`🔍 ${clave}: ${inventario.get(clave)}`, "info")
      : mostrarToast("❌ Clave no encontrada", "error");
  });

//   Eliminar producto o reducir stock
  btnEliminar.addEventListener("click", () => {
    if (!inputClave.value || !inputValor.value) {
        mostrarToast("⚠️ Indica producto y cantidad a eliminar", "error");
        return;
    }

    const clave = convertirClave(inputClave.value.trim());
    const cantidad = Number(inputValor.value);

    if (!inventario.has(clave)) {
        mostrarToast("❌ Producto no existe", "error");
        return;
    }

    const stockActual = inventario.get(clave);
    
    // 🔥 MEJORA Eliminar producto por cantidades
    if (cantidad >= stockActual) {
        inventario.delete(clave);
        mostrarToast("🗑️ Producto eliminado (stock llegó a 0)", "info");
    } else {
        inventario.set(clave, stockActual - cantidad);
        mostrarToast("➖ Stock reducido correctamente", "success");
    }

    guardarInventario();
    actualizarListaMap();

    inputClave.value = "";
    inputValor.value = "";
    });

    // Actualizar lista de inventario en el DOM
  function actualizarListaMap() {
    listaMap.innerHTML = "";
    for (let [clave, valor] of inventario) {
      listaMap.innerHTML += `<div class="item">📦 ${clave} → ${valor}</div>`;
    }
    listaMap.innerHTML += `<div class="resaltar">Total productos: ${inventario.size}</div>`;
  }

  /* ===== SET EVENTOS ===== */

//   Agregar cliente
  btnAgregarCliente.addEventListener("click", () => {
    const nombre = inputCliente.value.trim();
    if (!nombre) {
      mostrarToast("⚠️ Ingresa un nombre", "error");
      return;
    }

    clientes.add(nombre);
    guardarClientes();
    actualizarListaSet();

    mostrarToast("👤 Cliente agregado", "success");
    inputCliente.value = "";
  });

//   Buscar cliente
  btnBuscarCliente.addEventListener("click", () => {
    const nombre = inputCliente.value.trim();
    clientes.has(nombre)
      ? mostrarToast("🔍 Cliente encontrado", "info")
      : mostrarToast("❌ Cliente no registrado", "error");
  });

//   Eliminar cliente
  btnEliminarCliente.addEventListener("click", () => {
    const nombre = inputCliente.value.trim();
    clientes.delete(nombre)
      ? mostrarToast("🗑️ Cliente eliminado", "success")
      : mostrarToast("❌ Cliente no existe", "error");

    guardarClientes();
    actualizarListaSet();
  });

    // Actualizar lista de clientes en el DOM
  function actualizarListaSet() {
    listaSet.innerHTML = "";
    for (let cliente of clientes) {
      listaSet.innerHTML += `<div class="item">👤 ${cliente}</div>`;
    }
    listaSet.innerHTML += `<div class="resaltar">Clientes únicos: ${clientes.size}</div>`;
  }

  /*  Inicializar */
  cargarInventario();
  cargarClientes();
  actualizarListaMap();
  actualizarListaSet();
});
