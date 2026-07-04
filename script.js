const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz1ny6184fy8LijFw7GxI0IFaJpCPW7-Dp_cEGbYxsGKzbYoP2HbPavo8g58gyHkHbQEQ/exec";
const WEDDING_DATE = new Date("2026-08-06T19:30:00+03:00");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const startBtn = document.getElementById("startBtn");
const hero = document.getElementById("hero");
const invite = document.getElementById("invite");
const form = document.getElementById("rsvpForm");
const submitBtn = document.getElementById("submitBtn");
const successMsg = document.getElementById("successMsg");
const countdown = document.getElementById("countdown");

let musicOn = false;

function playMusic() {
  music.play().then(() => {
    musicOn = true;
    musicBtn.textContent = "♪ השתקת מוזיקה";
    musicBtn.setAttribute("aria-label", "השתקת מוזיקה");
  }).catch(() => {
    musicOn = false;
    musicBtn.textContent = "♪ הפעלת מוזיקה";
  });
}

function pauseMusic() {
  music.pause();
  musicOn = false;
  musicBtn.textContent = "♪ הפעלת מוזיקה";
  musicBtn.setAttribute("aria-label", "הפעלת מוזיקה");
}

musicBtn.addEventListener("click", () => {
  if (musicOn) pauseMusic();
  else playMusic();
});

startBtn.addEventListener("click", () => {
  hero.classList.add("hidden");
  invite.classList.remove("hidden");
  playMusic();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateCountdown() {
  const now = new Date();
  const diff = WEDDING_DATE - now;

  if (diff <= 0) {
    countdown.textContent = "היום חוגגים!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  countdown.textContent = `עוד ${days} ימים, ${hours} שעות ו-${minutes} דקות`;
}

updateCountdown();
setInterval(updateCountdown, 60 * 1000);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    attendance: document.getElementById("attendance").value,
    guests: document.getElementById("guests").value
  };

  if (!data.name || !data.attendance || !data.guests) return;

  submitBtn.disabled = true;
  submitBtn.textContent = "שולח...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(data)
    });

    form.reset();
    successMsg.style.display = "block";
    submitBtn.textContent = "נשלח בהצלחה";

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "שליחת אישור הגעה";
    }, 1800);
  } catch (error) {
    submitBtn.disabled = false;
    submitBtn.textContent = "שליחת אישור הגעה";
    alert("משהו השתבש. נסו שוב בבקשה.");
  }
});
