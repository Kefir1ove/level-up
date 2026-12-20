// ============================================================
// Extra · Modal window for registration
// The "Sign up" buttons open the window.
// It closes with the × button, a click outside the box and the Esc key.
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
const registerModal = document.querySelector("#register-modal");
const openButtons = document.querySelectorAll(".open-register");
const closeButton = document.querySelector("#close-register");
const mainNavigation = document.querySelector("#main-navigation");

function openModal() {
  registerModal.classList.remove("hidden");
  mainNavigation.classList.add("hidden");   // close the burger menu on the phone
}

function closeModal() {
  registerModal.classList.add("hidden");
}

// every "Sign up" button (desktop and phone) opens the window
openButtons.forEach((button) => {
  button.addEventListener("click", openModal);
});

// the × button
closeButton.addEventListener("click", closeModal);

// a click on the dark background (not on the white box)
registerModal.addEventListener("click", (e) => {
  if (e.target === registerModal) {
    closeModal();
  }
});

// the Esc key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});


// ============================================================
// Extra · Character counter
// While the visitor types in "About you", it shows "35 / 300".
// Near the limit (more than 270) the counter turns red.
// ============================================================

const aboutInput = document.querySelector("#about");
const counter = document.querySelector("#character-count");

function updateCounter() {
  const length = aboutInput.value.length;
  counter.textContent = `${length} / 300`;

  if (length > 270) {
    counter.classList.add("text-red-400");
  } else {
    counter.classList.remove("text-red-400");
  }
}

// "input" fires on every key
aboutInput.addEventListener("input", updateCounter);


// ============================================================
// R4  Registration form
// ============================================================

const form = document.querySelector("#register-form");

const usernameInput = document.querySelector("#username");
const emailInput = document.querySelector("#email");
const ageInput = document.querySelector("#age");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirm");

const usernameError = document.querySelector("#username-error");
const emailError = document.querySelector("#email-error");
const ageError = document.querySelector("#age-error");
const passwordError = document.querySelector("#password-error");
const confirmError = document.querySelector("#confirm-error");
const successMessage = document.querySelector("#success-message");
const submitButton = form.querySelector('button[type="submit"]');

// one message under the button: green = success, red = error
function showMessage(text, isError) {
  successMessage.textContent = text;
  successMessage.classList.toggle("error", isError);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // read the values; trim() removes spaces, so "   " counts as empty
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const age = Number(ageInput.value);   // the text "17" → the number 17
  const password = passwordInput.value;
  const confirm = confirmInput.value;
  const about = aboutInput.value.trim();

  // remove the old messages
  usernameError.textContent = "";
  emailError.textContent = "";
  ageError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  showMessage("", false);

  let hasError = false;

  // username: not empty, at least 3 characters
  if (username === "") {
    usernameError.textContent = "Please enter a username.";
    hasError = true;
  } else if (username.length < 3) {
    usernameError.textContent = "The username must have at least 3 characters.";
    hasError = true;
  }

  // email: not empty and must have "@" and "."
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    hasError = true;
  } else if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Enter an email like name@mail.kz.";
    hasError = true;
  }

  // age: our topic check — the site is for players 16+
  if (ageInput.value === "") {
    ageError.textContent = "Please enter your age.";
    hasError = true;
  } else if (age < 16) {
    ageError.textContent = "You must be 16 or older to register.";
    hasError = true;
  }

  // password: at least 6 characters and at least one digit
  // /\d/ means "one digit" (like in the pattern attribute, week 11)
  if (password.length < 6) {
    passwordError.textContent = "The password must have at least 6 characters.";
    hasError = true;
  } else if (!/\d/.test(password)) {
    passwordError.textContent = "The password must have at least one digit.";
    hasError = true;
  }

  // repeat password: must be the same
  if (confirm === "") {
    confirmError.textContent = "Please repeat the password.";
    hasError = true;
  } else if (confirm !== password) {
    confirmError.textContent = "The passwords do not match.";
    hasError = true;
  }

  // there are mistakes → stop here
  if (hasError) {
    return;
  }

  // everything is correct → send the data to the server
  submitButton.disabled = true;   // no double clicks
  showMessage("Sending…", false);

  try {
    // the password is NOT sent
    const response = await fetch("/api/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, age, about })
    });

    // the server answered with an error → show its text from the field "error"
    if (!response.ok) {
      const data = await response.json();
      showMessage(data.error, true);
      return;
    }

    showMessage(`Welcome, ${username}! You are registered on LevelUp.`, false);
    form.reset();     // clear all fields
    updateCounter();  // the counter shows "0 / 300" again
  } catch (error) {
    // there is no answer: the server is off or there is no internet
    showMessage("The server is not available now. Please try again later.", true);
  } finally {
    submitButton.disabled = false;
  }
});
});