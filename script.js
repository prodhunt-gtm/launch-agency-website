// LaunchMate website configuration.
// Calendly strategy-call booking page.
const BOOKING_URL = "https://calendly.com/pulkitaggarwal0123/30min";
const WHATSAPP_NUMBER = "918295647903"; // Original contact number; country code, no + or spaces.
const WHATSAPP_MESSAGE = "Hi, I'm interested in your Product Hunt launch services. I'd like to discuss my product and launch goals.";

// Historical portfolio is visible as requested; individual records are linked.
const PUBLISH_APPROVED_TESTIMONIALS = false;
const testimonials = document.getElementById("testimonials");
const testimonialGrid = document.getElementById("testimonialGrid");
if (testimonials && testimonialGrid) {
  testimonials.hidden = !(PUBLISH_APPROVED_TESTIMONIALS && testimonialGrid.querySelector(".testimonial-card"));
}

// Booking and WhatsApp: the existing phone number is the functional fallback
// if the scheduling URL is removed or invalid.
let hasCalendar = false;
try {
  const url = new URL(BOOKING_URL);
  hasCalendar = url.protocol === "https:" && !BOOKING_URL.includes("REPLACE_WITH");
} catch (_) {
  hasCalendar = false;
}
const calendarButtons = [document.getElementById("calendarButton"), document.getElementById("calendarButton2")].filter(Boolean);
const whatsappButtons = [document.getElementById("whatsappButton"), document.getElementById("whatsappText")].filter(Boolean);
const bookingNote = document.getElementById("bookingNote");
const packageNotice = document.getElementById("selectedPackage");
const packageText = document.getElementById("selectedPackageText");
let selectedPlan = "";
const whatsappLink = message => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function updateBookingLinks() {
  const planContext = selectedPlan ? ` I'm interested in the ${selectedPlan} package.` : "";
  const bookingMessage = "Hi, I'd like to book a free Product Hunt launch strategy call." + planContext;
  calendarButtons.forEach(button => {
    button.href = hasCalendar ? BOOKING_URL : whatsappLink(bookingMessage);
  });
  whatsappButtons.forEach(button => button.href = whatsappLink(WHATSAPP_MESSAGE + planContext));
  if (bookingNote) {
    bookingNote.textContent = hasCalendar ? "See available times and your time zone on Calendly." : "Message us on WhatsApp to arrange your strategy call.";
  }
  const calendarButton2 = document.getElementById("calendarButton2");
  if (calendarButton2) calendarButton2.textContent = hasCalendar ? "Choose a time ↗" : "Request a time on WhatsApp ↗";
  if (packageNotice && packageText) {
    packageText.textContent = selectedPlan ? `Discussing: ${selectedPlan}` : "";
    packageNotice.hidden = !selectedPlan;
  }
}

document.querySelectorAll(".plan-quote").forEach(button => {
  button.addEventListener("click", () => {
    selectedPlan = button.dataset.plan || "";
    updateBookingLinks();
  });
});
document.getElementById("clearPackage")?.addEventListener("click", () => {
  selectedPlan = "";
  updateBookingLinks();
});
updateBookingLinks();

// Mobile navigation, keyboard dismissal and accessible expanded state.
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
if (menuToggle && nav) {
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuToggle.textContent = open ? "✕" : "☰";
  }
  menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });
  window.matchMedia("(min-width: 721px)").addEventListener("change", event => {
    if (event.matches) setMenu(false);
  });
}

// Current year in footer.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// Whole-page expedition: scrolling advances the route from base camp to summit.
// All content and navigation remain usable with JavaScript disabled.
(() => {
  const canvas = document.getElementById("expeditionCanvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  if (!context) return;
  const ids = ["home", "results", "process", "pricing", "faq", "book"];
  const sections = ids.map(id => document.getElementById(id));
  if (sections.some(section => !section)) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = document.querySelector(".header");
  let w = 0, h = 0, ratio = 1, pending = false;

  // Five climbing segments, aligned to the six page sections.
  const route = [
    [.59, .91], [.73, .77], [.68, .64],
    [.80, .49], [.77, .35], [.88, .16]
  ];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const lerp = (a, b, t) => a + (b - a) * t;

  function sectionProgress() {
    const y = window.scrollY;
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    if (!max) return 0;
    const offset = (header?.getBoundingClientRect().height || 0) + 8;
    const anchors = sections.map((section, i) => {
      if (i === 0) return 0;
      if (i === sections.length - 1) return max;
      return clamp(section.getBoundingClientRect().top + y - offset, 0, max);
    });
    for (let i = 1; i < anchors.length; i++) {
      if (y < anchors[i]) {
        return (i - 1 + clamp((y - anchors[i - 1]) / Math.max(1, anchors[i] - anchors[i - 1]), 0, 1)) / (anchors.length - 1);
      }
    }
    return 1;
  }

  function render() {
    pending = false;
    const reduced = motion.matches;
    const p = reduced ? 0 : sectionProgress();
    const compact = w < 720;
    const zoom = reduced ? 1 : 1 + p * .12;
    // Camera tracks gently uphill: the terrain drifts downward as the route climbs.
    const drift = p * h * .085;
    const transform = ([x, y]) => [
      w * (.88 + (x - .88) * zoom),
      h * (.16 + (y - .16) * zoom) + drift
    ];
    const path = points => {
      context.beginPath();
      points.forEach((point, i) => {
        const [x,y] = transform(point);
        i ? context.lineTo(x,y) : context.moveTo(x,y);
      });
    };
    const shape = (points, fill) => {
      path(points);
      context.closePath();
      context.fillStyle = fill;
      context.fill();
    };
    const line = (points, fill, width = 1, dash = []) => {
      path(points);
      context.strokeStyle = fill;
      context.lineWidth = width;
      context.setLineDash(dash);
      context.lineCap = "round";
      context.lineJoin = "round";
      context.stroke();
      context.setLineDash([]);
    };
    const dot = (point, radius, fill, stroke, strokeWidth = 1) => {
      const [x,y] = transform(point);
      context.beginPath();
      context.arc(x,y,radius,0,Math.PI*2);
      context.fillStyle = fill;
      context.fill();
      if (stroke) {
        context.strokeStyle = stroke;
        context.lineWidth = strokeWidth;
        context.stroke();
      }
    };
    context.setTransform(ratio,0,0,ratio,0,0);
    context.clearRect(0,0,w,h);

    // Muted layered relief, styled to match LaunchMate's existing cream and orange palette.
    const haze = context.createLinearGradient(0,0,0,h);
    haze.addColorStop(0,"#fdf3e9");
    haze.addColorStop(1,"#e9c4a9");
    context.fillStyle = haze;
    context.fillRect(0,0,w,h);

    shape([[-.12,1.25],[-.12,.93],[.13,.63],[.27,.73],[.44,.39],[.55,.57],[.65,.48],[.80,.78],[1.15,.63],[1.15,1.25]],"#e7c7b0");
    shape([[.20,1.24],[.27,.89],[.49,.63],[.58,.70],[.70,.40],[.76,.48],[.94,.31],[1.18,.65],[1.18,1.25]],"#dcb49a");
    const rock = context.createLinearGradient(w*.66,h*.15,w,h);
    rock.addColorStop(0,"#eed3bd");
    rock.addColorStop(1,"#c48f70");
    shape([[.28,1.25],[.44,.91],[.55,.79],[.61,.63],[.67,.65],[.72,.43],[.77,.39],[.88,.16],[.95,.33],[1.05,.52],[1.19,.77],[1.20,1.3]],rock);
    shape([[.88,.16],[.89,.42],[.94,.58],[.87,.81],[.94,1.25],[1.20,1.25],[1.19,.77],[1.05,.52],[.95,.33]],"#bd876a");
    shape([[.88,.16],[.77,.39],[.72,.43],[.79,.43],[.82,.34],[.86,.38],[.89,.32],[.92,.35],[.95,.33]],"#fff3e4");
    shape([[.77,.39],[.82,.34],[.80,.56],[.74,.67],[.77,.74],[.68,.97],[.63,1.25],[.43,1.25],[.55,.79],[.61,.63],[.67,.65],[.72,.43]],"#dfb497");
    shape([[.89,.42],[.94,.58],[.87,.81],[.94,1.25],[.77,1.25],[.78,1.02],[.81,.81],[.78,.65]],"#cc9a7d");
    // Strata and ridge detail, so the illustration feels like terrain rather than a flat triangle.
    line([[.42,1.02],[.55,.86],[.64,.79],[.68,.67],[.76,.59],[.81,.46],[.87,.39]],"#986d523c",1.1);
    line([[.55,1.10],[.66,.96],[.73,.86],[.76,.74],[.84,.64],[.88,.51]],"#986d5240",1.1);
    line([[.94,.43],[.98,.57],[.96,.68],[1.08,.86]],"#95644748",1.2);
    line([[.96,.73],[1.00,.86],[.99,1.02]],"#95644748",1.2);

    // Untraversed route first, then the orange portion whose length follows scroll.
    line(route,"#a16c508c",compact?1.5:2,[5,7]);
    const cursor = p * (route.length - 1);
    const segment = Math.min(route.length - 2,Math.floor(cursor));
    const t = clamp(cursor - segment,0,1);
    const here = [lerp(route[segment][0],route[segment+1][0],t),
                  lerp(route[segment][1],route[segment+1][1],t)];
    if (!reduced) line([...route.slice(0,segment+1),here],"#e45d2b",compact?2.5:3);
    route.forEach((point,i) => {
      const reached = !reduced && i <= cursor;
      dot(point,compact?3:4,reached?"#ed6b38":"#f9e3cf",reached?"#c64e25":"#9e755e",1.5);
    });
    if (!reduced) {
      dot(here,compact?9:12,"#ff6b352b",null);
      dot(here,compact?4:5,"#ff6b35","#fff8ef",2);
    }
    // A little summit flag, painted into the mountain itself.
    line([[.88,.16],[.88,.115]],"#80553e",1.6);
    shape([[.88,.115],[.915,.127],[.88,.14]],p>.995?"#ff6b35":"#bc876d");
    canvas.parentElement.classList.add("has-canvas");
  }

  function schedule() {
    if (pending) return;
    pending = true;
    window.requestAnimationFrame(render);
  }
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    if (!w || !h) return;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    schedule();
  }
  window.addEventListener("scroll", () => { if (!motion.matches) schedule(); }, {passive:true});
  window.addEventListener("resize", resize, {passive:true});
  // FAQ expansion, font loading or responsive wrapping can change section offsets.
  if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(document.querySelector("main"));
  motion.addEventListener("change",schedule);
  window.addEventListener("pageshow",schedule);
  resize();
})();
