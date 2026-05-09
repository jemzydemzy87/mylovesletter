/* script.js */

function openLetter() {
  const letter = document.getElementById("letter");
  const music = document.getElementById("bg-music");

  letter.style.display = "block";

  // play music safely (browser may block autoplay if not triggered)
  if (music) {
    music.play().catch(err => {
      console.log("Music play blocked:", err);
    });
  }
}