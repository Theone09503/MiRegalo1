// index.html
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btnRegalo');
  if (btn) {
    btn.addEventListener('click', () => {
      window.location.href = 'flor.html';
    });
  }
});

//flor.html
const mensaje = "Te Deseo Lo Mejor Para Tu Primer Dia de Trabajo En Alemania Te Amo💖"; // <-- Cambia esto por tu mensaje
const h2 = document.getElementById("mensaje");

let i = 0;

function escribirMensaje() {
  if (i < mensaje.length) {
    h2.innerHTML += mensaje.charAt(i);
    h2.style.opacity = 1; // Asegura que el mensaje sea visible
    i++;
    setTimeout(escribirMensaje, 100); // velocidad de escritura
  }
}

escribirMensaje();
