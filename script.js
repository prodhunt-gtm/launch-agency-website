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
