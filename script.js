const invitation = document.querySelector("#invitation");
const stage = document.querySelector("#envelope-stage");
const envelope = document.querySelector("#envelope");
const letterCopy = document.querySelector("#letter-copy");
const continueButton = document.querySelector("#continue-button");
const status = document.querySelector("#interaction-status");
const particles = document.querySelector("#particles");
const chapterTwo = document.querySelector("#chapter-two");
const chapterTitle = document.querySelector("#chapter-title");
const chapterStatus = document.querySelector("#chapter-status");
const chapterTwoContinue = document.querySelector("#chapter-two-continue");
const thoughtCardToggles = document.querySelectorAll(".thought-card-toggle");
const chapterThree = document.querySelector("#chapter-three");
const chapterThreeTitle = document.querySelector("#chapter-three-title");
const chapterThreeStatus = document.querySelector("#chapter-three-status");
const chapterThreeContinue = document.querySelector("#chapter-three-continue");
const truthToggles = document.querySelectorAll(".truth-toggle");
const chapterFour = document.querySelector("#chapter-four");
const chapterFourTitle = document.querySelector("#chapter-four-title");
const chapterFourContinue = document.querySelector("#chapter-four-continue");
const chapterFive = document.querySelector("#chapter-five");
const songTitle = document.querySelector("#song-title");
const chapterFiveContinue = document.querySelector("#chapter-five-continue");
const songToggle = document.querySelector("#song-toggle");
const songToggleLabel = document.querySelector("#song-toggle-label");
const songPlayerMessage = document.querySelector("#song-player-message");
const songFallbackLink = document.querySelector("#song-fallback-link");
const songStatus = document.querySelector("#song-status");
const chapterSix = document.querySelector("#chapter-six");
const chapterSixTitle = document.querySelector("#chapter-six-title");
const memoryPhotoButtons = document.querySelectorAll(".memory-photo-button");
const memoryLightbox = document.querySelector("#memory-lightbox");
const memoryLightboxImage = document.querySelector("#memory-lightbox-image");
const memoryLightboxClose = document.querySelector("#memory-lightbox-close");
const chapterSixContinue = document.querySelector("#chapter-six-continue");
const chapterSeven = document.querySelector("#chapter-seven");
const chapterSevenTitle = document.querySelector("#chapter-seven-title");
const goldenHeartButton = document.querySelector("#golden-heart-button");
const surprisePrelude = document.querySelector("#surprise-prelude");
const surpriseReveal = document.querySelector("#surprise-reveal");
const surpriseStatus = document.querySelector("#surprise-status");
const surpriseFooter = document.querySelector("#surprise-footer");
const chapterSevenContinue = document.querySelector("#chapter-seven-continue");
const chapterEight = document.querySelector("#chapter-eight");
const chapterEightTitle = document.querySelector("#chapter-eight-title");
const message =
  "I wanted to create a little space where I could share a few things with you. Nothing complicated, just something made with sincerity.";
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let youtubeApiPromise = null;
let songPlayer = null;
let songPlayerReady = false;
let songPlayerInitializationStarted = false;

function addParticles() {
  const fragment = document.createDocumentFragment();
  const count = reducedMotion.matches ? 0 : 26;

  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement("span");
    const duration = 7 + Math.random() * 9;
    particle.className = "particle";
    particle.style.setProperty("--x", `${Math.random() * 100}%`);
    particle.style.setProperty("--y", `${48 + Math.random() * 48}%`);
    particle.style.setProperty("--size", `${1 + Math.random() * 2}px`);
    particle.style.setProperty("--duration", `${duration}s`);
    particle.style.setProperty("--delay", `${-Math.random() * duration}s`);
    particle.style.setProperty("--drift", `${Math.round(Math.random() * 36 - 18)}px`);
    particle.style.setProperty("--opacity", `${0.16 + Math.random() * 0.34}`);
    fragment.append(particle);
  }

  particles.append(fragment);
}

function prepareMessage() {
  const fragment = document.createDocumentFragment();
  const words = message.split(" ");
  words.forEach((word, index) => {
    const span = document.createElement("span");
    span.className = "word";
    span.textContent = word;
    span.style.setProperty("--word-delay", `${index * 65}ms`);
    fragment.append(span);
    if (index < words.length - 1) fragment.append(document.createTextNode(" "));
  });
  letterCopy.append(fragment);
}

function openEnvelope() {
  if (stage.classList.contains("is-open")) return;

  stage.classList.add("is-open");
  envelope.setAttribute("aria-expanded", "true");
  envelope.setAttribute("aria-label", "Envelope opened");
  envelope.disabled = true;
  status.textContent = "The letter is opening.";

  const revealDelay = reducedMotion.matches ? 50 : 1550;
  const readyDelay = reducedMotion.matches ? 250 : 4100;

  window.setTimeout(() => {
    stage.classList.add("is-reading");
    status.textContent = message;
  }, revealDelay);

  window.setTimeout(() => {
    stage.classList.add("is-ready");
  }, readyDelay);
}

function showChapterTwo() {
  if (continueButton.disabled) return;

  continueButton.disabled = true;
  invitation.classList.add("is-transitioning");

  window.setTimeout(() => {
    invitation.hidden = true;
    chapterTwo.hidden = false;
    chapterTwo.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    chapterTitle.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}

function toggleThoughtCard(event) {
  const toggle = event.currentTarget;
  const card = toggle.closest(".thought-card");
  const messagePanel = document.querySelector(`#${toggle.getAttribute("aria-controls")}`);
  const isExpanded = toggle.getAttribute("aria-expanded") === "true";
  const nextExpanded = !isExpanded;

  toggle.setAttribute("aria-expanded", String(nextExpanded));
  card.classList.toggle("is-open", nextExpanded);
  messagePanel.setAttribute("aria-hidden", String(!nextExpanded));
  chapterStatus.textContent = nextExpanded
    ? messagePanel.textContent
    : `${toggle.querySelector(".thought-card-title").textContent} closed.`;
}

function showChapterThree() {
  if (chapterTwoContinue.disabled) return;

  chapterTwoContinue.disabled = true;
  chapterTwo.classList.add("is-transitioning");

  window.setTimeout(() => {
    chapterTwo.hidden = true;
    chapterThree.hidden = false;
    chapterThree.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    chapterThreeTitle.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}

function toggleTruth(event) {
  const toggle = event.currentTarget;
  const item = toggle.closest(".truth-item");
  const messagePanel = document.querySelector(`#${toggle.getAttribute("aria-controls")}`);
  const nextExpanded = toggle.getAttribute("aria-expanded") !== "true";

  toggle.setAttribute("aria-expanded", String(nextExpanded));
  item.classList.toggle("is-open", nextExpanded);
  messagePanel.setAttribute("aria-hidden", String(!nextExpanded));
  chapterThreeStatus.textContent = nextExpanded
    ? messagePanel.textContent
    : `${toggle.querySelector(".truth-title").textContent} closed.`;
}

function showChapterFive() {
  if (chapterFourContinue.disabled) return;

  chapterFourContinue.disabled = true;
  chapterFour.classList.add("is-transitioning");

  window.setTimeout(() => {
    chapterFour.hidden = true;
    chapterFive.hidden = false;
    chapterFive.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    songTitle.focus({ preventScroll: true });
    initializeSongPlayer();
  }, reducedMotion.matches ? 0 : 420);
}

function loadYouTubeApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const previousCallback = window.onYouTubeIframeAPIReady;
    const timeout = window.setTimeout(() => {
      reject(new Error("The YouTube API took too long to load."));
    }, 15000);

    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timeout);
      if (typeof previousCallback === "function") previousCallback();
      resolve(window.YT);
    };

    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    script.onerror = () => {
      window.clearTimeout(timeout);
      reject(new Error("The YouTube API could not be loaded."));
    };
    document.head.append(script);
  });

  return youtubeApiPromise;
}

function showSongError(message) {
  songPlayerReady = false;
  chapterFive.classList.remove("is-playing");
  songToggle.disabled = true;
  songToggleLabel.textContent = "PLAYER UNAVAILABLE";
  songPlayerMessage.textContent = message;
  songPlayerMessage.hidden = false;
  songFallbackLink.hidden = false;
  songStatus.textContent = message;
}

function handleSongPlayerState(event) {
  if (event.data === window.YT.PlayerState.PLAYING) {
    chapterFive.classList.add("is-playing");
    songToggleLabel.textContent = "PAUSE";
    songStatus.textContent = "The song is playing.";
  } else if (
    event.data === window.YT.PlayerState.PAUSED ||
    event.data === window.YT.PlayerState.ENDED
  ) {
    chapterFive.classList.remove("is-playing");
    songToggleLabel.textContent = "PLAY OUR SONG";
    songStatus.textContent = event.data === window.YT.PlayerState.ENDED
      ? "The song has ended. Select Play our song to listen again."
      : "The song is paused.";
  } else if (event.data === window.YT.PlayerState.BUFFERING) {
    songStatus.textContent = "The song is buffering.";
  }
}

function initializeSongPlayer() {
  if (songPlayerInitializationStarted) return;

  songPlayerInitializationStarted = true;
  songToggle.disabled = true;
  songStatus.textContent = "Connecting to the official YouTube player.";

  loadYouTubeApi()
    .then(() => {
      songPlayer = new window.YT.Player("youtube-player", {
        width: 280,
        height: 200,
        videoId: "kNIr14EyTaY",
        playerVars: {
          autoplay: 0,
          controls: 1,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady(event) {
            songPlayerReady = true;
            songToggle.disabled = false;
            songToggleLabel.textContent = "PLAY OUR SONG";
            songStatus.textContent = "The official player is ready. Playback will begin when you press Play our song.";
            event.target.getIframe().title = "Official YouTube video for Ya Hayat Al Roh";
          },
          onStateChange: handleSongPlayerState,
          onError(event) {
            const unavailableCodes = [100, 101, 150];
            const errorMessage = unavailableCodes.includes(event.data)
              ? "This video cannot be played here. Open the official song on YouTube instead."
              : "The YouTube player could not play this video. Please try the official link.";
            showSongError(errorMessage);
          },
        },
      });
    })
    .catch(() => {
      showSongError("The YouTube player could not load. Check your connection or open the official song directly.");
    });
}

function toggleSongPlayback() {
  if (!songPlayerReady || !songPlayer) return;

  if (songPlayer.getPlayerState() === window.YT.PlayerState.PLAYING) {
    songPlayer.pauseVideo();
  } else {
    songPlayer.playVideo();
  }
}

function showChapterSix() {
  if (chapterFiveContinue.disabled) return;

  chapterFiveContinue.disabled = true;
  chapterFive.classList.add("is-transitioning");

  window.setTimeout(() => {
    chapterFive.hidden = true;
    chapterSix.hidden = false;
    chapterSix.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    chapterSixTitle.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}

function openMemoryPhoto(event) {
  const image = event.currentTarget.querySelector("img");
  memoryLightboxImage.src = image.currentSrc || image.src;
  memoryLightboxImage.alt = image.alt;
  memoryLightbox.showModal();
  memoryLightboxClose.focus();
}

function showChapterSeven() {
  if (chapterSixContinue.disabled) return;

  chapterSixContinue.disabled = true;
  chapterSix.classList.add("is-transitioning");

  window.setTimeout(() => {
    chapterSix.hidden = true;
    chapterSeven.hidden = false;
    chapterSeven.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    chapterSevenTitle.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}

function revealSurprise() {
  if (
    chapterSeven.classList.contains("is-revealing") ||
    chapterSeven.classList.contains("is-revealed")
  ) return;

  goldenHeartButton.setAttribute("aria-expanded", "true");
  chapterSeven.classList.add("is-revealing");
  surpriseStatus.textContent = "Your surprise is being revealed.";

  window.setTimeout(() => {
    goldenHeartButton.disabled = true;
    surprisePrelude.hidden = true;
    surpriseReveal.hidden = false;
    surpriseFooter.hidden = false;
    chapterSeven.classList.add("is-revealed");
    surpriseStatus.textContent = "There you are, my favorite memory.";
  }, reducedMotion.matches ? 0 : 650);
}

function showChapterEight() {
  if (chapterSevenContinue.disabled) return;

  chapterSevenContinue.disabled = true;
  chapterSeven.classList.add("is-transitioning");

  window.setTimeout(() => {
    chapterSeven.hidden = true;
    chapterEight.hidden = false;
    chapterEight.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    chapterEightTitle.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}

function showChapterFour() {
  if (chapterThreeContinue.disabled) return;

  chapterThreeContinue.disabled = true;
  chapterThree.classList.add("is-transitioning");

  window.setTimeout(() => {
    chapterThree.hidden = true;
    chapterFour.hidden = false;
    chapterFour.classList.add("is-current");
    window.scrollTo({
      top: 0,
      behavior: reducedMotion.matches ? "auto" : "smooth",
    });
    chapterFourTitle.focus({ preventScroll: true });
  }, reducedMotion.matches ? 0 : 420);
}

addParticles();
prepareMessage();
envelope.addEventListener("click", openEnvelope);
continueButton.addEventListener("click", showChapterTwo);
chapterTwoContinue.addEventListener("click", showChapterThree);
chapterThreeContinue.addEventListener("click", showChapterFour);
thoughtCardToggles.forEach((toggle) => {
  toggle.addEventListener("click", toggleThoughtCard);
});
truthToggles.forEach((toggle) => {
  toggle.addEventListener("click", toggleTruth);
});
chapterFourContinue.addEventListener("click", showChapterFive);
songToggle.addEventListener("click", toggleSongPlayback);
chapterFiveContinue.addEventListener("click", showChapterSix);
memoryPhotoButtons.forEach((button) => {
  button.addEventListener("click", openMemoryPhoto);
});
memoryLightboxClose.addEventListener("click", () => memoryLightbox.close());
memoryLightbox.addEventListener("click", (event) => {
  if (event.target === memoryLightbox) memoryLightbox.close();
});
chapterSixContinue.addEventListener("click", showChapterSeven);
goldenHeartButton.addEventListener("click", revealSurprise);
chapterSevenContinue.addEventListener("click", showChapterEight);