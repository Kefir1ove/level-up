const newsList = document.getElementById("news-list");
const sortSelect = document.getElementById("news-sort");


function formatDate(isoDate) {
  return new Date(isoDate).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC"
  });
}

function createNewsCard(item) {
  const card = document.createElement("article");
  card.className =
    "flex flex-col md:flex-row xl:flex-col md:items-start xl:items-stretch " +
    "bg-[#151525] border border-[#9CA3AF]/20 hover:border-[#22D3EE] " +
    "transition rounded-2xl overflow-hidden";

  const image = document.createElement("img");
  image.src = item.image;
  image.alt = item.alt;
  image.className = "w-full md:w-64 lg:w-80 xl:w-full";

  const body = document.createElement("div");
  body.className = "flex-1 p-5 md:p-6";

  const time = document.createElement("time");
  time.dateTime = item.date;
  time.className = "text-sm text-[#9CA3AF]";
  time.textContent = formatDate(item.date);

  const title = document.createElement("h3");
  title.className = "text-xl md:text-2xl xl:text-xl font-bold mt-2";
  title.textContent = item.title;

  const text = document.createElement("p");
  text.className = "text-[#9CA3AF] leading-relaxed mt-2";
  text.textContent = item.text;

  body.append(time, title, text);
  card.append(image, body);
  return card;
}

function renderNews(items) {
  newsList.replaceChildren();

  if (items.length === 0) {
    const message = document.createElement("p");
    message.className = "text-[#9CA3AF]";
    message.textContent = "No news found.";
    newsList.append(message);
    return;
  }

  items.forEach((item) => newsList.append(createNewsCard(item)));
}

function sortByDate(items, direction) {
  return [...items].sort((a, b) => {
    const difference = new Date(a.date) - new Date(b.date);
    return direction === "oldest" ? difference : -difference;
  });
}

function handleSortChange() {
  renderNews(sortByDate(fetch("/api/news"), sortSelect.value));
}

sortSelect.addEventListener("change", handleSortChange);
handleSortChange(); 



const releaseRows = document.querySelectorAll("#releases-body tr[data-release]");
const countdownTitle = document.getElementById("countdown-title");
const countdownTimer = document.getElementById("countdown-timer");
const daysElement = document.getElementById("cd-days");
const hoursElement = document.getElementById("cd-hours");
const minutesElement = document.getElementById("cd-minutes");
const secondsElement = document.getElementById("cd-seconds");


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

updateCountdown(); 
setInterval(updateCountdown, 1000);
