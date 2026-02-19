# 📦 Sistema de Inventario en JavaScript (ES6+)

## 🧾 Descripción

Este proyecto corresponde a una **actividad práctica de Pensamiento Orientado a Objetos y ES6+ en JavaScript**, cuyo objetivo es simular un **sistema básico de inventario** utilizando estructuras modernas del lenguaje como **Map**, **Set**, **arrow functions**, **eventos del DOM** y **LocalStorage**.

El sistema permite gestionar productos y clientes de forma interactiva a través de botones y formularios, manteniendo la información incluso al recargar la página.

---

## 🎯 Objetivos del ejercicio

* Aplicar sintaxis moderna **ES6+**
* Utilizar **Map** para el inventario de productos
* Utilizar **Set** para el registro de clientes únicos
* Implementar **event listeners**
* Manipular el **DOM**
* Persistir datos con **LocalStorage**
* Aplicar lógica básica de inventario

---

## 🛠️ Tecnologías utilizadas

* HTML5
* JavaScript ES6+
* LocalStorage
* CSS (para estilos y toast)

---

## 📦 Funcionalidades

### 🔹 Inventario (Map)

* Agregar productos con cantidad
* Si el producto existe, el stock se **suma automáticamente**
* Buscar productos por clave
* Eliminar una **cantidad específica** del stock
* El producto se elimina automáticamente si el stock llega a **0**
* Visualización del total de productos

### 🔹 Clientes (Set)

* Agregar clientes únicos
* Buscar clientes
* Eliminar clientes
* Mostrar total de clientes registrados

### 🔹 Extras

* Mensajes tipo **Toast** para retroalimentación visual
* Validaciones de campos vacíos
* Persistencia de datos con **LocalStorage**

---

## 📂 Estructura del proyecto

```text
📁 intenvarioProductos
│── index.html
│── inventario.js
│── styles.css (opcional)
│── README.md
```

---

## ▶️ Uso

1. Abrir el archivo `index.html` en el navegador
2. Agregar productos indicando **clave** y **cantidad**
3. Usar los botones para buscar, agregar o eliminar stock
4. Gestionar clientes desde la sección correspondiente

Los datos se guardan automáticamente y se mantienen al recargar la página.

---

## 🧠 Conceptos aplicados

* `class`
* `Map` y `Set`
* `addEventListener`
* `arrow functions`
* `LocalStorage`
* Manipulación del DOM

---

💖 *Proyecto con fines educativos.*
