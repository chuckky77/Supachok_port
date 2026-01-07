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

const defaultTitle = "เลือกกิจกรรม";
const defaultDesc = "นำเมาส์ไปวางบนรูปเพื่อดูรายละเอียด";
const defaultMeta = "";

fetch("activities.json")
  .then(res => res.json())
  .then(data => {
    const track = document.getElementById("actTrack");
    const titleBox = document.getElementById("actInfoTitle");
    const descBox = document.getElementById("actInfoDesc");
    const metaBox = document.getElementById("actInfoMeta");
    const infoBox = document.querySelector(".act-info-box");

    // ค่าเริ่มต้น
    titleBox.textContent = defaultTitle;
    descBox.textContent = defaultDesc;
    metaBox.textContent = defaultMeta;

    data.forEach(activity => {
      const card = document.createElement("div");
      card.className = "act-card";

      const img = document.createElement("img");
      img.src = activity.image;
      img.alt = activity.title;

      card.appendChild(img);
      track.appendChild(card);

      // hover เข้า
      card.addEventListener("mouseenter", () => {
        titleBox.textContent = activity.title;
        descBox.textContent = activity.desc;
        metaBox.textContent = `${activity.date} • ${activity.place}`;
        infoBox.classList.add("active");
      });

      // hover ออก
      card.addEventListener("mouseleave", () => {
        titleBox.textContent = defaultTitle;
        descBox.textContent = defaultDesc;
        metaBox.textContent = defaultMeta;
        infoBox.classList.remove("active");
      });
    });
  });

// ===== ACTIVITY SLIDER =====
const prevBtn = document.querySelector(".slide-btn.left");
const nextBtn = document.querySelector(".slide-btn.right");
const track = document.getElementById("actTrack");

let currentIndex = 0;
const cardWidth = 330; // 300px + gap 30px
const visibleCards = 3;

function updateSlider() {
  track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
}

nextBtn.addEventListener("click", () => {
  const maxIndex = track.children.length - visibleCards;
  if (currentIndex < maxIndex) {
    currentIndex++;
    updateSlider();
  }
});

prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    updateSlider();
  }
});

fetch("certifications.json")
  .then(res => res.json())
  .then(data => {
    const track = document.getElementById("certTrack");
    const titleBox = document.getElementById("certInfoTitle");
    const descBox = document.getElementById("certInfoDesc");
    const metaBox = document.getElementById("certInfoMeta");
    const infoBox = document.querySelector(".cert-info-box");

    data.forEach(cert => {
      const card = document.createElement("div");
      card.className = "cert-card";

      const img = document.createElement("img");
      img.src = cert.image;
      img.alt = cert.title;

      card.appendChild(img);
      track.appendChild(card);

      card.addEventListener("mouseenter", () => {
        titleBox.textContent = cert.title;
        descBox.textContent = cert.desc;
        metaBox.textContent = `${cert.date} • ${cert.place}`;
        infoBox.classList.add("active");
      });

      card.addEventListener("mouseleave", () => {
        infoBox.classList.remove("active");
      });
    });
  });

const certPrev = document.querySelector(".cert-prev");
const certNext = document.querySelector(".cert-next");
const certTrack = document.getElementById("certTrack");

let certIndex = 0;
const certCardWidth = 330;

function updateCertSlider() {
  certTrack.style.transform =
    `translateX(-${certIndex * certCardWidth}px)`;
}

certNext.addEventListener("click", () => {
  const max = certTrack.children.length - 3;
  if (certIndex < max) {
    certIndex++;
    updateCertSlider();
  }
});

certPrev.addEventListener("click", () => {
  if (certIndex > 0) {
    certIndex--;
    updateCertSlider();
  }
});
