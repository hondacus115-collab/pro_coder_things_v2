// 💌 Messages shown one by one
const messages = [
  "Hey you!",
  "I’ve been meaning to tell you something...",
  "I greatly value our friendship, buttttt ✨",
  "I have feelings for you 💕",
  "I do not know if I am the right person for you,but 💕",
  "You are perfect for me 💕",
  "So... will you be my Valentine? ❤️"
];

let index = 0;

const messageDiv = document.getElementById("message");
const nextBtn = document.getElementById("nextBtn");
const container = document.querySelector(".container");

// Show message with fade
function showMessage() {
  messageDiv.style.opacity = 0;

  setTimeout(() => {
    messageDiv.textContent = messages[index];
    messageDiv.style.opacity = 1;

    // Final screen
    if (index === messages.length - 1) {
      nextBtn.style.display = "none";
      showValentineButtons();
    }
  }, 200);
}

// Next button click
nextBtn.addEventListener("click", () => {
  if (index < messages.length - 1) {
    index++;
    showMessage();
  }
});

// Initial message
showMessage();

/* =========================
   💖 Valentine buttons
========================= */
function showValentineButtons() {
  const yesBtn = document.createElement("button");
  yesBtn.className = "btn";
  yesBtn.innerText = "Yes 💖";

  const noBtn = document.createElement("button");
  noBtn.className = "btn";
  noBtn.innerText = "No 😒";
  noBtn.style.position = "fixed";
  noBtn.style.zIndex = "4";

  yesBtn.onclick = () => {
    container.innerHTML = `
      <h2>YAY!!! 🥰</h2>
      <p>Best decision ever 💘</p>
    `;
    noBtn.remove();
  };

  noBtn.addEventListener("mouseover", () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });

  container.appendChild(yesBtn);
  document.body.appendChild(noBtn);
}

/* =========================
   🍫 Floating chocolates
========================= */
function createChocolate() {
  const choco = document.createElement("div");
  choco.className = "chocolate";
  choco.innerText = "AMUL";

  choco.style.left = Math.random() * 100 + "vw";
  choco.style.animationDuration = 6 + Math.random() * 6 + "s";
  choco.style.opacity = 0.6 + Math.random() * 0.4;

  document.body.appendChild(choco);

  setTimeout(() => {
    choco.remove();
  }, 12000);
}

setInterval(createChocolate, 500);

/* =========================
   🎈 Floating balloons
========================= */
function createBalloon() {
  const balloon = document.createElement("div");
  balloon.className = "balloon";

  const colors = ["#ff4d6d", "#ff9f1c", "#ffd166", "#4cc9f0", "#c77dff"];
  balloon.style.background =
    colors[Math.floor(Math.random() * colors.length)];

  balloon.style.left = Math.random() * 100 + "vw";
  balloon.style.animationDuration = 10 + Math.random() * 10 + "s";

  document.body.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 20000);
}

setInterval(createBalloon, 1200);