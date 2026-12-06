// =========================================================
// reg.js — registration page
// =========================================================

const registerForm = document.getElementById("registerForm");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");
const ruleItems = document.querySelectorAll("#rules li");

// Already logged in? Go straight to the dashboard
if (getSession()) {
  window.location.replace("dashboard.html");
}

// Tick the password rules live as the user types
passwordInput.addEventListener("input", function () {
  const rules = passwordRules(passwordInput.value);
  ruleItems.forEach(function (item) {
    item.classList.toggle("ok", rules[item.dataset.rule]);
  });
});

// Clear the error as soon as the user edits any field
registerForm.addEventListener("input", function (event) {
  showError(formError, "");
  markInvalid(event.target, false);
});

registerForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;
  const confirm = confirmInput.value;

  // 1. No empty fields
  const fields = [usernameInput, emailInput, passwordInput, confirmInput];
  const empty = fields.filter(function (f) { return f.value.trim() === ""; });
  fields.forEach(function (f) { markInvalid(f, empty.includes(f)); });
  if (empty.length > 0) {
    showError(formError, "Please fill in all fields.");
    return;
  }

  // 2. Field formats
  if (!isValidUsername(username)) {
    markInvalid(usernameInput, true);
    showError(formError, "Username must be 3–20 characters: letters, numbers or _ only.");
    return;
  }
  if (!isValidEmail(email)) {
    markInvalid(emailInput, true);
    showError(formError, "Please enter a valid email address.");
    return;
  }

  // 3. Password rules: at least 8 characters and 1 number
  const rules = passwordRules(password);
  if (!rules.length || !rules.number) {
    markInvalid(passwordInput, true);
    showError(formError, "Password must be at least 8 characters and include at least 1 number.");
    return;
  }
  if (password !== confirm) {
    markInvalid(confirmInput, true);
    showError(formError, "Passwords do not match.");
    return;
  }

  // 4. Duplicate check (case-insensitive)
  if (findUser(username) || findUser(email)) {
    showError(formError, "An account with this username or email already exists.");
    return;
  }

  if (!cryptoAvailable()) {
    showError(formError, "Secure hashing is unavailable. Open the page with Live Server (localhost) or over https.");
    return;
  }

  // 5. Hash the password and save the new user
  submitBtn.disabled = true;
  const salt = generateSalt();
  const passwordHash = await hashPassword(password, salt);

  const users = getUsers();
  users.push({
    username: username,
    email: email,
    salt: salt,
    passwordHash: passwordHash,   // the plain password is never stored
    createdAt: Date.now(),
  });
  saveUsers(users);

  // 6. Send the user to the login page with a success message
  window.location.href = "index.html?registered=1";
});