// 🌲 TREE NATURAL SWAY
gsap.to(".tree", {
  rotation: 1.5,
  duration: 4,
  yoyo: true,
  repeat: -1,
  ease: "sine.inOut",
  transformOrigin: "50% 100%"
});

// ⭐ STAR GLOW
gsap.to(".star", {
  scale: 1.2,
  duration: 1,
  yoyo: true,
  repeat: -1,
  ease: "power1.inOut"
});

// 💡 LIGHTS
const lights = document.querySelector(".lights");
for (let i = 0; i < 40; i++) {
  let c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  c.setAttribute("r", 4);
  c.setAttribute("cx", gsap.utils.random(300, 500));
  c.setAttribute("cy", gsap.utils.random(140, 500));
  c.setAttribute("fill",
    gsap.utils.random(["red", "yellow", "cyan", "orange", "pink"])
  );
  lights.appendChild(c);

  gsap.to(c, {
    opacity: gsap.utils.random(0.3, 1),
    duration: gsap.utils.random(0.4, 1),
    repeat: -1,
    yoyo: true
  });
}

// ❄️ SNOW
const snow = document.querySelector(".snow");
for (let i = 0; i < 120; i++) {
  let s = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  s.setAttribute("r", Math.random() * 2 + 1);
  s.setAttribute("cx", Math.random() * 800);
  s.setAttribute("cy", Math.random() * -600);
  s.setAttribute("fill", "white");
  snow.appendChild(s);

  gsap.to(s, {
    y: 650,
    duration: Math.random() * 6 + 4,
    repeat: -1,
    ease: "linear",
    delay: Math.random() * 5
  });
}
