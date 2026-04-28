// 📸 carrusel automático
let index = 0;
const fotos = document.querySelectorAll(".foto");

setInterval(() => {
  fotos[index].classList.remove("active");
  index = (index + 1) % fotos.length;
  fotos[index].classList.add("active");
}, 2500);

// 🎁 iniciar todo
function iniciarSorpresa() {
  
  // 🎵 activar música (IMPORTANTE en celular)
  const musica = document.getElementById("musica");
  musica.play();

  // 💖 corazones
  for (let i = 0; i < 40; i++) {
    let corazon = document.createElement("div");
    corazon.classList.add("corazon");
    corazon.innerHTML = "💖";

    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.animationDuration = (Math.random() * 3 + 2) + "s";

    document.getElementById("corazones").appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 4000);
  }
}