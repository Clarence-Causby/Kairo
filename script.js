function playKairoIntro() {
  const kairoLine = document.getElementById("kairo-line");

  // Animate voice lines in sequence
  kairoLine.textContent = "Initializing Kairo protocol...";
  setTimeout(() => {
    kairoLine.textContent = "I am Kairo.";
  }, 1000);
  setTimeout(() => {
    kairoLine.textContent = "Protocol initialized.";
  }, 2500);
  setTimeout(() => {
    kairoLine.textContent = "Welcome, Commander.";
  }, 4000);

  // Play intro voice
  const audio = new Audio("kairo_intro.mp3");
  audio.play();
}

// Listen for button click
document.getElementById("summon-button").addEventListener("click", playKairoIntro);

// Optional: keyboard shortcut (press 'K' to summon)
document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === 'k') {
    playKairoIntro();
  }
});
