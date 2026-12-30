const $ = id => document.getElementById(id);

// One drawing per project, in the same order as projects.js
const art = [
 '<path d="M100 20v45l-18 14M100 65l18 14"/><path d="M80 45C45 55 35 120 55 122s30-10 28-35zM120 45c35 10 45 75 25 77s-30-10-28-35z"/><circle class="f p" cx="60" cy="95" r="8"/>',
 '<rect x="20" y="15" width="160" height="110" rx="10"/><path d="M20 40h160M45 65l-12 12 12 12M75 65l12 12-12 12"/><g class="p r"><ellipse cx="135" cy="85" rx="18" ry="24"/><path d="M117 75l-14-8M153 75l14-8M117 97l-14 8M153 97l14 8M135 61v48"/></g>',
 '<path d="M40 15h65l25 25v85H40zM105 15v25h25M55 55h50M55 75h35M55 95h25"/><g class="p r"><circle cx="130" cy="88" r="24"/><path d="M147 105l22 22"/></g>',
 '<path d="M45 90c0-70 110-70 110 0M30 92h140M85 42v30M115 42v30"/><path class="r p" d="M100 100l22 34H78zM100 112v8M100 128v1"/>',
 '<rect x="30" y="40" width="130" height="70" rx="10"/><path d="M160 62h12v26h-12"/><path class="f p" d="M102 48L72 82h22l-8 24 34-38H98z"/>',
 '<rect x="72" y="8" width="56" height="124" rx="16"/><circle class="f p" cx="100" cy="35" r="14"/><circle cx="100" cy="70" r="14"/><circle cx="100" cy="105" r="14"/><path class="d" d="M10 70h50M140 70h50"/>',
 '<path d="M70 30l60 55-28 2 16 34-16 7-15-35-20 20z"/><g class="r p"><path d="M45 30l-18-6M55 16l-6-14M38 50l-18 4"/></g>',
 '<path class="r" d="M40 35V15h25M135 15h25v20M160 105v20h-25M65 125H40v-20"/><circle cx="100" cy="70" r="38"/><path d="M86 60v2M114 60v2M85 85q15 12 30 0"/><path class="r p" d="M40 72h120"/>',
 '<path d="M20 130L85 30M180 130L115 30M10 30h180"/><path class="d r" d="M100 40v92"/>',
 '<path d="M30 65c0-45 90-45 90 0zM30 80h90M30 95h90c0 30-90 30-90 0z"/><g class="r p"><path d="M135 40h35l15 30-30 45-30-20z"/><circle cx="158" cy="55" r="4"/></g>',
 '<path d="M55 90c-40 0-35-52 5-45 5-35 65-35 70 0 45-8 50 45 5 45z"/><path class="r p" d="M75 130v-22M100 130V95M125 130v-45"/>',
 '<rect x="20" y="15" width="70" height="70" rx="12"/><path class="r" d="M42 70V32h16c20 0 20 22 0 22H42"/><path d="M80 120v-18l15-22h55l18 22h12v18z"/><circle class="f p" cx="108" cy="122" r="11"/><circle class="f p" cx="160" cy="122" r="11"/>',
 '<path d="M100 10l60 20v40c0 35-30 55-60 62-30-7-60-27-60-62V30z"/><circle class="r d" cx="100" cy="68" r="32"/><circle class="f p" cx="100" cy="68" r="9"/>',
 '<path d="M30 52h28l35-30v96L58 88H30z"/><g class="r p"><path d="M115 50q18 20 0 40M135 35q30 35 0 70M157 22q42 48 0 96"/></g>',
 '<path class="p r" d="M100 125C30 80 35 20 75 20q18 0 25 22 7-22 25-22c40 0 45 60-25 105z"/><path d="M25 75h45l12-22 18 42 14-20h60"/>'
].map(shapes => `<svg viewBox="0 0 200 140" aria-hidden="true">${shapes}</svg>`);

// Curved wall on the first screen
for (let i = 0; i < 8; i++) {
  const d = document.createElement("div");
  const side = i - 3.5;
  d.innerHTML = art[i];
  d.style.transform = `translateZ(${Math.abs(side) * 30}px) rotateY(${side * -9}deg)`;
  d.style.animationDelay = `${-i * 0.6}s`;
  $("wall").append(d);
}

// One full screen per project
const seen = new IntersectionObserver(
  entries => entries.forEach(e => e.target.classList.toggle("in", e.isIntersecting)),
  { threshold: 0.25 }
);
projects.forEach((p, i) => {
  const s = document.createElement("section");
  s.className = "case";
  s.innerHTML = `
    <div class="art"><div class="tile">${art[i] || art[1]}</div></div>
    <div class="info">
      <p class="tags">CASE ${String(i + 1).padStart(2, "0")} · ${p.group}</p>
      <h2>${p.title}</h2>
      <button class="btn">Deep dive →</button>
    </div>`;
  s.querySelector("button").onclick = () => {
    $("title").textContent = p.title;
    $("desc").textContent = p.desc;
    $("tech").textContent = "Built with: " + p.tech;
    $("box").showModal();
  };
  $("cases").append(s);
  seen.observe(s);
});

// Contact form -> backend
$("form").onsubmit = async e => {
  e.preventDefault();
  const form = e.target;
  $("status").textContent = "Sending…";
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    if (!res.ok) throw new Error();
    form.reset();
    $("status").textContent = "Message sent. Thank you!";
  } catch {
    $("status").textContent = "Couldn’t send. Please message me on LinkedIn.";
  }
};
// Deep dive opens the full project page
document.querySelectorAll(".case button").forEach((button, i) => {
  button.onclick = () => window.open(`project.html?id=${i}`, "_blank");
});