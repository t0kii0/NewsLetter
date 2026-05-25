const form =
document.getElementById("newsletter-form");

const popup =
document.getElementById("popup");

const cerrarPopup =
document.getElementById("cerrar-popup");

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const nombre =
    document.getElementById("nombre").value;

  const correo =
    document.getElementById("correo").value;

  const comentario =
    document.querySelector("textarea").value;

  const fuente =
    document.getElementById("fuente").value;

  const datos = {
    nombre,
    correo,
    comentario,
    fuente
  };

  console.log(datos);

  try {

    await fetch(
      "https://script.google.com/macros/s/AKfycbypwar9xGH8G6RZlPFotH9_X-aUAzci4Ya8HuhtVTxzeC9ecUa2W2SAVm80fwGFfdY/exec",
      {
        method: "POST",

        mode: "no-cors",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(datos)
      }
    );

    popup.style.display = "flex";

    form.reset();

  } catch(error) {

    console.error(error);

    alert("Ocurrió un error al enviar.");

  }

});

cerrarPopup.addEventListener("click", () => {

  popup.style.display = "none";

});
