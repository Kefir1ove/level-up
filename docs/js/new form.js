const gamesContainer = document.querySelector("#games-container");
const noGamesMessage = document.querySelector("#no-games-message");
const searchInput = document.querySelector("#game-search");
const genreButtons = document.querySelectorAll("[data-genre]");

let selectedGenre = "all";

// draws the cards from a list of games
function renderGames(list) {
  gamesContainer.textContent = "";

  for (const game of list) {
    const card = document.createElement("article");
    card.className = "bg-[#151525] rounded-3xl overflow-hidden";

    const image = document.createElement("img");
    image.src = game.image;
    image.alt = game.name;
    image.className = "w-full h-64 object-cover";

    const title = document.createElement("h3");
    title.className = "text-xl font-extrabold px-6 pt-6";
    title.textContent = game.name;

    const info = document.createElement("p");
    info.className = "text-[#9CA3AF] px-6 pb-6";
    info.textContent = game.genre + " · " + game.rating;

    card.append(image, title, info);
    gamesContainer.append(card);
  }

  // no cards → show the message
  if (list.length === 0) {
    noGamesMessage.hidden = false;
  } else {
    noGamesMessage.hidden = true;
  }
}

// keeps only the games that match the genre and the search text
function updateGames() {
  const text = searchInput.value.trim().toLowerCase();

  const result = games.filter((game) => {
    if (selectedGenre !== "all" && game.genre !== selectedGenre) {
      return false;
    }
    return game.name.toLowerCase().includes(text);
  });

  renderGames(result);
}

// typing in the search box
searchInput.addEventListener("input", updateGames);

// clicking a genre button
genreButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedGenre = button.dataset.genre;

    genreButtons.forEach((b) => b.classList.remove("bg-[#8B5CF6]"));
    button.classList.add("bg-[#8B5CF6]");

    updateGames();
  });
});

renderGames(games);


// Extra  Character counter


const messageInput = document.querySelector("#visitor-message");
const counter = document.querySelector("#character-count");

function updateCounter() {
  const length = messageInput.value.length;
  counter.textContent = `${length} / 300`;

  if (length > 270) {
    counter.classList.add("text-red-400");
  } else {
    counter.classList.remove("text-red-400");
  }
}

// "input" fires on every key
messageInput.addEventListener("input", updateCounter);


// R4 · The form works

const form = document.querySelector("#feedback-form");
const nameInput = document.querySelector("#visitor-name");
const emailInput = document.querySelector("#visitor-email");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const messageError = document.querySelector("#message-error");
const successMessage = document.querySelector("#feedback-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // read the values; trim() removes spaces, so "   " counts as empty
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // remove the old messages
  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMessage.textContent = "";

  let hasError = false;

  // name: must not be empty
  if (name === "") {
    nameError.textContent = "Please enter your name.";
    hasError = true;
  }

  // email: must not be empty and must have "@" and "."
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    hasError = true;
  } else if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Enter an email like name@mail.kz.";
    hasError = true;
  }

  // message: at least 10 characters
  if (message.length < 10) {
    messageError.textContent = "The message must have at least 10 characters.";
    hasError = true;
  }

  // there are mistakes → stop here
  if (hasError) {
    return;
  }

  // everything is correct
  successMessage.textContent = `Thank you, ${name}! Your message was sent.`;
  form.reset();     // clear all fields
  updateCounter();  // the counter shows "0 / 300" again
});
