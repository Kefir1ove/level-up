// ============================================================
// Admin page: registrations, a form for news, a list of news.
// All data goes to the page with textContent / createElement.
// ============================================================

const registrationsStatus = document.querySelector("#registrations-status");
const registrationsList = document.querySelector("#registrations-list");

const newsForm = document.querySelector("#news-form");
const formStatus = document.querySelector("#form-status");
const addButton = newsForm.querySelector("button");

const newsStatus = document.querySelector("#news-status");
const newsList = document.querySelector("#news-list");


// ============================================================
// Helpers
// ============================================================

// shows a message; isError = true makes it red
function showStatus(element, text, isError) {
  element.textContent = text;
  element.classList.toggle("error", isError);
}

// sends a request and returns the data from the server
async function api(path, options) {
  let response;

  try {
    response = await fetch("/api/" + path, options);
  } catch (error) {
    throw new Error("The server is not available. Start the server and try again.");
  }

  // the answer can be empty (for example after DELETE) → null
  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.error || `Server error ${response.status}`);
  }

  return data;
}

// creates one row: a title and lines of text under it
function createRow(title, lines) {
  const row = document.createElement("li");
  row.className = "review-row";

  const box = document.createElement("div");

  const heading = document.createElement("h3");
  heading.textContent = title;
  box.append(heading);

  lines.forEach((line) => {
    const text = document.createElement("p");
    text.textContent = line;
    box.append(text);
  });

  row.append(box);
  return row;
}


// ============================================================
// 1. Registrations: GET /api/registrations
// ============================================================

async function loadRegistrations() {
  showStatus(registrationsStatus, "Loading…", false);

  try {
    const registrations = await api("registrations");

    registrationsList.replaceChildren();   // clear the old list
    registrations.forEach((person) => {
      const lines = [`${person.email} · ${person.age} years old`];
      if (person.about) {
        lines.push(person.about);
      }
      registrationsList.append(createRow(person.username, lines));
    });

    const message = registrations.length === 0 ? "No registrations yet." : `Total: ${registrations.length}`;
    showStatus(registrationsStatus, message, false);
  } catch (error) {
    showStatus(registrationsStatus, error.message, true);
  }
}


// ============================================================
// 2. Add news: POST /api/news
// ============================================================

newsForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.querySelector("#news-title").value.trim();
  const category = document.querySelector("#news-category").value.trim();
  const date = document.querySelector("#news-date").value;
  const text = document.querySelector("#news-text").value.trim();
  const image = document.querySelector("#news-image").value.trim();

  // "required" does not stop a field with only spaces
  if (title === "" || category === "" || text === "" || image === "") {
    showStatus(formStatus, "Please fill in all fields.", true);
    return;
  }

  addButton.disabled = true;   // no double clicks
  showStatus(formStatus, "Sending…", false);

  try {
    // the same fields as in js/data.js
    await api("news", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, category, date, text, image, alt: title })
    });

    showStatus(formStatus, "The news is added.", false);
    newsForm.reset();
    await loadNews();   // show the new list
  } catch (error) {
    showStatus(formStatus, error.message, true);
  } finally {
    addButton.disabled = false;
  }
});


// ============================================================
// 3. News: GET /api/news and DELETE /api/news/:id
// ============================================================

async function loadNews() {
  showStatus(newsStatus, "Loading…", false);

  try {
    const news = await api("news");

    newsList.replaceChildren();   // clear the old list
    news.forEach((item) => {
      const row = createRow(item.title, [`${item.category} · ${item.date}`, item.text]);

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-button";
      deleteButton.textContent = "Delete";
      deleteButton.addEventListener("click", () => deleteNews(item, deleteButton));

      row.append(deleteButton);
      newsList.append(row);
    });

    showStatus(newsStatus, news.length === 0 ? "No news yet." : `Total: ${news.length}`, false);
  } catch (error) {
    showStatus(newsStatus, error.message, true);
  }
}

async function deleteNews(item, button) {
  if (!confirm(`Delete "${item.title}"?`)) {
    return;
  }

  button.disabled = true;

  try {
    await api(`news/${item.id}`, { method: "DELETE" });
    await loadNews();   // show the new list
  } catch (error) {
    showStatus(newsStatus, error.message, true);
    button.disabled = false;
  }
}


// first load
loadRegistrations();
loadNews();