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
