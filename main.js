
//DOME
const palabraElemento = document.getElementById("palabra");
const erroresElemento = document.getElementById("errores");
const usadasElemento = document.getElementById("usadas");
const mensaje = document.getElementById("mensaje");
const teclado = document.getElementById("teclado");
const reiniciar = document.getElementById("reiniciar");

const piezas = [
  document.getElementById("cabeza"),
  document.getElementById("cuerpo"),
  document.getElementById("brazo-izq"),
  document.getElementById("brazo-der"),
  document.getElementById("pierna-izq"),
  document.getElementById("pierna-der")
];

const palabraSecreta = "JUEGO";
let letrasCorrectas = [];
let letrasUsadas = [];
let errores = 0;

// MOSTRAR PALABRA
function mostrarPalabra() {

  palabraElemento.innerHTML = "";

  palabraSecreta.split("").forEach(letra => {

    const div = document.createElement("div");

    div.classList.add("letra");

    if (letrasCorrectas.includes(letra)) {
      div.textContent = letra;
    }

    palabraElemento.appendChild(div);

  });

}

mostrarPalabra();

// BOTONES
const botones = teclado.querySelectorAll("button");

botones.forEach(boton => {

  boton.addEventListener("click", () => {

    const letra = boton.textContent;

    boton.disabled = true;

    letrasUsadas.push(letra);

    usadasElemento.textContent = letrasUsadas.join(", ");

    if (palabraSecreta.includes(letra)) {

      letrasCorrectas.push(letra);

      mostrarPalabra();

      verificarVictoria();

    } else {

      errores++;

      erroresElemento.textContent = errores;

      piezas[errores - 1].classList.remove("oculto");

      verificarDerrota();

    }

  });

});

// VICTORIA
function verificarVictoria() {

  const ganadas = palabraSecreta
    .split("")
    .every(letra => letrasCorrectas.includes(letra));

  if (ganadas) {

    mensaje.style.display = "block";

    mensaje.textContent = "¡Ganaste!";

    mensaje.classList.add("victoria");

    desactivarBotones();

  }

}

// DERROTA
function verificarDerrota() {

  if (errores === 6) {

    mensaje.style.display = "block";

    mensaje.textContent = `Perdiste. La palabra era ${palabraSecreta}`;

    mensaje.classList.add("derrota");

    desactivarBotones();

  }

}

// DESACTIVAR
function desactivarBotones() {

  botones.forEach(boton => {
    boton.disabled = true;
  });

}

// REINICIAR
reiniciar.addEventListener("click", () => {

  location.reload();

});
