const display = document.getElementById("display");
const padsByKey = new Map();

for (const pad of document.querySelectorAll("#pad-bank .drum-pad")) {
  const clip = pad.querySelector(".clip");
  let flashTimer;

  padsByKey.set(clip.id, pad);

  pad.addEventListener("click", () => {
    display.textContent = pad.dataset.sound;

    // Restart the clip so a quick second tap plays the sound again.
    clip.currentTime = 0;
    clip.play()?.catch((error) => {
      if (error.name !== "AbortError") {
        console.warn(`Could not play ${pad.dataset.sound}`, error);
      }
    });

    pad.classList.add("is-playing");
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => {
      pad.classList.remove("is-playing");
    }, 130);
  });
}

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;

  const pad = padsByKey.get(event.key.toUpperCase());

  if (pad) {
    event.preventDefault();
    pad.click();
  }
});
