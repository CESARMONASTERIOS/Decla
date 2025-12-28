const sky = document.getElementById("sky");

/* MARIPOSAS */
for (let i = 0; i < 12; i++) {
  const b = document.createElement("div");
  b.className = "butterfly";
  b.style.left = Math.random() * 100 + "vw";
  b.style.animationDelay = Math.random() * 6 + "s";
  sky.appendChild(b);
}

/* LUCIÉRNAGAS */
for (let i = 0; i < 40; i++) {
  const f = document.createElement("div");
  f.className = "firefly";
  f.style.left = Math.random() * 100 + "vw";
  f.style.top = Math.random() * 100 + "vh";
  f.style.animationDelay = Math.random() * 3 + "s";
  sky.appendChild(f);
}

/* ESTRELLAS FUGACES */
setInterval(() => {
  const s = document.createElement("div");
  s.className = "shooting";
  s.style.top = Math.random() * 40 + "vh";
  s.style.left = Math.random() * 100 + "vw";
  sky.appendChild(s);
  setTimeout(() => s.remove(), 1200);
}, 3000);
