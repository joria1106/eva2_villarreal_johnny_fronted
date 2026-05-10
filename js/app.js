// BOTÓN HERO
const btnMostrarInfo = document.getElementById("btnMostrarInfo");
const mensajeHero = document.getElementById("mensajeHero");

btnMostrarInfo.addEventListener("click", () => {
  mensajeHero.innerText =
    "La Municipalidad de Cholchol fortalece sus canales digitales para entregar información clara, accesible y oportuna a la comunidad.";
});

// NAVBAR SCROLL
const navbar = document.getElementById("mainNavbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scroll");
  } else {
    navbar.classList.remove("navbar-scroll");
  }
});

// EFECTO HOVER TARJETAS
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {
  card.addEventListener("mouseover", () => {
    card.classList.add("activa");
  });

  card.addEventListener("mouseout", () => {
    card.classList.remove("activa");
  });
});

// NOTICIAS DINÁMICAS
const botonesNoticias = document.querySelectorAll(".btn-noticia");
const detalleNoticia = document.getElementById("detalleNoticia");

botonesNoticias.forEach((boton) => {
  boton.addEventListener("click", () => {
    const noticia = boton.dataset.noticia;

    detalleNoticia.classList.remove("d-none");

    detalleNoticia.innerHTML = `
      <strong>${noticia}</strong><br>
      Información municipal actualizada para la comunidad de Cholchol.
    `;
  });
});

// AGREGAR TRÁMITES
const btnAgregarTramite = document.getElementById("btnAgregarTramite");
const btnEliminarTramite = document.getElementById("btnEliminarTramite");
const listaTramites = document.getElementById("listaTramites");

let contador = 1;

btnAgregarTramite.addEventListener("click", () => {
  const nuevoTramite = document.createElement("li");

  nuevoTramite.classList.add("list-group-item");

  nuevoTramite.innerText = `Nuevo trámite municipal ${contador}`;

  listaTramites.appendChild(nuevoTramite);

  contador++;
});

// ELIMINAR TRÁMITE
btnEliminarTramite.addEventListener("click", () => {
  const items = listaTramites.querySelectorAll("li");

  if (items.length > 0) {
    listaTramites.removeChild(items[items.length - 1]);
  }
});

// FORMULARIO
const formContacto = document.getElementById("formContacto");

const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const direccion = document.getElementById("direccion");
const mensaje = document.getElementById("mensaje");
const terminos = document.getElementById("terminos");

const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorTelefono = document.getElementById("errorTelefono");
const errorDireccion = document.getElementById("errorDireccion");
const errorMensaje = document.getElementById("errorMensaje");
const errorTerminos = document.getElementById("errorTerminos");

const mensajeFormulario = document.getElementById("mensajeFormulario");

// VALIDAR NOMBRE
nombre.addEventListener("input", () => {
  if (nombre.value.trim() === "") {
    errorNombre.innerText = "El nombre es obligatorio.";
  } else {
    errorNombre.innerText = "";
  }
});

// VALIDAR CORREO
correo.addEventListener("input", () => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(correo.value)) {
    errorCorreo.innerText = "Ingrese un correo electrónico válido.";
  } else {
    errorCorreo.innerText = "";
  }
});

// VALIDAR TELÉFONO
telefono.addEventListener("input", () => {
  if (telefono.value.trim().length < 8) {
    errorTelefono.innerText = "Ingrese un número de teléfono válido.";
  } else {
    errorTelefono.innerText = "";
  }
});

// VALIDAR DIRECCIÓN
direccion.addEventListener("input", () => {
  if (direccion.value.trim().length < 5) {
    errorDireccion.innerText = "Ingrese una dirección válida.";
  } else {
    errorDireccion.innerText = "";
  }
});

// VALIDAR MENSAJE
mensaje.addEventListener("input", () => {
  if (mensaje.value.trim().length < 10) {
    errorMensaje.innerText = "El mensaje debe tener al menos 10 caracteres.";
  } else {
    errorMensaje.innerText = "";
  }
});

// VALIDAR TÉRMINOS
terminos.addEventListener("change", () => {
  if (!terminos.checked) {
    errorTerminos.innerText = "Debe aceptar los términos y condiciones.";
  } else {
    errorTerminos.innerText = "";
  }
});

// ENVIAR FORMULARIO
formContacto.addEventListener("submit", (e) => {
  e.preventDefault();

  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let formularioValido = true;

  if (nombre.value.trim() === "") {
    errorNombre.innerText = "El nombre es obligatorio.";
    formularioValido = false;
  }

  if (!regexCorreo.test(correo.value)) {
    errorCorreo.innerText = "Ingrese un correo electrónico válido.";
    formularioValido = false;
  }

  if (telefono.value.trim().length < 8) {
    errorTelefono.innerText = "Ingrese un número de teléfono válido.";
    formularioValido = false;
  }

  if (direccion.value.trim().length < 5) {
    errorDireccion.innerText = "Ingrese una dirección válida.";
    formularioValido = false;
  }

  if (mensaje.value.trim().length < 10) {
    errorMensaje.innerText = "El mensaje debe tener al menos 10 caracteres.";
    formularioValido = false;
  }

  if (!terminos.checked) {
    errorTerminos.innerText = "Debe aceptar los términos y condiciones.";
    formularioValido = false;
  }

  if (!formularioValido) {
    mensajeFormulario.classList.remove("d-none", "alert-success");
    mensajeFormulario.classList.add("alert-danger");
    mensajeFormulario.innerText =
      "Mensaje no enviado. Revise los campos marcados e intente nuevamente.";
    return;
  }

  mensajeFormulario.classList.remove("d-none", "alert-danger");
  mensajeFormulario.classList.add("alert-success");
  mensajeFormulario.innerText =
    "Mensaje enviado exitosamente. Gracias por contactar a la Municipalidad de Cholchol.";

errorNombre.innerText = "";
errorCorreo.innerText = "";
errorTelefono.innerText = "";
errorDireccion.innerText = "";
errorMensaje.innerText = "";
errorTerminos.innerText = "";

  formContacto.reset();
});

// FAQ DINÁMICA
const preguntasFaq = document.querySelectorAll(".pregunta-faq");
const respuestaFaq = document.getElementById("respuestaFaq");

preguntasFaq.forEach((pregunta) => {
  pregunta.addEventListener("click", () => {
    const textoPregunta = pregunta.innerText;
    const textoRespuesta = pregunta.dataset.respuesta;

    respuestaFaq.innerHTML = `
      <h3 class="h5 fw-bold">${textoPregunta}</h3>
      <p class="mb-0">${textoRespuesta}</p>
    `;
  });
});

// BOTÓN VOLVER ARRIBA
const btnSubir = document.getElementById("btnSubir");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    btnSubir.classList.add("mostrar");
  } else {
    btnSubir.classList.remove("mostrar");
  }
});

btnSubir.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});