function SignUp() {}
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user === "Nail" && pass == "Tech") {
    document.getElementById("loginSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
  } else {
    document.getElementById("loginMsg").innerText = "Invalid login!!!";
  }
}

let gasData = [];
let labels = [];

const ctx = document.getElementById("gasChart").getContext("2d");
const gasChart = new Chart(ctx, {
  type: "line",
  data: {
    labels: labels,
    datasets: [
      {
        label: "Gas levels (ppm)",
        data: gasData,
        borderWidth: 2,
      },
    ],
  },
});

function checkGas() {
  let gasLevel = Math.floor(Math.random() * 500);
  document.getElementById("gasValue").innerText = gasLevel + " ppm";

  let statusText = document.getElementById("status");

  if (gasLevel < 200) {
    statusText.innerText = "Status: Safe";
    statusText.className = "safe";
  } else {
    statusText.innerText = "Status: Danger!";
    statusText.className = "danger";
    alert("Warning,warning! Gas level is too high!");
  }

  gasData.push(gasLevel);
  labels.push("Check " + gasData.length);
  gasChart.update();
}
