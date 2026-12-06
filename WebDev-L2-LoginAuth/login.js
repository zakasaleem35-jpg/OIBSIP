// =========================================================
// login.js — login page
// =========================================================

const loginForm = document.getElementById("loginForm");
const identifierInput = document.getElementById("identifier");
const passwordInput = document.getElementById("password");
const formError = document.getElementById("formError");
const notice = document.getElementById("notice");
const submitBtn = document.getElementById("submitBtn");

// Already logged in? Go straight to the dashboard
if (getSession()) {
  window.location.replace("dashboard.html");
}

// Show a message passed in the URL (?registered=1, ?loggedout=1, ?denied=1)
const params = new URLSearchParams(window.location.search);
const messages = {
  registered: "Account created! You can log in now.",
  loggedout: "You have been logged out.",
  denied: "Please log in to view the dashboard.",
};
for (const key in messages) {
  if (params.has(key)) {
    notice.textContent = messages[key];
    notice.hidden = false;
    notice.classList.toggle("notice-warn", key === "denied");
  }
}

loginForm.addEventListener("input", function (event) {
  showError(formError, "");
  markInvalid(event.target, false);
});

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const identifier = identifierInput.value.trim();
  const password = passwordInput.value;

  // 1. No empty fields
  markInvalid(identifierInput, identifier === "");
  markInvalid(passwordInput, password === "");
  if (identifier === "" || password === "") {
    showError(formError, "Please enter your username or email and your password.");
    return;
  }

  if (!cryptoAvailable()) {
    showError(formError, "Secure hashing is unavailable. Open the page with Live Server (localhost) or over https.");
    return;
  }

  // 2. Check the credentials by hashing the typed password with the user's salt
  submitBtn.disabled = true;
  const user = findUser(identifier);
  let valid = false;

  if (user) {
    const hash = await hashPassword(password, user.salt);
    valid = hash === user.passwordHash;
  }

  submitBtn.disabled = false;

  // 3. Same message for a wrong username or a wrong password,
  //    so the page never reveals which one was incorrect
  if (!valid) {
    showError(formError, "Invalid username/email or password.");
    passwordInput.value = "";
    passwordInput.focus();
    return;
  }

  // 4. Start the session and open the protected page
  startSession(user.username);
  window.location.href = "dashboard.html";
});