// 🎵 MUSIC
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.onclick = () => {
  if (music.paused) {
    music.play();
    musicBtn.textContent = "🔊";
  } else {
    music.pause();
    musicBtn.textContent = "🔇";
  }
};

// 🌸 OPEN INVITATION
document.getElementById("openBtn").onclick = () => {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("invitation").classList.remove("hidden");
  music.play();
};
const weddingDate = new Date("December 07, 2026 18:00:00").getTime();

function pad(num) {
  return String(num).padStart(2, "0");
}

setInterval(() => {
  const now = new Date().getTime();
  const diff = weddingDate - now;

  if (diff <= 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = pad(days);
  document.getElementById("hours").textContent = pad(hours);
  document.getElementById("minutes").textContent = pad(minutes);
  document.getElementById("seconds").textContent = pad(seconds);
}, 1000);


// 👤 GUEST NAME FROM URL
const params = new URLSearchParams(window.location.search);
const guest = params.get("guest");
if (guest) {
  document.getElementById("displayGuestName").textContent = decodeURIComponent(guest);
  document.getElementById("guestName").value = decodeURIComponent(guest);
}

const rsvpForm = document.getElementById("rsvpForm");
const wishList = document.getElementById("wishList");

rsvpForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const wish = document.getElementById("guestWish").value.trim();
  const status = document.getElementById("guestStatus").value;

  if (!name) return;

  const wishItem = document.createElement("div");
  wishItem.className = "wish-item";

  wishItem.innerHTML = `
    <h4>${name} <span style="opacity:0.7;font-size:13px;">(${status})</span></h4>
    <p>${wish || "💐 សូមជូនពរឲ្យមានសុភមង្គលជានិច្ច 💍"}</p>
  `;

  wishList.prepend(wishItem);

  rsvpForm.reset();
});
