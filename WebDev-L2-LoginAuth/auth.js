// =========================================================
// auth.js — shared helpers used by every page
// Oasis Infobyte · Level 2 · Task 4 (front-end only approach)
//
// Note: this is a learning project. Real apps must check
// passwords on a server; anything in localStorage can be
// read by someone with access to the browser.
// =========================================================

const USERS_KEY = "oibsip-auth-users";
const SESSION_KEY = "oibsip-auth-session";

// ---------- 1. Storage helpers ----------
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
  } catch (err) {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUser(identifier) {
  const value = identifier.trim().toLowerCase();
  return getUsers().find(function (u) {
    return u.username.toLowerCase() === value || u.email.toLowerCase() === value;
  });
}

// ---------- 2. Session helpers ----------
function startSession(username) {
  const session = { username: username, loginAt: Date.now() };
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch (err) {
    return null;
  }
}

function endSession() {
  localStorage.removeItem(SESSION_KEY);
}

// ---------- 3. Hashing (SHA-256 with a random salt) ----------
// Web Crypto needs a secure context: localhost (Live Server) or https (GitHub Pages)
function cryptoAvailable() {
  return Boolean(window.crypto && window.crypto.subtle);
}

function bytesToHex(bytes) {
  return Array.from(bytes)
    .map(function (b) { return b.toString(16).padStart(2, "0"); })
    .join("");
}

function generateSalt() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return bytesToHex(bytes);
}

async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(salt + password);
  const digest = await window.crypto.subtle.digest("SHA-256", data);
  return bytesToHex(new Uint8Array(digest));
}

// ---------- 4. Validation ----------
function passwordRules(password) {
  return {
    length: password.length >= 8,
    number: /\d/.test(password),
  };
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidUsername(username) {
  return /^[A-Za-z0-9_]{3,20}$/.test(username);
}

// ---------- 5. Shared UI helpers ----------
function showError(element, message) {
  element.textContent = message;
}

function markInvalid(input, invalid) {
  input.classList.toggle("invalid", invalid);
}

// "Show / Hide" buttons for password fields
document.querySelectorAll(".toggle-password").forEach(function (button) {
  button.addEventListener("click", function () {
    const field = document.getElementById(button.dataset.target);
    const show = field.type === "password";
    field.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-label", show ? "Hide password" : "Show password");
  });
});

function formatDate(timestamp) {
  return new Date(timestamp).toLocaleString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}