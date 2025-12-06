let homeScoreEl = document.getElementById("home-score");
let awayScoreEl = document.getElementById("guest-score");

let home = 0;
let away = 0;

function add(where, points) {
  if (where === "home") {
    home += points;
    homeScoreEl.textContent = home;
  } else {
    away += points;
    awayScoreEl.textContent = away;
  }
}

function add1home() {
  add("home", 1);
}
function add2home() {
  add("home", 2);
}
function add3home() {
  add("home", 3);
}

function add1guest() {
  add("guest", 1);
}
function add2guest() {
  add("guest", 2);
}
function add3guest() {
  add("guest", 3);
}

//before refactor

// function add1home() {

//   home += 1;
//   homeScore.textContent = home;
// }
// function add2home() {

//   home += 2;
//   homeScore.textContent = home;
// }
// function add3home() {

//   home += 3;
//   homeScore.textContent = home;
// }

// function add1guest() {
//   away += 1;
//   awayScore.textContent = away;
// }
// function add2guest() {
//   away += 2;
//   awayScore.textContent = away;
// }
// function add3guest() {
//   away += 3;
//   awayScore.textContent = away;
// }
