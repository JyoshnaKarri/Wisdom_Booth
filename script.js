let src = "gita", lastCat = "calm", lastVerse = "", spoken = "";
const $ = id => document.getElementById(id);
const show = n => document.querySelectorAll(".step").forEach((s, i) => s.classList.toggle("on", i === n - 1));

/* ---------- Step 1: source buttons ---------- */
Object.keys(S).forEach(k => {
  const b = document.createElement("button");
  b.textContent = S[k].sym + " " + S[k].name.split(" · ")[0];
  b.onclick = () => { src = k; show(2); };
  $("srcs").appendChild(b);
});
const surprise = document.createElement("button");
surprise.textContent = "✨ Surprise me";
surprise.onclick = () => {
  const keys = Object.keys(S);
  src = keys[Math.floor(Math.random() * keys.length)];
  show(2);
};
$("srcs").appendChild(surprise);
$("back").onclick = () => show(1);

/* ---------- Background: picture if it exists, else gradient + symbol ---------- */
function setBg(key, cat) {
  const s = S[key], bg = $("bg"), sym = $("sym");
  const file = "images/" + s.img[cat];
  const img = new Image();
  img.onload = () => {
    bg.style.background = `url("${file}") center/cover no-repeat`;
    bg.classList.remove("plain");
    sym.classList.remove("on");
  };
  img.onerror = () => {
    const g = s.grad.split(",");
    bg.style.background = `radial-gradient(circle at center, ${g[0]}, ${g[1]})`;
    bg.classList.remove("plain");
    sym.textContent = s.sym;
    sym.classList.add("on");
  };
  img.src = file;
}
function resetBg() {
  $("bg").style.background = "";
  $("bg").classList.add("plain");
  $("sym").classList.remove("on");
}

/* ---------- Step 2: voice input (Chrome / Edge) ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
if (!SR) {
  $("mic").style.display = "none";
} else {
  const rec = new SR();
  rec.lang = "en-IN";
  rec.interimResults = false;
  rec.onresult = e => { $("txt").value += ($("txt").value ? " " : "") + e.results[0][0].transcript; };
  rec.onend = rec.onerror = () => { $("mic").textContent = "🎙 Speak"; };
  $("mic").onclick = () => {
    try { rec.start(); $("mic").textContent = "🎙 Listening…"; } catch (e) {}
  };
}

/* ---------- Keyword logic ---------- */
function pick(text) {
  const t = " " + text.toLowerCase() + " ";
  let best = "calm", max = 0;
  for (const k in KW) {
    const n = KW[k].filter(w => t.includes(w)).length;
    if (n > max) { max = n; best = k; }
  }
  return best;
}

/* ---------- Step 3: show a random verse (never the same twice in a row) ---------- */
function showVerse() {
  const s = S[src];
  const cats = lastCat === "calm" ? Object.keys(s.v) : [lastCat];
  let pool = cats.flatMap(c => s.v[c]);
  if (pool.length > 1) pool = pool.filter(p => p[0] !== lastVerse);
  const [verse, ref] = pool[Math.floor(Math.random() * pool.length)];
  lastVerse = verse;
  spoken = verse;
  $("out").innerHTML = `<div class="verse">“${verse}”</div><div class="ref">— ${ref}</div>`;
  const imgCat = lastCat === "calm" ? Object.keys(s.img)[Math.floor(Math.random() * 5)] : lastCat;
  setBg(src, imgCat);
}

$("go").onclick = () => {
  const text = $("txt").value.trim();
  const out = $("out");
  out.classList.remove("care");

  if (CRISIS.some(w => text.toLowerCase().includes(w))) {
    out.classList.add("care");
    out.innerHTML = `<div class="verse">I’m really glad you said this out loud. Please reach out to a real person right now — someone you trust, or a helpline.</div>
      <div class="ref">India: Tele-MANAS 14416 (24×7) · In immediate danger, call 112</div>`;
    spoken = "Please reach out to someone you trust or a helpline right now. You do not have to carry this alone.";
    $("more").style.display = "none";
    resetBg();
  } else {
    lastCat = pick(text);
    $("more").style.display = "";
    showVerse();
  }
  show(3);
};

$("more").onclick = showVerse;

$("say").onclick = () => {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  speechSynthesis.speak(new SpeechSynthesisUtterance(spoken));
};

$("again").onclick = () => {
  speechSynthesis.cancel();
  $("txt").value = "";
  resetBg();
  show(1);
};
