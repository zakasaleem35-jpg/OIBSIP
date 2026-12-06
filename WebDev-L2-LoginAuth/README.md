# Login Authentication System

**Oasis Infobyte Internship (OIBSIP) · Web Development & Designing · Level 2 · Task 4**

A client-side authentication system with registration, login and a protected dashboard. Passwords are never stored as plain text: each one is combined with a random salt and hashed with **SHA-256** using the browser's Web Crypto API. Built with **HTML5, CSS3 and vanilla JavaScript** (front-end approach with `localStorage`).

## Tech Stack
- **HTML5** — three pages: login, registration and dashboard
- **CSS3** — shared stylesheet, custom properties, CSS Grid, media queries
- **JavaScript (Vanilla)** — Web Crypto (`crypto.subtle.digest`), `async`/`await`, `localStorage`, URL parameters

## Pages
| File | Purpose |
|---|---|
| `index.html` | Login page (the starting page) |
| `reg.html` | Registration page |
| `dashboard.html` | Protected page, only visible after login |
| `auth.js` | Shared helpers: users, session, hashing, validation |
| `login.js`, `reg.js`, `dashboard.js` | Logic for each page |

## Feature Checklist
| Requirement | How it's done |
|---|---|
| Registration page | Username, email, password and confirm-password fields with a Register button |
| Password validation | At least 8 characters and at least 1 number, with live ✓ indicators |
| Duplicate check | Shows an error if the username or email already exists (case-insensitive) |
| Login page | Log in with either username or email |
| Incorrect credentials | One generic message, "Invalid username/email or password", so it never reveals which field was wrong |
| Protected dashboard | Opening `dashboard.html` without a session redirects to the login page |
| Logout | Clears the session and redirects to login; the Back button cannot reopen the dashboard |
| No plain-text passwords | Random 16-byte salt + SHA-256 hash; only the salt and hash are stored |
| Form validation | Empty submissions are blocked on both pages |

**Extras:** show/hide password buttons, success and info messages after registering or logging out, the dashboard displays the stored salt and hash to demonstrate hashing, and logging out in one tab logs out every open tab.

## How It Works
1. **Register** — a random salt is generated, `SHA-256(salt + password)` is computed, and `{ username, email, salt, passwordHash }` is saved.
2. **Login** — the typed password is hashed again with the user's saved salt. If the new hash matches the stored hash, a session is saved.
3. **Dashboard** — the page checks for a session before showing anything; without one it redirects to login.
4. **Logout** — the session is removed and the user is sent back to login.

> **Note:** this is a front-end learning project. In a real application, passwords should be checked on a server with a slow hashing algorithm such as bcrypt or Argon2, because anything stored in `localStorage` can be read by someone with access to the browser.

## How to Run
1. Clone this repository or download the `WebDev-L2-LoginAuth` folder.
2. Open `index.html` with the **Live Server** extension in VS Code (or any local server).
   Web Crypto needs a secure context, so it works on `localhost` and `https` but not when the file is opened directly from disk.

## Folder Structure
```
WebDev-L2-LoginAuth/
├── index.html
├── reg.html
├── dashboard.html
├── style.css
├── auth.js
├── login.js
├── reg.js
├── dashboard.js
├── README.md
└── screenshots/
```

## Screenshots

**Registration with live password rules**
![Register](screenshots/desktop_1_register.png)

**Login error**
![Login error](screenshots/desktop_2_login_error.png)

**Protected dashboard**
![Dashboard](screenshots/desktop_3_dashboard.png)

**Mobile**
<img src="screenshots/mobile_1_login.png" width="280" alt="Mobile login">

## What I Learned
- Why passwords are hashed with a salt instead of being stored as text
- Using the Web Crypto API with `async` / `await`
- Protecting a page with a session check and redirecting with `location.replace()`
- Sharing code between pages with a common script file

## Author
**Zaka Saleem Hamdani**
Web Development & Designing Intern — Oasis Infobyte

#oasisinfobyte #webdevelopment #javascript #internship