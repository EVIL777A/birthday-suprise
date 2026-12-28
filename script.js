(() => {
  const $ = id => document.getElementById(id);
  const screens = [...document.querySelectorAll(".screen")];

  // Original gentle, magical birthday instrumental made with Web Audio.
  // Browsers require a user gesture before audio can start.
  let audioCtx = null, musicOn = false, musicTimer = null, step = 0;
  const musicButton = $("musicToggle");
  const melody = [523.25,659.25,783.99,659.25,587.33,659.25,880,783.99,
                  523.25,659.25,783.99,987.77,880,783.99,659.25,587.33];
  const chords = [[261.63,329.63,392.00],[220.00,261.63,329.63],
                  [174.61,220.00,261.63],[196.00,246.94,293.66]];
  function tone(freq, start, duration, volume, type="sine") {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(start); osc.stop(start + duration + 0.03);
  }
  function musicBeat() {
    if (!musicOn || !audioCtx) return;
    const now = audioCtx.currentTime + 0.03;
    const n = step % melody.length;
    tone(melody[n], now, 0.48, 0.045, "sine");
    if (n % 4 === 0) {
      const chord = chords[Math.floor(step / 4) % chords.length];
      chord.forEach(f => tone(f, now, 1.65, 0.012, "triangle"));
      tone(chord[0] / 2, now, 1.7, 0.018, "sine");
    }
    step++;
  }
  async function startMusic() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) { musicButton.textContent = "♫ Music unavailable"; return; }
      if (!audioCtx) audioCtx = new AudioContextClass();
      await audioCtx.resume();
      musicOn = true; musicBeat();
      musicTimer = window.setInterval(musicBeat, 520);
      musicButton.textContent = "♫ Music: ON";
      musicButton.setAttribute("aria-pressed", "true");
    } catch (_) {
      musicButton.textContent = "♫ Tap to enable music";
    }
  }
  function stopMusic() {
    musicOn = false;
    if (musicTimer) window.clearInterval(musicTimer);
    musicTimer = null;
    if (audioCtx && audioCtx.state === "running") audioCtx.suspend();
    musicButton.textContent = "♫ Music: OFF";
    musicButton.setAttribute("aria-pressed", "false");
  }
  musicButton.addEventListener("click", () => musicOn ? stopMusic() : startMusic());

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
    if (!musicOn) startMusic();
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