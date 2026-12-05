# To-Do App

**Oasis Infobyte Internship (OIBSIP) · Web Development & Designing · Level 2 · Task 3**

A task manager where you can add, complete, edit and delete tasks. Pending and completed tasks are shown in separate lists, and everything is saved in the browser with **localStorage**, so tasks survive a page refresh. Built with **HTML5, CSS3 and vanilla JavaScript**.

## Tech Stack
- **HTML5** — form with a labelled input, two list sections
- **CSS3** — CSS Grid, Flexbox, custom properties, `accent-color`, keyframe animation, media queries
- **JavaScript (Vanilla)** — array state, `render()` function, DOM creation, event delegation, `localStorage`

## Feature Checklist
| Requirement | How it's done |
|---|---|
| Input field and "Add Task" button | Adds on click or Enter; an empty task shows an error message |
| New tasks appear in Pending | Newest task is added to the top of the Pending list |
| Mark Complete | A checkbox moves the task to Completed (and back to Pending when unticked) |
| Edit | Inline edit field; Enter saves, Esc cancels, an empty edit keeps the old text |
| Delete | Removes the task from either list |
| Task counts | "X pending" and "Y completed" badges update instantly |
| Bonus: timestamps | Shows when each task was added or completed |
| Bonus: localStorage | Tasks are saved after every change and reloaded on start |

**Extras:** empty-state messages for both lists, safe rendering with `textContent` (user text is never run as HTML), and a mobile-friendly layout.

## How It Works
1. All tasks live in one array: `{ id, text, completed, createdAt, completedAt }`
2. Every action (add, toggle, edit, delete) updates the array
3. The array is saved to `localStorage` as JSON
4. `render()` redraws both lists from the array

## How to Run
1. Clone this repository or download the `WebDev-L2-TodoApp` folder.
2. Open `index.html` in any browser, or use the **Live Server** extension in VS Code.

## Folder Structure
```
WebDev-L2-TodoApp/
├── index.html
├── style.css
├── script.js
├── README.md
└── screenshots/
```

## Screenshots

**Pending and completed tasks**
![Tasks](screenshots/desktop_1_tasks.png)

**Editing a task**
![Editing](screenshots/desktop_2_editing.png)

**Empty state**
![Empty state](screenshots/desktop_3_empty.png)

**Mobile**
<img src="screenshots/mobile_1_tasks.png" width="280" alt="Mobile view">

## What I Learned
- Keeping app data in an array and redrawing the UI from it
- Saving and loading data with `localStorage` and JSON
- Creating elements with `createElement` and `textContent` instead of `innerHTML`
- Handling many buttons with one delegated event listener

## Author
**Zaka Saleem Hamdani**
Web Development & Designing Intern — Oasis Infobyte

#oasisinfobyte #webdevelopment #javascript #internship