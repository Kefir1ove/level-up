// ============================================================
// Feature 1: News cards loaded from the server (GET /api/news),
// with search by title, filter by category and sort by date.
// All three work together on the same list.
// ============================================================
const newsList = document.getElementById("news-list");
const newsStatus = document.getElementById("news-status");
const searchInput = document.getElementById("news-search");
const categorySelect = document.getElementById("news-category");
const sortSelect = document.getElementById("news-sort");

let allNews = []; // everything the server sent; never changed after loading

// "2026-10-13" -> "13 Oct 2026"
function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  });
}

// Builds one news card with createElement; all text goes through textContent
function createNewsCard(item) {
  const card = document.createElement("article");
  card.className =
    "flex flex-col md:flex-row xl:flex-col md:items-start xl:items-stretch " +
    "bg-[#151525] border border-[#9CA3AF]/20 hover:border-[#22D3EE] " +
    "transition rounded-2xl overflow-hidden";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt || item.title;
  image.className = "w-full md:w-64 lg:w-80 xl:w-full";

  const body = document.createElement("div");
  body.className = "flex-1 p-5 md:p-6";

  const meta = document.createElement("div");
  meta.className = "flex items-center gap-3 text-sm";

  const category = document.createElement("span");
  category.className = "text-xs font-bold uppercase tracking-wide text-[#22D3EE]";
  category.textContent = item.category;

  const time = document.createElement("time");
  time.dateTime = item.date;
  time.className = "text-[#9CA3AF]";
  time.textContent = formatDate(item.date);

  meta.append(category, time);

  const title = document.createElement("h3");
  title.className = "text-xl md:text-2xl xl:text-xl font-bold mt-2";
  title.textContent = item.title;

  const text = document.createElement("p");
  text.className = "text-[#9CA3AF] leading-relaxed mt-2";
  text.textContent = item.text;

  body.append(meta, title, text);
  card.append(image, body);
  return card;
}

// common.js listens to this event and repaints the new cards in the current theme
function announceNewContent() {
  document.dispatchEvent(new CustomEvent("levelup:content-changed"));
}

// Clears the list and draws the given cards; shows a message if the array is empty
function renderNews(items) {
  newsList.replaceChildren();

  if (items.length === 0) {
    const message = document.createElement("p");
    message.className = "text-[#9CA3AF]";
    message.textContent = "No news found.";
    newsList.append(message);
  } else {
    items.forEach((item) => newsList.append(createNewsCard(item)));
  }

  announceNewContent();
}

// Returns a NEW sorted array (the original array stays unchanged)
function sortByDate(items, direction) {
  return [...items].sort((a, b) => {
    const difference = new Date(a.date) - new Date(b.date);
    return direction === "oldest" ? difference : -difference;
  });
}

// Search + category filter + sort, one after another
function updateNews() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const filtered = allNews.filter((item) => {
    const matchesCategory = category === "all" || item.category === category;
    const matchesSearch = item.title.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  renderNews(sortByDate(filtered, sortSelect.value));
}

// Fills the category <select> with the categories found in the loaded news
function fillCategories(items) {
  const categories = [...new Set(items.map((item) => item.category))].sort();

  categories.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    categorySelect.append(option);
  });
}

function setControlsDisabled(isDisabled) {
  searchInput.disabled = isDisabled;
  categorySelect.disabled = isDisabled;
  sortSelect.disabled = isDisabled;
}

function showStatus(message) {
  newsStatus.textContent = message;
  newsStatus.classList.toggle("hidden", message === "");
}

// Loads the news from the server
async function loadNews() {
  setControlsDisabled(true);
  newsList.replaceChildren();
  showStatus("Loading…");

  try {
    const response = await fetch("/api/news");

    if (!response.ok) {
      throw new Error("Server answered with status " + response.status);
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Unexpected data format");
    }

    allNews = data;
    fillCategories(allNews);
    showStatus("");
    setControlsDisabled(false);
    updateNews(); // first render: newest first
  } catch (error) {
    console.error("Could not load the news:", error);
    showStatus("Server is not available. Please try again later.");
  }
}

searchInput.addEventListener("input", updateNews);
categorySelect.addEventListener("change", updateNews);
sortSelect.addEventListener("change", updateNews);

loadNews();


// ============================================================
// Feature 2: Countdown timer to the next upcoming release
// Release dates are read from data-release in the table rows.
// Updates every second: days, hours, minutes, seconds.
// ============================================================
const releaseRows = document.querySelectorAll("#releases-body tr[data-release]");
const countdownTitle = document.getElementById("countdown-title");
const countdownTimer = document.getElementById("countdown-timer");
const daysElement = document.getElementById("cd-days");
const hoursElement = document.getElementById("cd-hours");
const minutesElement = document.getElementById("cd-minutes");
const secondsElement = document.getElementById("cd-seconds");

// Finds the closest release that is still in the future (or null)
function getNextRelease() {
  const now = Date.now();
  let next = null;

  releaseRows.forEach((row) => {
    const time = new Date(row.dataset.release).getTime();
    if (time > now && (next === null || time < next.time)) {
      next = { time: time, title: row.cells[1].textContent.trim() };
    }
  });

  return next;
}

// 5 -> "05"
function padNumber(number) {
  return String(number).padStart(2, "0");
}

function updateCountdown() {
  const next = getNextRelease();

  if (next === null) {
    countdownTitle.textContent = "No upcoming releases";
    countdownTimer.classList.add("hidden");
    return;
  }

  countdownTimer.classList.remove("hidden");
  countdownTitle.textContent = next.title;

  const totalSeconds = Math.floor((next.time - Date.now()) / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  daysElement.textContent = padNumber(days);
  hoursElement.textContent = padNumber(hours);
  minutesElement.textContent = padNumber(minutes);
  secondsElement.textContent = padNumber(seconds);
}

updateCountdown(); // show the time immediately, without waiting 1 second
setInterval(updateCountdown, 1000);
