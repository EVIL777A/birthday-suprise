(() => {
  const $ = id => document.getElementById(id);
  const screens = [...document.querySelectorAll(".screen")];

  // Official YouTube player for Paal Dabba's "Aeroplane".
  // It is initialized from the login button click to comply with browser autoplay rules.
  const musicButton = $("musicToggle");
  const musicFrame = $("musicFrame");
  let musicOn = false, musicStarted = false;
  const videoId = "LT9kzvUfvsk";
  function setMusic(on) {
    if (!musicStarted) return;
    const func = on ? "playVideo" : "pauseVideo";
    musicFrame.contentWindow.postMessage(JSON.stringify({
      event: "command", func, args: []
    }), "*");
    musicOn = on;
    musicButton.textContent = on ? "♫ Music: ON" : "♫ Music: OFF";
    musicButton.setAttribute("aria-pressed", String(on));
  }
  function startMusic() {
    if (!musicStarted) {
      musicFrame.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&playsinline=1&enablejsapi=1&loop=1&playlist=${videoId}`;
      musicStarted = true;
      musicOn = true;
      musicButton.textContent = "♫ Music: ON";
      musicButton.setAttribute("aria-pressed", "true");
    } else {
      setMusic(true);
    }
  }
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
  $("finish").addEventListener("click", () => show("final"));
  $("replay").addEventListener("click", () => {
    noCount = 0;
    $("noBtn").classList.remove("hidden");
    $("noDialogue").textContent = lines[0];
    show("home");
  });
})();