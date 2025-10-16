let car = document.getElementById("car");
let red = document.getElementById("red");
let yellow = document.getElementById("yellow");
let green = document.getElementById("green");
let msg = document.getElementById("msg");

let position = 0;
let signal = "red";
let moving = false;
let challan = false;

function startSignalCycle() {
  signal = "red";
  red.style.background = "red";
  yellow.style.background = "grey";
  green.style.background = "grey";
  msg.innerText = "🔴 STOP! Wait for 10 seconds";

  setTimeout(() => {
    signal = "yellow";
    red.style.background = "grey";
    yellow.style.background = "yellow";
    green.style.background = "grey";
    msg.innerText = "🟡 Get Ready...";

    setTimeout(() => {
      signal = "green";
      red.style.background = "grey";
      yellow.style.background = "grey";
      green.style.background = "green";
      msg.innerText = "🟢 Go!";
    }, 3000);
  }, 10000);
}

function moveCar() {
  if (signal === "red") {
    msg.innerText = "🚨 You broke the red signal! CHALLAN ISSUED!";
    challan = true;
    return;
  }

  if (signal === "yellow") {
    msg.innerText = "⚠️ Wait! Signal is about to change!";
    return;
  }

  moving = true;
  let move = setInterval(() => {
    if (position < window.innerWidth - 100) {
      position += 5;
      car.style.left = position + "px";
    } else {
      clearInterval(move);
      moving = false;
      msg.innerText = "✅ Vehicle reached safely!";
      position = 0;
      car.style.left = position + "px";
      startSignalCycle();
    }
  }, 40);
}

document.addEventListener("keydown", () => {
  if (!moving && !challan) {
    moveCar();
  }
});

startSignalCycle();
