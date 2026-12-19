const newsList = document.getElementById("news-list");
const sortSelect = document.getElementById("news-sort");

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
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
  image.alt = item.alt || item.title;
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

function sortByDate(items, direction) {
  return [...items].sort((a, b) => {
    const difference = new Date(a.date) - new Date(b.date);
    return direction === "oldest" ? difference : -difference;
  });
}

function renderNews(items) {
  newsList.replaceChildren();
  const sortedItems = sortByDate(items, sortSelect.value);

  if (sortedItems.length === 0) {
    const message = document.createElement("p");
    message.className = "text-[#9CA3AF]";
    message.textContent = "No news found.";
    newsList.append(message);
    return;
  }

  sortedItems.forEach((item) => newsList.append(createNewsCard(item)));
}

async function loadNews() {
  // On localhost, prefer live news from Express/PostgreSQL.
  // GitHub Pages has no Node.js API, so use the bundled static data instead.
  try {
    const response = await fetch("/api/news");
    if (!response.ok) throw new Error(`News API returned ${response.status}`);

    const items = await response.json();
    if (!Array.isArray(items)) throw new Error("Invalid news response");
    renderNews(items);
  } catch (error) {
    console.info("News API is unavailable; showing the static news list.", error);
    renderNews(Array.isArray(newsItems) ? newsItems : []);
  }
}

sortSelect.addEventListener("change", loadNews);
loadNews();
