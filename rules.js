let btn1 = document.getElementById("btn1");
let audio = document.getElementById("start-sound");

function hoverin() {
  btn1.style.backgroundColor = "#27ae60"; // darker green
  btn1.style.transform = "scale(1.05)";
}

function click() {
  audio.playbackRate = 1;
  audio.play();
  setTimeout(() => {
    window.location.href = "game.html";
  }, audio.duration * 500);

  //   audio.onended = function() {
  //     window.location.href = "game.html"; // Change as needed
  //   };
}

function hoverout() {
  btn1.style.backgroundColor = "#2ecc71";
  btn1.style.transform = "scale(1)";
}

btn1.addEventListener("click", click);

btn1.addEventListener("mouseover", hoverin);

btn1.addEventListener("mouseout", hoverout);
