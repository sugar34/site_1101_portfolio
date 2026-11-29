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
