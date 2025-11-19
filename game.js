let gameseq = [];
let userseq = [];
let h2 = document.querySelector("h2");
let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;
let gameOver = false;

// Start the game on keypress
document.addEventListener("keypress", function () {
  if (!started && !gameOver) {
    started = true;
    levelup();
  }
});

// Flash animation for buttons
function btnflash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

// Level Up - show next color
function levelup() {
  userseq = [];
  level++;
  h2.innerText = `LEVEL: ${level}`;

  let randidx = Math.floor(Math.random() * btns.length); // Fixed to use full array
  let randcol = btns[randidx];
  let randbtn = document.querySelector(`.${randcol}`); // Fixed selector with backticks

  gameseq.push(randcol);
  btnflash(randbtn);
}

// Check user's answer
function checkAns(idx) {
  if (userseq[idx] === gameseq[idx]) {
    if (userseq.length === gameseq.length) {
      setTimeout(levelup, 1000);
    }
  } else {
    h2.innerHTML = `GAME OVER<br><br>Your Score: ${level}`; // Fixed template and line breaks
    document.querySelector("body").style.backgroundColor = "red";

    setTimeout(function () {
      document.querySelector("body").style.backgroundColor = "white";
    }, 250);

    end.play();
    reset();
    gameOver = true;
  }
}

// Handle button presses (only if game started and not over)
function btnpress() {
  if (!started && !gameOver) {
    alert("Press any key to start!");
    return;
  }
  if (gameOver) {
    alert("Game over! Please press Restart.");
    return;
  }

  let btn = this;
  btnflash(btn);

  let usercolor = btn.getAttribute("id");
  userseq.push(usercolor);
  checkAns(userseq.length - 1);
}

// Add click listeners to all color buttons
let allbtn = document.querySelectorAll(".btn");
for (let btn of allbtn) {
  btn.addEventListener("click", btnpress);
}

// Reset game values
function reset() {
  started = false;
  gameseq = [];
  userseq = [];
  level = 0;
}

// Restart game via button
function restartGame() {
  gameOver = false;
  started = false;
  gameseq = [];
  userseq = [];
  level = 0;
  h2.innerText = "Press any key to start";
  document.querySelector("body").style.backgroundColor = "white";
}

// Elements
let btn1 = document.getElementById("btn1"); // Restart button
let end = document.getElementById("end-sound");
let audio = document.getElementById("start-sound");

// Hover effects for restart button
function hoverin() {
  btn1.style.backgroundColor = "#27ae60";
  btn1.style.transform = "scale(1.05)";
}

function hoverout() {
  btn1.style.backgroundColor = "#2ecc71";
  btn1.style.transform = "scale(1)";
}

// On click: restart the game
function click() {
  restartGame();
  // Optional: play audio before reload or some other action
  // audio.play();
  // You could use audio.onended = () => { ... }
}

// Attach events
btn1.addEventListener("click", click);
btn1.addEventListener("mouseover", hoverin);
btn1.addEventListener("mouseout", hoverout);
