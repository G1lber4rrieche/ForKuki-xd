const dedication = [
  "Kuki corazón,",
  "desde que te conocí mi mundo se llenó de emociones hermosas",
  "que me hacen despertar cada día con ganas de vivir.",
  "Eres especial, única,",
  "y cada parte de ti —tus celos, tus rabietas, tu forma de ser— me encanta.",
  "La distancia no es un obstáculo para lo que siento,",
  "porque lo que hay entre nosotros no conoce fronteras.",
  "No importa lo que diga la gente,",
  "siempre estaré para ti y sé que tú también para mí.",
  "Tal vez ahora no pueda llenarte de lujos,",
  "pero el tiempo nos dará el mejor regalo: un futuro juntos.",
  "Quiero tenerte cerca, sentirte mía,",
  "y seguir construyendo esto tan bonito que estamos creando.",
  "Tus ocurrencias, tus celos, tus enojos, tus sonrisas…",
  "todo de ti me encanta, porque todo eso eres tú.",
  "y ya eso es todo la musica seguira sonando :)"
];

function playSong() {
    document.querySelector("button").style.display = "none"; 
  const audio = document.getElementById("audio");
  const gif1 = document.getElementById("gif1");
  const gif2 = document.getElementById("gif2");
  const container = document.getElementById("lyrics");

  const cookies = document.querySelectorAll(".cookie");
cookies.forEach(cookie => {
  cookie.classList.add("animar");
});


  container.innerHTML = "<h1 style='margin-bottom: 10px;'>Te quiero, Kuki 💖</h1>";
  setTimeout(() => {
    container.innerHTML = "<h1 style='margin-bottom: 10px;'>esperate! no te vayas aun...</h1>";
  }, 3000);

  audio.play();
  gif1.style.display = "block";

  setTimeout(() => {
    gif1.style.display = "none";
    gif2.style.display = "block";
  }, 4000);


  let i = 0;
  const interval = setInterval(() => {
    if (i < dedication.length) {
      const line = document.createElement("h1");
      line.textContent = dedication[i];
      container.innerHTML = "<h1 style='margin-bottom: 10px;'>Te quiero, Kuki 💖</h1>"; // Reescribe mensaje de amor :)
      container.appendChild(line);
      i++;
    } else {
      clearInterval(interval);
    }
  }, 3000);

  container.innerHTML = "<h1 style='margin-bottom: 10px;'>Jugamos Ow?</h1><br><h1>-COQUETEO INTENSO💖-</h1>";

}


