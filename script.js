
const song = document.getElementById("song");

const playButton = document.getElementById("playButton");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.getElementById("progressTrack");

const currentTimeText = document.getElementById("currentTime");
const durationText = document.getElementById("duration");

const playerCaption = document.getElementById("playerCaption");


// SCREEN NAVIGATION

function goToScreen(number) {

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const selectedScreen = document.getElementById("screen" + number);

  if (selectedScreen) {
    selectedScreen.classList.add("active");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  if (number === 1) {
    createConfetti(100);
  }

  if (number === 4) {
    createConfetti(45);
  }

}


// SONG PLAY / PAUSE

function toggleSong() {

  if (song.paused) {

    song.play()
      .then(() => {

        playButton.textContent = "Ⅱ";

        playerCaption.textContent =
          "Playing a little piece of my heart...";

      })
      .catch(() => {

        playerCaption.textContent =
          "Please check that Song.mp3 is in the website folder.";

      });

  } else {

    song.pause();

    playButton.textContent = "▶";

    playerCaption.textContent =
      "Paused. Take your time ❤️";

  }

}


// FORMAT SONG TIME

function formatTime(seconds) {

  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);

  const remaining = Math.floor(seconds % 60);

  return minutes + ":" + String(remaining).padStart(2, "0");

}


// LOAD SONG DURATION

song.addEventListener("loadedmetadata", () => {

  durationText.textContent = formatTime(song.duration);

});


// UPDATE SONG PROGRESS

song.addEventListener("timeupdate", () => {

  if (!song.duration) {
    return;
  }

  const percentage =
    (song.currentTime / song.duration) * 100;

  progressFill.style.width = percentage + "%";

  currentTimeText.textContent =
    formatTime(song.currentTime);

});


// CLICK PROGRESS BAR TO SEEK

progressTrack.addEventListener("click", (event) => {

  if (!song.duration) {
    return;
  }

  const bounds = progressTrack.getBoundingClientRect();

  const position =
    (event.clientX - bounds.left) / bounds.width;

  song.currentTime = Math.max(
    0,
    Math.min(song.duration, position * song.duration)
  );

});


// WHEN SONG ENDS

song.addEventListener("ended", () => {

  playButton.textContent = "▶";

  playerCaption.textContent =
    "I hope you felt every word. ❤️";

  progressFill.style.width = "100%";

  currentTimeText.textContent =
    formatTime(song.duration);

  document.getElementById("songInstruction").textContent =
    "There's one last thing I want you to know...";

});


// SONG ERROR HANDLING

song.addEventListener("error", () => {

  playerCaption.textContent =
    "Couldn't load the song. Please check the Song.mp3 filename.";

});


// CONFETTI ANIMATION

function createConfetti(amount) {

  const container = document.getElementById("particles");

  const symbols = ["♡", "✧", "✿", "✨", "♥"];

  for (let i = 0; i < amount; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    particle.style.left =
      Math.random() * 100 + "vw";

    particle.style.animationDuration =
      (3 + Math.random() * 5) + "s";

    particle.style.animationDelay =
      Math.random() * 2 + "s";

    particle.style.fontSize =
      (12 + Math.random() * 18) + "px";

    particle.style.color = [
      "#c27c9b",
      "#c9a66b",
      "#b39acb"
    ][Math.floor(Math.random() * 3)];

    container.appendChild(particle);

    particle.addEventListener("animationend", () => {
      particle.remove();
    });

  }

}


// INITIAL BIRTHDAY CELEBRATION

createConfetti(80);
