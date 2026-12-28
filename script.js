(() => {
  const $ = id => document.getElementById(id);
  const screens = [...document.querySelectorAll(".screen")];

  // Play the song stored in the repository's assets folder.
  const musicButton = $("musicToggle");
  const backgroundMusic = $("backgroundMusic");
  let musicOn = false;
  async function setMusic(on) {
    if (on) {
      try {
        await backgroundMusic.play();
        musicOn = true;
      } catch (error) {
        musicOn = false;
        musicButton.textContent = "♫ Tap to play";
      }
    } else {
      backgroundMusic.pause();
      musicOn = false;
    }
    musicButton.textContent = musicOn ? "♫ Music: ON" : "♫ Music: OFF";
    musicButton.setAttribute("aria-pressed", String(musicOn));
  }
  function startMusic() { setMusic(true); }
  musicButton.addEventListener("click", () => setMusic(!musicOn));

  const show = id => { screens.forEach(s => s.classList.toggle("active", s.id === id)); window.scrollTo({top:0,behavior:"smooth"}); };
  $("loginBtn").addEventListener("click", () => {
    const name = $("name").value.trim().toUpperCase();
    const pass = $("password").value;
    if (!["AMMU","EVIL"].includes(name) || pass !== "HD777") {
      $("loginError").textContent = "Enter AMMU or EVIL and the correct password.";
      return;
    }
    $("loginError").textContent = "";
    show("home");
    startMusic();
  });
  $("password").addEventListener("keydown", e => { if(e.key === "Enter") $("loginBtn").click(); });
  $("startMagic").addEventListener("click", () => {
    show("cake");
    const cake = $("cakeGraphic");
    cake.classList.remove("drop","cut");
    $("cakeNext").classList.add("hidden");
    $("knifeBtn").classList.add("hidden");
    $("cakeMessage").textContent = "Your magical birthday cake is here! 🎂";
    $("cakeHint").textContent = "Click each candle to blow it out!";
    document.querySelectorAll(".candle").forEach(c => c.classList.remove("blown"));
    void cake.offsetWidth;
    cake.classList.add("drop");
  });
  document.querySelectorAll(".candle").forEach(c => c.addEventListener("click", () => {
    if (!c.classList.contains("blown")) c.classList.add("blown");
    if ([...document.querySelectorAll(".candle")].every(x => x.classList.contains("blown"))) {
      $("cakeMessage").textContent = "Wish made! All candles are blown out! ✨";
      $("cakeHint").textContent = "A little surprise is ready…";
      $("knifeBtn").classList.remove("hidden");
    }
  }));
  $("knifeBtn").addEventListener("click", () => {
    $("cakeGraphic").classList.add("cut");
    $("cakeMessage").textContent = "Cake cut! Let the birthday celebration begin! 💗";
    $("cakeHint").textContent = "A sweet note is waiting just for you.";
    $("knifeBtn").classList.add("hidden");
    $("cakeNext").classList.remove("hidden");
  });
  $("cakeNext").addEventListener("click", () => show("noteIntro"));
  $("openNote").addEventListener("click", () => show("letter"));
  $("toMemoryQuestion").addEventListener("click", () => show("memoryQuestion"));

  const lines = [
    "Come on… there's a special memory waiting!",
    "Are you sure? Just one little look? 🥺",
    "Pretty please? It will make you smile! 💗",
    "One more try… our game memory is waiting! 🎮",
    "Last chance to say YES… let's go! ✨"
  ];
  let noCount = 0;
  $("noBtn").addEventListener("click", () => {
    noCount++;
    if (noCount >= 5) {
      $("noDialogue").textContent = "Okay, no more NO button… let's see our memory! 💞";
      $("noBtn").classList.add("hidden");
    } else {
      $("noDialogue").textContent = lines[noCount];
    }
  });
  $("yesBtn").addEventListener("click", () => show("memory"));
  $("finish").addEventListener("click", () => show("friendSurprise"));

  const friendMessages = [
    "Ammu, you're officially too cool to be normal. Please continue being your wonderfully chaotic self! 😂",
    "Reminder from EVIL: drink water, chase your dreams, and don't forget to laugh at my terrible jokes. 😄",
    "You're a solid friend, Ammu. Even your random messages have main-character energy. Keep being you! ✨",
    "If life gets annoying, take a snack break, play a match, and come back stronger. You've got this! 🎮",
    "Today's important mission: enjoy your birthday, collect cake, and cause a little harmless chaos. 🥳",
    "Thanks for all the laughs and gaming memories. More fun moments are waiting for us, teammate! 🤝"
  ];
  let friendMessageIndex = 0;
  $("nextFriendMessage").addEventListener("click", () => {
    friendMessageIndex = (friendMessageIndex + 1) % friendMessages.length;
    $("friendMessage").textContent = friendMessages[friendMessageIndex];
  });
  $("toFuture").addEventListener("click", () => show("futureMeet"));
  $("toFinal").addEventListener("click", () => show("final"));
  $("fireworksAgain").addEventListener("click", () => {
    const fireworks = document.querySelector(".fireworks");
    fireworks.classList.remove("relaunch");
    void fireworks.offsetWidth;
    fireworks.classList.add("relaunch");
  });
  $("replay").addEventListener("click", () => {
    noCount = 0;
    $("noBtn").classList.remove("hidden");
    $("noDialogue").textContent = lines[0];
    friendMessageIndex = 0;
    $("friendMessage").textContent = friendMessages[0];
    show("home");
  });
})();