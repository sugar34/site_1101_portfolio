const fortunes = [
  "Your code has no bugs. The bugs are simply exploring new features.",
  "A missing semicolon is hiding exactly where you stopped looking.",
  "Your next git push will work. Your next git push --force deserves a second thought.",
  "The wires will work on the first try. This fortune is legally not responsible for anything.",
  "CSS will center that element. Eventually. Probably.",
  "A Segmentation fault is just your computer asking for a little personal space.",
  "The robot is not ignoring you; it is following a different interpretation of the instructions.",
  "You will soon discover that the circuit was fine and the cable was unplugged."
];

const game = document.querySelector("[data-fortune-game]");

if (game) {
  const cookies = Array.from(game.querySelectorAll(".fortune-cookie"));
  const hint = game.querySelector("[data-fortune-hint]");
  const result = game.querySelector("[data-fortune-result]");
  const fortuneText = game.querySelector("[data-fortune-text]");
  const resetButton = game.querySelector("[data-fortune-reset]");
  let previousFortune = -1;

  cookies.forEach((cookie) => {
    cookie.addEventListener("click", () => {
      if (cookie.disabled || cookie.classList.contains("is-open")) return;

      let fortuneIndex = Math.floor(Math.random() * fortunes.length);
      while (fortuneIndex === previousFortune) {
        fortuneIndex = Math.floor(Math.random() * fortunes.length);
      }
      previousFortune = fortuneIndex;

      cookie.classList.add("is-open", "is-cracking");
      cookie.setAttribute("aria-label", `${cookie.getAttribute("aria-label")}, opened`);
      cookies.forEach((otherCookie) => {
        if (otherCookie !== cookie) {
          otherCookie.disabled = true;
          otherCookie.classList.add("is-muted");
        }
      });
      hint.textContent = "A little wisdom, freshly cracked.";
      fortuneText.textContent = fortunes[fortuneIndex];
      result.hidden = false;
      resetButton.hidden = false;
    });
  });

  resetButton.addEventListener("click", () => {
    cookies.forEach((cookie, index) => {
      cookie.disabled = false;
      cookie.classList.remove("is-open", "is-cracking", "is-muted");
      cookie.setAttribute("aria-label", `Open fortune cookie ${index + 1}`);
    });
    result.hidden = true;
    fortuneText.textContent = "";
    resetButton.hidden = true;
    hint.textContent = "Choose any cookie to crack it open.";
    cookies[0].focus();
  });
}

const wheelGame = document.querySelector("[data-fact-wheel]");

if (wheelGame) {
  const wheel = wheelGame.querySelector("[data-wheel-disc]");
  const spinButton = wheelGame.querySelector("[data-wheel-spin]");
  const result = wheelGame.querySelector("[data-wheel-result]");
  const resultCategory = wheelGame.querySelector("[data-wheel-category]");
  const resultTitle = wheelGame.querySelector("[data-wheel-title]");
  const resultItems = wheelGame.querySelector("[data-wheel-items]");
  const sectors = [
    { category: "Books", title: "Favorite Books", items: ["East of Eden", "Wuthering Heights", "The Book Thief"] },
    { category: "Anime", title: "Favorite Anime", items: ["Attack on Titan", "Chiikawa", "Link Click"] },
    { category: "Hobbies", title: "Hobbies", items: ["Playing Piano", "Playing Guitar", "Knitting"] },
    { category: "Subject", title: "Favorite Subject", items: ["Mathematics"] },
    { category: "Dinosaur", title: "Favorite Dinosaur", items: ["Giraffatitan"] },
    { category: "Musicians", title: "Favorite Musicians", items: ["Дайте танк (!)", "Валентин Стрыкало", "Монеточка"] },
    { category: "Game", title: "Favorite Game", items: ["Minecraft"] },
    { category: "Season", title: "Favorite Season", items: ["Spring"] }
  ];
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const spinDuration = 3500;
  let currentRotation = 0;
  let previousSector = -1;
  let spinTimer;

  const showResult = (sector) => {
    resultCategory.textContent = sector.category;
    resultTitle.textContent = sector.title;
    resultItems.replaceChildren(...sector.items.map((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      return listItem;
    }));
    result.hidden = false;
    result.classList.remove("is-revealed");
    void result.offsetWidth;
    result.classList.add("is-revealed");
  };

  spinButton.addEventListener("click", () => {
    if (spinButton.disabled) return;

    const availableSectors = sectors
      .map((sector, index) => ({ sector, index }))
      .filter(({ index }) => index !== previousSector);
    const selection = availableSectors[Math.floor(Math.random() * availableSectors.length)];
    const targetAngle = (360 - selection.index * 45) % 360;
    const angleOffset = (targetAngle - (currentRotation % 360) + 360) % 360;
    const fullTurns = 5 + Math.floor(Math.random() * 4);
    const nextRotation = currentRotation + fullTurns * 360 + angleOffset;

    previousSector = selection.index;
    spinButton.disabled = true;
    result.hidden = true;
    result.classList.remove("is-revealed");

    const finishSpin = () => {
      window.clearTimeout(spinTimer);
      currentRotation = nextRotation;
      showResult(selection.sector);
      spinButton.disabled = false;
    };

    if (prefersReducedMotion.matches) {
      wheel.style.transition = "none";
      wheel.style.transform = `rotate(${nextRotation}deg)`;
      finishSpin();
      requestAnimationFrame(() => {
        wheel.style.removeProperty("transition");
      });
      return;
    }

    wheel.addEventListener("transitionend", (event) => {
      if (event.target === wheel && event.propertyName === "transform") finishSpin();
    }, { once: true });

    wheel.style.transform = `rotate(${nextRotation}deg)`;
    spinTimer = window.setTimeout(finishSpin, spinDuration + 100);
  });
}

const exploringScroll = document.querySelector("[data-exploring-scroll]");

if (exploringScroll) {
  const trigger = exploringScroll.querySelector(".scroll-trigger");
  const prompt = exploringScroll.querySelector("[data-scroll-prompt]");
  const panel = exploringScroll.querySelector(".scroll-panel");

  trigger.addEventListener("click", () => {
    const expanded = trigger.getAttribute("aria-expanded") !== "true";
    trigger.setAttribute("aria-expanded", String(expanded));
    trigger.setAttribute("aria-label", expanded
      ? "Roll up the scroll"
      : "Unroll the scroll to see what I’m exploring");
    prompt.textContent = expanded
      ? "Roll up the scroll"
      : "Unroll the scroll to see what I’m exploring";
    panel.setAttribute("aria-hidden", String(!expanded));
    panel.inert = !expanded;
    exploringScroll.classList.toggle("is-expanded", expanded);
  });
}

const lanternStage = document.querySelector("[data-lantern-stage]");

if (lanternStage) {
  const lanternElements = Array.from(lanternStage.querySelectorAll("[data-lantern]"));
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const maxAngle = Math.PI / 4;
  const gravity = 8.5;
  const damping = 1.2;
  let animationFrame = 0;
  let previousFrameTime = 0;

  const lanterns = lanternElements.map((element, index) => ({
    element,
    angle: 0,
    velocity: 0,
    tasselAngle: 0,
    breezePhase: index * 1.9,
    dragging: false,
    lastAngle: 0,
    lastMoveTime: 0,
    dragDistance: 0,
    lastPointerX: 0,
    lastPointerTime: 0,
    lastPointerReleaseTime: 0,
    lastBrushTime: 0,
    glowTimer: 0
  }));

  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lightLantern = (lantern) => {
    lantern.element.classList.add("is-lit");
    window.clearTimeout(lantern.glowTimer);
    lantern.glowTimer = window.setTimeout(() => {
      lantern.element.classList.remove("is-lit");
    }, 650);
  };
  const setAngle = (lantern, angle) => {
    lantern.angle = clamp(angle, -maxAngle, maxAngle);
    lantern.element.style.transform = `rotate(${lantern.angle}rad)`;
    lantern.element.style.setProperty("--tassel-angle", `${-lantern.angle * 18}deg`);
  };

  lanterns.forEach((lantern) => {
    const element = lantern.element;

    element.addEventListener("pointerdown", (event) => {
      if (reducedMotion.matches || event.button !== 0) return;
      event.preventDefault();
      element.setPointerCapture(event.pointerId);
      lantern.dragging = true;
      lantern.velocity = 0;
      lantern.dragDistance = 0;
      lantern.lastMoveTime = performance.now();
      lantern.lastAngle = lantern.angle;
      element.classList.add("is-dragging");
      lightLantern(lantern);
    });

    element.addEventListener("pointermove", (event) => {
      const now = performance.now();

      if (lantern.dragging && !reducedMotion.matches) {
        const stageBounds = lanternStage.getBoundingClientRect();
        const pivotX = stageBounds.left + element.offsetLeft + element.offsetWidth / 2;
        const pivotY = stageBounds.top;
        const nextAngle = clamp(Math.atan2(event.clientX - pivotX, event.clientY - pivotY), -maxAngle, maxAngle);
        const elapsed = Math.max(1, now - lantern.lastMoveTime);
        lantern.velocity = clamp((nextAngle - lantern.lastAngle) / (elapsed / 1000), -5.5, 5.5);
        lantern.dragDistance += Math.abs(nextAngle - lantern.lastAngle);
        setAngle(lantern, nextAngle);
        lantern.lastAngle = nextAngle;
        lantern.lastMoveTime = now;
        return;
      }

      if (reducedMotion.matches || event.pointerType !== "mouse" || now - lantern.lastBrushTime < 450) return;
      const elapsed = Math.max(1, now - lantern.lastPointerTime);
      const speed = Math.abs(event.clientX - lantern.lastPointerX) / elapsed;
      if (lantern.lastPointerTime && speed > 1.1) {
        lantern.velocity += clamp((event.clientX - lantern.lastPointerX) * 0.018, -2.2, 2.2);
        lantern.lastBrushTime = now;
        lightLantern(lantern);
      }
      lantern.lastPointerX = event.clientX;
      lantern.lastPointerTime = now;
    });

    const releasePointer = (event) => {
      if (!lantern.dragging) return;
      lantern.dragging = false;
      element.classList.remove("is-dragging");
      lantern.lastPointerReleaseTime = performance.now();
      if (lantern.dragDistance < 0.07) {
        lantern.velocity = element.classList.contains("lantern-left") ? 2.4 : -2.4;
      }
      if (element.hasPointerCapture(event.pointerId)) element.releasePointerCapture(event.pointerId);
    };

    element.addEventListener("pointerup", releasePointer);
    element.addEventListener("pointercancel", releasePointer);
    element.addEventListener("click", (event) => {
      if (reducedMotion.matches || event.detail !== 0 || performance.now() - lantern.lastPointerReleaseTime < 400) return;
      lantern.velocity += element.classList.contains("lantern-left") ? 2.4 : -2.4;
      lightLantern(lantern);
    });
  });

  const animateLanterns = (time) => {
    if (reducedMotion.matches) {
      animationFrame = 0;
      return;
    }

    const elapsed = previousFrameTime ? Math.min((time - previousFrameTime) / 1000, 0.04) : 0;
    previousFrameTime = time;
    lanterns.forEach((lantern) => {
      if (lantern.dragging) return;
      const breeze = Math.sin(time * 0.0008 + lantern.breezePhase) * 0.16;
      const acceleration = -gravity * Math.sin(lantern.angle) - damping * lantern.velocity + breeze;
      lantern.velocity += acceleration * elapsed;
      lantern.velocity *= Math.exp(-0.035 * elapsed);
      setAngle(lantern, lantern.angle + lantern.velocity * elapsed);
    });
    animationFrame = window.requestAnimationFrame(animateLanterns);
  };

  const updateMotionPreference = () => {
    lanterns.forEach((lantern) => {
      lantern.element.disabled = reducedMotion.matches;
      if (reducedMotion.matches) {
        lantern.dragging = false;
        lantern.velocity = 0;
        lantern.element.classList.remove("is-dragging");
        setAngle(lantern, 0);
      }
    });

    if (reducedMotion.matches && animationFrame) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    } else if (!reducedMotion.matches && !animationFrame) {
      previousFrameTime = 0;
      animationFrame = window.requestAnimationFrame(animateLanterns);
    }
  };

  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", updateMotionPreference);
  } else {
    reducedMotion.addListener(updateMotionPreference);
  }
  updateMotionPreference();
}
