/* ==========================================
   EMANUELITO CC - HACKER BLUE JAVASCRIPT
========================================== */

/* ==========================================
   INFORMACIÓN DE LOS PROGRAMAS
========================================== */

const programas = [
  {
    titulo: "888 RAT V1.3.3",
    imagen: "img/pc gama alta.jpg",
    descripcion:
      "Bienvenidos a los juguetes de BRISA, este contenido es mas informativo y entretenido para la comunidad. Con el fin de ayudar a entender el funcionamiento de estos programas, Deseamos que su experiencia sea gratificante. Muchas gracias.",
  },

  {
    titulo: "APPS DATA MEDIA",
    imagen: "img/pc gama media.jpg",
    descripcion:
      "Bienvenido a la sección MEDIA. Descubre juegos y aplicaciones seleccionados para equipos de gama media.",
  },

  {
    titulo: "APPS DATA BAJA",
    imagen: "img/pc gama media.jpg",
    descripcion:
      "Bienvenido a la sección BAJA. Encuentra programas y aplicaciones que pueden funcionar en equipos con recursos limitados.",
  },
];

/* ==========================================
   ELEMENTOS DEL MODAL
========================================== */

const modal = document.getElementById("modal");

const modalTitulo = document.getElementById("modal-titulo");

const modalImagen = document.getElementById("modal-imagen");

const modalDescripcion = document.getElementById("modal-descripcion");

/* ==========================================
   ABRIR VENTANA EMERGENTE
========================================== */

function abrirModal(indice) {
  const programa = programas[indice];

  if (!programa || !modal) {
    return;
  }

  modalTitulo.textContent = programa.titulo;

  modalImagen.src = programa.imagen;

  modalImagen.alt = programa.titulo;

  modalDescripcion.textContent = programa.descripcion;

  modal.style.display = "flex";

  document.body.style.overflow = "hidden";
}

/* ==========================================
   CERRAR VENTANA EMERGENTE
========================================== */

function cerrarModal() {
  if (!modal) {
    return;
  }

  modal.style.display = "none";

  document.body.style.overflow = "";
}

/* ==========================================
   CERRAR AL HACER CLIC FUERA
========================================== */

modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    cerrarModal();
  }
});

/* ==========================================
   CERRAR CON LA TECLA ESCAPE
========================================== */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    cerrarModal();
  }
});

/* ==========================================
   FORMULARIO DE CONTACTO
========================================== */

const formulario = document.querySelector("#Contacto form");

if (formulario) {
  formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    alert("¡Gracias por comunicarte con Emanuelito CC! 💙");

    formulario.reset();
  });
}

/* ==========================================
   MENSAJE EN CONSOLA
========================================== */

console.log(
  "%c EMANUELITO CC ",
  "background: #030814; color: #00d9ff; font-size: 20px; font-weight: bold; padding: 10px;",
);

console.log(
  "%c Sistema iniciado correctamente.",
  "color: #00aaff; font-size: 13px;",
);
