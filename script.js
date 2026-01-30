let hrs = document.getElementById("hrs");
let mnts = document.getElementById("mnts");
let sec = document.getElementById("sec");
let timeformat = document.getElementById("timeformat");

function updatetime() {
  let currentTime = new Date();
  hrs.innerHTML =
    ((currentTime.getHours() % 12 || 12) < 10 ? "0" : "") +
    (currentTime.getHours() % 12 || 12);
  mnts.innerHTML =
    (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
  sec.innerHTML =
    (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
  timeformat.innerHTML = currentTime.getHours() < 12 ? "AM" : "PM";
}
setInterval(updatetime, 1000);
updatetime();