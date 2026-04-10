const mensajeBtn = document.getElementById("mensajeBtn");
const mensaje = document.getElementById("mensaje");
const contactForm = document.getElementById("contactForm");
const respuestaForm = document.getElementById("respuestaForm");

mensajeBtn.addEventListener("click", () => {
  mensaje.textContent =
    "Cada vez que respetas una señal de tránsito, ayudas a salvar una vida en República Dominicana.";
});

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;

  respuestaForm.textContent = `Gracias, ${nombre}. Tu compromiso con la seguridad vial también puede marcar la diferencia.`;

  contactForm.reset();
});