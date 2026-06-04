const filterButtons = document.querySelectorAll(".filter");
const workCards = document.querySelectorAll(".work-card");
const circleReveals = document.querySelectorAll(".circle-reveal");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    workCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

circleReveals.forEach((reveal) => {
  const setRevealPosition = (event) => {
    if (!event || typeof event.clientX !== "number") return;

    const rect = reveal.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const radius = Math.max(96, Math.min(rect.width, rect.height) * 0.28);

    reveal.style.setProperty("--spot-x", `${x}px`);
    reveal.style.setProperty("--spot-y", `${y}px`);
    reveal.style.setProperty("--spot-r", `${radius}px`);
    reveal.classList.add("is-active");
  };

  reveal.addEventListener("mouseenter", setRevealPosition);
  reveal.addEventListener("mousemove", setRevealPosition);
  reveal.addEventListener("mouseleave", () => {
    reveal.classList.remove("is-active");
    reveal.style.setProperty("--spot-r", "0px");
  });
  reveal.addEventListener("touchstart", (event) => setRevealPosition(event.touches[0]), {
    passive: true,
  });
  reveal.addEventListener("touchmove", (event) => setRevealPosition(event.touches[0]), {
    passive: true,
  });
  reveal.addEventListener("touchend", () => {
    reveal.classList.remove("is-active");
    reveal.style.setProperty("--spot-r", "0px");
  });
});

function palette() {
  return {
    bg: "#17191f",
    ink: "#f6f1e8",
    muted: "#aaa59c",
    red: "#d6c3ff",
    teal: "#8cd7ca",
    blue: "#8fa8ff",
    yellow: "#f1c981",
  };
}

function setupCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  const width = Number(canvas.getAttribute("width"));
  const height = Number(canvas.getAttribute("height"));
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.aspectRatio = `${width} / ${height}`;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width, height };
}

function drawLabel(ctx, text, x, y, color, size = 22) {
  ctx.fillStyle = color;
  ctx.font = `900 ${size}px Inter, "PingFang SC", sans-serif`;
  ctx.fillText(text, x, y);
}

function drawFrame(ctx, width, height, colors) {
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
  ctx.lineWidth = 2;
  for (let x = 42; x < width; x += 88) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 38; y < height; y += 76) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

function roundedRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

function drawHero(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);

  ctx.fillStyle = c.ink;
  roundedRect(ctx, 76, 78, 300, 382, 8);
  ctx.fillStyle = c.red;
  roundedRect(ctx, 118, 118, 182, 182, 8);
  ctx.fillStyle = c.yellow;
  roundedRect(ctx, 414, 78, 220, 132, 8);
  ctx.fillStyle = c.teal;
  roundedRect(ctx, 414, 238, 360, 222, 8);
  ctx.fillStyle = c.blue;
  roundedRect(ctx, 676, 78, 124, 132, 8);

  ctx.strokeStyle = c.ink;
  ctx.lineWidth = 7;
  ctx.strokeRect(128, 342, 156, 72);
  ctx.strokeRect(460, 286, 242, 118);

  drawLabel(ctx, "PORTFOLIO", 86, 546, c.ink, 58);
  drawLabel(ctx, "MENTORING", 536, 546, c.ink, 32);
}

function drawResearch(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);
  ctx.fillStyle = c.red;
  roundedRect(ctx, 54, 54, 250, 156, 8);
  ctx.fillStyle = c.ink;
  roundedRect(ctx, 54, 242, 250, 136, 8);
  ctx.fillStyle = c.yellow;
  roundedRect(ctx, 344, 54, 92, 92, 46);
  ctx.strokeStyle = c.teal;
  ctx.lineWidth = 12;
  ctx.strokeRect(470, 54, 120, 156);
  ctx.strokeRect(344, 242, 246, 136);
  drawLabel(ctx, "RESEARCH", 66, 426, c.ink, 40);
}

function drawMaking(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);
  ctx.fillStyle = c.ink;
  roundedRect(ctx, 46, 42, 588, 350, 8);
  ctx.fillStyle = c.bg;
  roundedRect(ctx, 82, 78, 156, 278, 8);
  ctx.fillStyle = c.teal;
  roundedRect(ctx, 274, 78, 150, 118, 8);
  ctx.fillStyle = c.blue;
  roundedRect(ctx, 442, 78, 150, 118, 8);
  ctx.strokeStyle = c.yellow;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(276, 320);
  ctx.lineTo(352, 248);
  ctx.lineTo(444, 286);
  ctx.lineTo(592, 224);
  ctx.stroke();
  drawLabel(ctx, "MAKING", 82, 338, c.ink, 30);
}

function drawLayout(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);
  ctx.fillStyle = c.teal;
  roundedRect(ctx, 50, 58, 580, 104, 8);
  ctx.fillStyle = c.ink;
  roundedRect(ctx, 52, 196, 168, 202, 8);
  ctx.fillStyle = c.red;
  roundedRect(ctx, 256, 196, 168, 202, 8);
  ctx.fillStyle = c.blue;
  roundedRect(ctx, 460, 196, 168, 202, 8);
  ctx.fillStyle = c.bg;
  drawLabel(ctx, "01", 86, 322, c.bg, 82);
  drawLabel(ctx, "02", 288, 322, c.bg, 82);
  drawLabel(ctx, "03", 492, 322, c.bg, 82);
}

function drawCommercial(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);
  ctx.fillStyle = c.ink;
  roundedRect(ctx, 58, 58, 564, 116, 8);
  ctx.fillStyle = c.red;
  roundedRect(ctx, 58, 214, 154, 154, 8);
  ctx.fillStyle = c.teal;
  roundedRect(ctx, 262, 214, 154, 154, 8);
  ctx.fillStyle = c.blue;
  roundedRect(ctx, 466, 214, 154, 154, 8);
  drawLabel(ctx, "CAMPAIGN", 76, 136, c.bg, 46);
  drawLabel(ctx, "COMMERCIAL VISUAL", 62, 424, c.ink, 34);
}

function drawBrand(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);
  ctx.fillStyle = c.red;
  roundedRect(ctx, 54, 54, 270, 324, 8);
  ctx.fillStyle = c.ink;
  roundedRect(ctx, 358, 54, 250, 86, 8);
  ctx.fillStyle = c.yellow;
  roundedRect(ctx, 358, 174, 148, 148, 74);
  ctx.strokeStyle = c.teal;
  ctx.lineWidth = 16;
  ctx.strokeRect(536, 174, 86, 148);
  drawLabel(ctx, "BRAND SYSTEM", 66, 426, c.ink, 38);
}

function drawEditorial(canvas) {
  const { ctx, width, height } = setupCanvas(canvas);
  const c = palette();
  drawFrame(ctx, width, height, c);
  ctx.fillStyle = c.ink;
  roundedRect(ctx, 58, 44, 272, 372, 8);
  ctx.fillStyle = c.bg;
  roundedRect(ctx, 92, 82, 200, 28, 4);
  roundedRect(ctx, 92, 140, 102, 198, 4);
  ctx.fillStyle = c.yellow;
  roundedRect(ctx, 224, 140, 68, 198, 4);
  ctx.fillStyle = c.red;
  roundedRect(ctx, 370, 44, 118, 182, 8);
  ctx.fillStyle = c.teal;
  roundedRect(ctx, 520, 44, 102, 182, 8);
  ctx.fillStyle = c.blue;
  roundedRect(ctx, 370, 258, 252, 158, 8);
  drawLabel(ctx, "IMPACT", 84, 382, c.bg, 38);
}

function drawAllCanvases() {
  document.querySelectorAll("canvas[data-art]").forEach((canvas) => {
    const type = canvas.dataset.art;
    if (type === "hero") drawHero(canvas);
    if (type === "research") drawResearch(canvas);
    if (type === "making") drawMaking(canvas);
    if (type === "layout") drawLayout(canvas);
    if (type === "commercial") drawCommercial(canvas);
    if (type === "brand") drawBrand(canvas);
    if (type === "editorial") drawEditorial(canvas);
  });
}

window.addEventListener("resize", drawAllCanvases);
drawAllCanvases();

class TiltEffect {
  constructor(card) {
    this.card = card;
    this.glare = card.querySelector(".card-glare");
    this.maxTilt = 9;
    this.scale = 1.018;
    this.perspective = 1000;
    this.bindEvents();
  }

  bindEvents() {
    this.card.addEventListener("mouseenter", (event) => this.onEnter(event));
    this.card.addEventListener("mousemove", (event) => this.onMove(event));
    this.card.addEventListener("mouseleave", () => this.onLeave());
    this.card.addEventListener("touchstart", (event) => this.onEnter(event.touches[0]), {
      passive: true,
    });
    this.card.addEventListener("touchmove", (event) => this.onMove(event.touches[0]), {
      passive: true,
    });
    this.card.addEventListener("touchend", () => this.onLeave());
  }

  onEnter(event) {
    this.card.classList.add("is-hovered");
    this.card.style.transition = "border-color 300ms ease, box-shadow 360ms ease";
    this.onMove(event);
  }

  onMove(event) {
    if (!event || typeof event.clientX !== "number") return;
    this.card.classList.add("is-hovered");

    const rect = this.card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -this.maxTilt;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * this.maxTilt;

    this.card.style.transform = `perspective(${this.perspective}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(${this.scale}, ${this.scale}, ${this.scale})`;

    if (this.glare) {
      this.glare.style.background = `radial-gradient(circle at ${(x / rect.width) * 100}% ${(y / rect.height) * 100}%, rgba(136, 219, 255, 0.26), rgba(136, 219, 255, 0.08) 22%, transparent 58%)`;
    }
  }

  onLeave() {
    this.card.classList.remove("is-hovered");
    this.card.style.transition =
      "transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 300ms ease, box-shadow 360ms ease";
    this.card.style.transform = `perspective(${this.perspective}px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;

    if (this.glare) {
      this.glare.style.background = "transparent";
    }
  }
}

document.querySelectorAll(".work-card[data-tilt]").forEach((card) => new TiltEffect(card));

document.addEventListener("mousemove", (event) => {
  const activeCard = event.target.closest(".work-card[data-tilt]");
  document.querySelectorAll(".work-card.is-hovered").forEach((card) => {
    if (card !== activeCard) {
      card.classList.remove("is-hovered");
      card.style.transition =
        "transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94), border-color 300ms ease, box-shadow 360ms ease";
      card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
      const glare = card.querySelector(".card-glare");
      if (glare) glare.style.background = "transparent";
    }
  });
});
