// ==============================
 // LAUNCHMATE WEBSITE CONFIG
 // Update these two values when you have your real booking page.
 // ==============================

const GOOGLE_BOOKING_URL = "https://calendar.google.com/calendar/u/0/appointments/schedules/REPLACE_WITH_YOUR_BOOKING_ID";
const WHATSAPP_NUMBER = "918295647903"; // Country code + number, no + or spaces
const WHATSAPP_MESSAGE = "Hi, I'm interested in your Product Hunt launch services. I'd like to discuss my product and launch goals.";

// Booking buttons
const calendarButtons = [
  document.getElementById("calendarButton"),
  document.getElementById("calendarButton2")
];

calendarButtons.forEach(button => {
  if (button) button.href = GOOGLE_BOOKING_URL;
});

// WhatsApp buttons
const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
[
  document.getElementById("whatsappButton"),
  document.getElementById("whatsappText")
].forEach(button => {
  if (button) button.href = whatsappUrl;
});

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => nav.classList.toggle("open"));

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

// Current year in footer
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// One-click launch network: nodes light up, converge into alignment, then the rocket launches.
(() => {
  const experience = document.getElementById("networkExperience");
  const launchButton = document.getElementById("networkLaunch");
  const message = document.getElementById("experienceMessage");
  const nodes = [...document.querySelectorAll("[data-network-node]")];
  if (!experience || !launchButton || !message || !nodes.length) return;

  let running = false;
  let timers = [];
  const clearTimers = () => timers.forEach(window.clearTimeout);
  const later = (fn, delay) => timers.push(window.setTimeout(fn, delay));

  launchButton.addEventListener("click", () => {
    if (running) return;
    running = true;
    clearTimers();
    experience.classList.remove("launching", "launched", "aligning");
    nodes.forEach(node => node.classList.remove("node-active"));
    message.textContent = "BRINGING EVERYONE INTO ALIGNMENT...";
    launchButton.querySelector("span:first-child").textContent = "Aligning the network";
    launchButton.disabled = true;

    // Light up each partner, building a sense of coordinated momentum.
    nodes.forEach((node, index) => {
      later(() => node.classList.add("node-active"), 180 + index * 260);
    });

    // After all nodes are active, they move inward together around the product.
    const alignAt = 180 + nodes.length * 260 + 180;
    later(() => {
      experience.classList.add("aligning");
      message.textContent = "FIVE FORCES. ONE LAUNCH.";
      launchButton.querySelector("span:first-child").textContent = "Network aligned";
    }, alignAt);

    // Give the alignment a beat, then lift off.
    later(() => {
      experience.classList.add("launching");
      message.textContent = "EVERYONE ALIGNED. LIFTOFF.";
    }, alignAt + 1050);

    later(() => {
      experience.classList.add("launched");
      launchButton.disabled = false;
      launchButton.querySelector("span:first-child").textContent = "Bring the network together";
      running = false;
    }, alignAt + 3500);

    // Reset the visual so the interaction can be replayed naturally.
    later(() => {
      experience.classList.remove("launching", "launched", "aligning");
      nodes.forEach(node => node.classList.remove("node-active"));
      message.textContent = "THE NETWORK IS IN PLACE.";
    }, alignAt + 5000);
  });
})();
