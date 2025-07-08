const lyrics = [
  "Desde que te vi, supe que eras para mí",
  "Tu sonrisa, tu mirar… me hacen suspirar",
  "Cada latido dice que estoy",
  "Enamorado tuyo"
];

function playSong() {
  document.getElementById("audio").play();
  document.getElementById("gif").style.display = "block";
  let i = 0;
  const container = document.getElementById("lyrics");
  container.innerHTML = "";
  const interval = setInterval(() => {
    if (i < lyrics.length) {
      const line = document.createElement("h1");
      line.textContent = lyrics[i];
      container.appendChild(line);
      i++;
    } else {
      clearInterval(interval);
    }
  }, 3000);
}