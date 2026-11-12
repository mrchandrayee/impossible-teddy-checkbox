const toggle = document.querySelector("#teddyToggle");
const teddy = document.querySelector("#teddy");
const speech = document.querySelector("#speech");
const stateText = document.querySelector("#stateText");
const hint = document.querySelector("#toggleHint");
const resetButton = document.querySelector("#resetButton");

const messages = [
  "Hey! That's mine!",
  "Not so fast!",
  "I saw that!",
  "Nope. Try again!",
  "You can't fool me!"
];
let messageIndex = 0;
let hideTimer;

function showTeddy() {
  teddy.classList.add("show");
  speech.textContent = messages[messageIndex % messages.length];
  messageIndex += 1;
  speech.classList.add("show");
  window.clearTimeout(hideTimer);
  hideTimer = window.setTimeout(() => {
    speech.classList.remove("show");
  }, 1450);
}

toggle.addEventListener("change", () => {
  if (toggle.checked) {
    stateText.textContent = "Status: ON — Teddy caught you!";
    hint.textContent = "The teddy is celebrating your attempt.";
    showTeddy();
  } else {
    stateText.textContent = "Status: OFF";
    hint.textContent = "Click the switch to try your luck";
    teddy.classList.remove("show");
    speech.classList.remove("show");
    window.clearTimeout(hideTimer);
  }
});

resetButton.addEventListener("click", () => {
  toggle.checked = false;
  toggle.dispatchEvent(new Event("change"));
  messageIndex = 0;
});
