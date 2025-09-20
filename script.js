const music = document.getElementById("bgMusic");

function showStage(id) {
  document.querySelectorAll('.stage').forEach(stage => {
    stage.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

function showInput() {
  music.play();
  showStage("stage2");
}

function sayHi() {
  const name = document.getElementById("nameInput").value;
  if (!name) {
    alert("Please enter your name!");
    return;
  }
  document.getElementById("hiName").innerText = `Dear ${name} Mam`;
  showStage("stage3");
}

function startGame() {
  showStage("stage4");
}

let heartsClicked = 0;
function nextHeart(num) {
  heartsClicked++;
  if (heartsClicked >= 3) {
    showStage("stage5");
    setTimeout(() => showStage("stage6"), 1500);
    setTimeout(() => showStage("stage7"), 4000);
  }
}

function askGift() {
  showStage("stage8");
}

function giftResponse(choice) {
  if (choice === "yes") {
    showStage("stage9");
  } else {
    alert("Okay! But surprises are coming anyways click it 😄");
  }
}

// 💖 Floating Hearts Generator
function createHearts() {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.animationDuration = Math.random() * 5 + 5 + 's';
    document.body.appendChild(heart);
  }
}

createHearts();
