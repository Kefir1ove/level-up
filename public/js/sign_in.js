// ============================================================
// Окно регистрации
// Кнопки «Sign up» открывают окно.
// Закрыть можно крестиком ×, кликом мимо окна или клавишей Esc.
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
const registerModal = document.querySelector("#register-modal");
const openButtons = document.querySelectorAll(".open-register");
const closeButton = document.querySelector("#close-register");
const mainNavigation = document.querySelector("#main-navigation");

function openModal() {
  registerModal.classList.remove("hidden");
  mainNavigation.classList.add("hidden");   // закрываем бургер-меню на телефоне
}

function closeModal() {
  registerModal.classList.add("hidden");
}

// на каждую кнопку «Sign up» вешаем открытие окна
openButtons.forEach((button) => {
  button.addEventListener("click", openModal);
});

// крестик ×
closeButton.addEventListener("click", closeModal);

// клик по тёмному фону, а не по самому окну
registerModal.addEventListener("click", (e) => {
  if (e.target === registerModal) {
    closeModal();
  }
});

// клавиша Esc
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});


// ============================================================
// Счётчик символов
// Показывает, сколько символов написано в поле «About you»: 35 / 300.
// Если больше 270, счётчик становится красным.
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

// событие input срабатывает при каждом изменении текста
aboutInput.addEventListener("input", updateCounter);


// ============================================================
// Форма регистрации: проверка и отправка на сервер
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

// показывает сообщение под кнопкой: зелёное = успех, красное = ошибка
function showMessage(text, isError) {
  successMessage.textContent = text;
  successMessage.classList.toggle("error", isError);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // берём данные из полей; trim() убирает пробелы по краям
  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const age = Number(ageInput.value);   // превращаем текст в число
  const password = passwordInput.value;
  const confirm = confirmInput.value;
  const about = aboutInput.value.trim();

  // убираем старые сообщения
  usernameError.textContent = "";
  emailError.textContent = "";
  ageError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  showMessage("", false);

  let hasError = false;

  // имя: не пустое, минимум 3 символа
  if (username === "") {
    usernameError.textContent = "Please enter a username.";
    hasError = true;
  } else if (username.length < 3) {
    usernameError.textContent = "The username must have at least 3 characters.";
    hasError = true;
  }

  // почта: не пустая, есть @ и точка
  if (email === "") {
    emailError.textContent = "Please enter your email.";
    hasError = true;
  } else if (!email.includes("@") || !email.includes(".")) {
    emailError.textContent = "Enter an email like name@mail.kz.";
    hasError = true;
  }

  // возраст: сайт для игроков от 16 лет
  if (ageInput.value === "") {
    ageError.textContent = "Please enter your age.";
    hasError = true;
  } else if (age < 16) {
    ageError.textContent = "You must be 16 or older to register.";
    hasError = true;
  }

  // пароль: минимум 6 символов и хотя бы одна цифра
  // /\d/ означает «одна цифра»
  if (password.length < 6) {
    passwordError.textContent = "The password must have at least 6 characters.";
    hasError = true;
  } else if (!/\d/.test(password)) {
    passwordError.textContent = "The password must have at least one digit.";
    hasError = true;
  }

  // повтор пароля: должен совпадать с паролем
  if (confirm === "") {
    confirmError.textContent = "Please repeat the password.";
    hasError = true;
  } else if (confirm !== password) {
    confirmError.textContent = "The passwords do not match.";
    hasError = true;
  }

  // есть ошибки: дальше не идём, на сервер ничего не отправляем
  if (hasError) {
    return;
  }

  // ошибок нет: отправляем данные на сервер
  submitButton.disabled = true;   // чтобы не нажали два раза
  showMessage("Sending…", false);

  try {
    // POST = отправить данные; await = ждём ответ сервера
    // пароль НЕ отправляем
    const response = await fetch("/api/registrations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, email, age, about })
    });

    // сервер ответил ошибкой: показываем её текст из поля error
    if (!response.ok) {
      const data = await response.json();
      showMessage(data.error, true);
      return;
    }

    showMessage(`Welcome, ${username}! You are registered on LevelUp.`, false);
    form.reset();     // очищаем форму
    updateCounter();  // счётчик снова 0 / 300
  } catch (error) {
    // сервер не ответил: он выключен или нет интернета
    showMessage("The server is not available now. Please try again later.", true);
  } finally {
    submitButton.disabled = false;
  }
});
});