function updateClock() {
  const now = new Date();
  const rawHours = now.getHours();
  const period = rawHours >= 12 ? "PM" : "AM";

  const hours = String(rawHours % 12 || 12).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  const timeEl = document.getElementById("time");
  const dateEl = document.getElementById("date");

  if (timeEl) {
    timeEl.innerText = `${hours}:${minutes}:${seconds} ${period}`;
  }
  if (dateEl) {
    dateEl.innerText = now.toDateString();
  }
}

updateClock();
setInterval(updateClock, 1000);
