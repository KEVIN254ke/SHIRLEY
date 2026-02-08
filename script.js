const startBtn = document.getElementById("startBtn");
const game = document.getElementById("game");
const message = document.getElementById("message");
const result = document.getElementById("result");

startBtn.addEventListener("click", () => {
  startBtn.classList.add("hidden");
  message.textContent = "Just a small question from my heart…";
  game.classList.remove("hidden");
});

function choose(choice) {
  game.classList.add("hidden");
  result.classList.remove("hidden");

  if (choice === "smile") {
    result.textContent =
      "Your smile. It has a way of fixing everything, even on my worst days 💖";
  } else if (choice === "care") {
    result.textContent =
      "Your kind heart. The way you care feels like home to me 💞";
  } else {
    result.textContent =
      "The way you are. Effortless, real, and impossible not to love 💕";
  }

  setTimeout(() => {
    result.textContent +=
      "\n\nHappy Valentine’s Day, Shirley. You mean more to me than words can say.";
  }, 1200);
}
