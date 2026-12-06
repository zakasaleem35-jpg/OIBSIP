// =========================================================
// dashboard.js — protected page
// =========================================================

// ---------- 1. Guard: no session, no dashboard ----------
const session = getSession();
const user = session ? findUser(session.username) : null;

if (!session || !user) {
  endSession();
  // replace() so the Back button cannot return to the protected page
  window.location.replace("index.html?denied=1");
} else {
  showDashboard();
}

// ---------- 2. Fill in the page ----------
function showDashboard() {
  document.getElementById("userName").textContent = user.username;
  document.getElementById("infoUsername").textContent = user.username;
  document.getElementById("infoEmail").textContent = user.email;
  document.getElementById("infoCreated").textContent = formatDate(user.createdAt);
  document.getElementById("infoLogin").textContent = formatDate(session.loginAt);
  document.getElementById("infoSalt").textContent = user.salt;
  document.getElementById("infoHash").textContent = user.passwordHash;

  document.body.style.visibility = "visible";   // reveal the page only now
}

// ---------- 3. Logout ----------
document.getElementById("logoutBtn").addEventListener("click", function () {
  endSession();
  window.location.replace("index.html?loggedout=1");
});

// Log out in every open tab when the session is removed in another tab
window.addEventListener("storage", function (event) {
  if (event.key === SESSION_KEY && event.newValue === null) {
    window.location.replace("index.html?loggedout=1");
  }
});