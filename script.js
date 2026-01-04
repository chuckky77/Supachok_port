const buttons = document.querySelectorAll(".button");

const sections = [
  {
    name: "profile",
    targets: [
      document.querySelector("#profile"),
      document.querySelector(".edu-section")
    ]
  },
  {
    name: "activity",
    targets: [document.querySelector("#activity")]
  },
  {
    name: "certification",
    targets: [document.querySelector("#certification")]
  },
  {
    name: "contact",
    targets: [document.querySelector("#contact")]
  }
];

function setActive(name) {
  buttons.forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.getAttribute("href") === `#${name}`
    );
  });
}

/* ===== click → smooth scroll ===== */
buttons.forEach(button => {
  button.addEventListener("click", e => {
    e.preventDefault();

    const targetId = button.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY + window.innerHeight / 3;

  sections.forEach(section => {
    section.targets.forEach(target => {
      if (!target) return;

      const top = target.offsetTop;
      const bottom = top + target.offsetHeight;

      if (scrollY >= top && scrollY < bottom) {
        setActive(section.name);
      }
    });
  });
});
