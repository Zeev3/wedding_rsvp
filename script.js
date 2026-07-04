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
const showRsvpBtn = document.getElementById("showRsvpBtn");
const calendarBtn = document.getElementById("calendarBtn");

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
  playMusic();
  hero.classList.add("fade-out");

  setTimeout(() => {
    hero.remove();
    document.body.classList.add("invite-open");
    invite.classList.remove("hidden");
    invite.style.display = "block";
    invite.classList.add("fade-in");
    window.scrollTo(0, 0);
  }, 520);
});

showRsvpBtn.addEventListener("click", () => {
  form.classList.remove("hidden-panel");
  form.classList.add("reveal-panel");
  showRsvpBtn.style.display = "none";
  setTimeout(() => form.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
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

function setupCalendarLink() {
  const title = encodeURIComponent("החתונה של יעל וזאב");
  const details = encodeURIComponent("יעל וזאב חוגגים נישואין 💛");
  const location = encodeURIComponent("כ״ח באייר 19, חדרה");
  const dates = "20260806T163000Z/20260806T213000Z"; // 19:30-00:30 Israel time
  calendarBtn.href = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
}

updateCountdown();
setupCalendarLink();
setInterval(updateCountdown, 60 * 1000);

function launchConfetti() {
  const colors = ["#f4d28b", "#fff7e6", "#c8953b", "#ffe7ad"];

  for (let i = 0; i < 44; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 280}ms`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const data = {
    name: document.getElementById("name").value.trim(),
    attendance: document.getElementById("attendance").value,
    guests: document.getElementById("guests").value
  };

  if (!data.name || !data.attendance || !data.guests) return;

  const previousName = localStorage.getItem("wedding_rsvp_name");
  if (previousName && previousName === data.name) {
    successMsg.querySelector("h3").textContent = "כבר קיבלנו את האישור שלך";
    successMsg.querySelectorAll("p")[0].textContent = "אפשר לעדכן אותנו אישית אם משהו השתנה.";
    form.classList.add("submitted");
    successMsg.style.display = "block";
    launchConfetti();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "שולח...";

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      body: JSON.stringify(data)
    });

    localStorage.setItem("wedding_rsvp_name", data.name);
    form.reset();
    form.classList.add("submitted");
    successMsg.style.display = "block";
    launchConfetti();
    submitBtn.textContent = "נשלח בהצלחה";
  } catch (error) {
    submitBtn.disabled = false;
    submitBtn.textContent = "שליחת אישור הגעה";
    alert("משהו השתבש. נסו שוב בבקשה.");
  }
});
