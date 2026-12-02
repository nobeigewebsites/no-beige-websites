"use strict";

const weddingThemes = {
  botanical: {
    names: "Amelia & Oliver",
    initials: "A & O",
    date: "2027-06-12",
    dateLabel: "12 June 2027",
    deadline: "12 May 2027",
    location: "The English countryside",
    subtitle: "We're getting married",
    ceremony: "The Garden House",
    reception: "The Garden Pavilion",
    symbol: "❧",
    story: "What began with a chance meeting over coffee turned into countryside walks, endless laughter and a love neither of us expected."
  },

  luxe: {
    names: "Isabella & Alexander",
    initials: "I & A",
    date: "2027-09-18",
    dateLabel: "18 September 2027",
    deadline: "18 August 2027",
    location: "An elegant country estate",
    subtitle: "An invitation to celebrate our love",
    ceremony: "The Grand Hall",
    reception: "The Champagne Ballroom",
    symbol: "✦",
    story: "Our story began at a dinner with mutual friends. One conversation became an evening, one evening became a lifetime of plans, and here we are."
  },

  bohemian: {
    names: "Willow & Noah",
    initials: "W & N",
    date: "2027-07-24",
    dateLabel: "24 July 2027",
    deadline: "24 June 2027",
    location: "A celebration beneath the trees",
    subtitle: "Let's celebrate love",
    ceremony: "The Woodland Clearing",
    reception: "The Meadow Tipi",
    symbol: "☼",
    story: "We met on an adventure, fell in love beneath the stars and discovered that home was wherever we happened to be together."
  },

  modern: {
    names: "Alex & Jordan",
    initials: "A & J",
    date: "2027-09-04",
    dateLabel: "4 September 2027",
    deadline: "4 August 2027",
    location: "A contemporary city celebration",
    subtitle: "One day. One love. One incredible party.",
    ceremony: "The City Loft",
    reception: "The Rooftop Studio",
    symbol: "+",
    story: "No complicated love story here. We met, we laughed, we clicked. Years of adventures later, we decided to make it official."
  },

  romantic: {
    names: "Charlotte & Emily",
    initials: "C & E",
    date: "2027-08-14",
    dateLabel: "14 August 2027",
    deadline: "14 July 2027",
    location: "A romantic garden celebration",
    subtitle: "Our forever begins",
    ceremony: "The Rose Garden",
    reception: "The Orangery",
    symbol: "♡",
    story: "Our friendship slowly became something more beautiful than either of us could have imagined. Now we get to celebrate that love with everyone we treasure."
  },

  destination: {
    names: "Lucia & Daniel",
    initials: "L & D",
    date: "2027-07-10",
    dateLabel: "10 July 2027",
    deadline: "10 June 2027",
    location: "Southern Italy",
    subtitle: "Amore, sole e felicità",
    ceremony: "Villa del Sole",
    reception: "The Olive Terrace",
    symbol: "☀",
    story: "We fell in love with travelling, with Italy and, somewhere between the sunshine and the little cobbled streets, with each other."
  }
};

const byId = id => document.getElementById(id);

let activeTheme = "botanical";

function setText(id, value) {
  const element = byId(id);
  if (element) element.textContent = value;
}

function applyTheme(theme) {
  if (!Object.prototype.hasOwnProperty.call(weddingThemes, theme)) {
    theme = "botanical";
  }

  activeTheme = theme;
  const data = weddingThemes[theme];

  document.body.dataset.theme = theme;
  byId("theme-picker").value = theme;

  setText("couple-names", data.names);
  setText("closing-names", data.names);
  setText("monogram", data.initials);
  setText("hero-subtitle", data.subtitle);
  setText("wedding-date", data.dateLabel);
  setText("closing-date", data.dateLabel);
  setText("wedding-location", data.location);
  setText("ceremony-venue", data.ceremony);
  setText("reception-venue", data.reception);
  setText("story-copy", data.story);
  setText("rsvp-deadline", "Please reply by " + data.deadline + ".");

  document.querySelector(".hero-decoration").textContent = data.symbol;

  document.title = data.names + " | Wedding Website Demo";

  const url = new URL(window.location.href);
  url.searchParams.set("theme", theme);
  history.replaceState(null, "", url);

  byId("rsvp-result").hidden = true;
  byId("rsvp-form").reset();
  byId("attendance-details").hidden = true;
  byId("guestbook-form").reset();
  byId("guestbook-preview").replaceChildren();

  updateCountdown();
}

function updateCountdown() {
  const data = weddingThemes[activeTheme];

  // UK demonstration dates use British Summer Time.
  // Destination demonstration uses Italian summer time.
  const offset = activeTheme === "destination" ? "+02:00" : "+01:00";

  const target = new Date(
    data.date + "T14:00:00" + offset
  ).getTime();

  const remaining = Math.max(0, target - Date.now());

  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);

  setText("days", String(days).padStart(2, "0"));
  setText("hours", String(hours).padStart(2, "0"));
  setText("minutes", String(minutes).padStart(2, "0"));
  setText("seconds", String(seconds).padStart(2, "0"));

  setText(
    "countdown-message",
    remaining === 0 ? "Our forever has begun!" : ""
  );
}

const initialTheme = new URLSearchParams(
  window.location.search
).get("theme") || "botanical";

applyTheme(initialTheme);

byId("theme-picker").addEventListener("change", event => {
  applyTheme(event.target.value);
});

setInterval(updateCountdown, 1000);

const menuButton = byId("menu-toggle");
const navigation = byId("wedding-nav");

function closeMenu() {
  navigation.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

document.querySelectorAll('input[name="attendance"]').forEach(input => {
  input.addEventListener("change", event => {
    const attending = event.target.value === "yes";

    byId("attendance-details").hidden = !attending;
    byId("meal").disabled = !attending;
    byId("dietary").disabled = !attending;
    byId("rsvp-result").hidden = true;
  });
});

byId("rsvp-form").addEventListener("submit", event => {
  event.preventDefault();

  const data = new FormData(event.currentTarget);
  const name = String(data.get("guestName") || "").trim();
  const attending = data.get("attendance") === "yes";

  if (!name) return;

  const result = byId("rsvp-result");
  result.replaceChildren();

  const heading = document.createElement("strong");
  heading.textContent = "Thank you, " + name + "!";

  const message = document.createElement("p");
  message.textContent = attending
    ? "Your demonstration response shows that you will be attending."
    : "Your demonstration response shows that you cannot attend.";

  const notice = document.createElement("small");
  notice.textContent = "Preview only. No RSVP has been sent or saved.";

  result.append(heading, message, notice);
  result.hidden = false;
});

byId("guestbook-form").addEventListener("submit", event => {
  event.preventDefault();

  const name = byId("guestbook-name").value.trim();
  const message = byId("guestbook-message").value.trim();

  if (!name || !message) return;

  const quote = document.createElement("blockquote");
  quote.className = "guest-message";

  const text = document.createElement("p");
  text.textContent = message;

  const author = document.createElement("cite");
  author.textContent = "— " + name;

  quote.append(text, author);

  byId("guestbook-preview").replaceChildren(quote);
  byId("guestbook-message").value = "";
});
