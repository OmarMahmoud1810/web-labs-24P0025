# Web Labs — 24P0025

A collection of lab assignments, with each lab in its own folder.

| Folder | Description | Stack | How to run |
|---|---|---|---|
| [`lab-3-todo-app`](./lab-3-todo-app) | Todo app (add, edit, filter, clear; saved in localStorage) | HTML, CSS, JavaScript | Open `index.html` in a browser |
| [`lab-4-ios-calculator`](./lab-4-ios-calculator) | iOS-style calculator | HTML, CSS, JavaScript | Open `index.html` in a browser |
| [`lab-8-mini-twitter-api`](./lab-8-mini-twitter-api) | Mini-Twitter REST API (CSE343 Lab 8) with a Postman collection | Node.js, Express | `npm install && npm start`, then visit http://localhost:3000 |
| [`movie-list-react`](./movie-list-react) | Movie list app | React 19, Vite | `npm install && npm run dev` |

## Repository structure

```
.
├── lab-3-todo-app/
├── lab-4-ios-calculator/
├── lab-8-mini-twitter-api/
└── movie-list-react/
```

## Notes

- `node_modules` is not included in the repository. Run `npm install` inside the project you want to run (Lab 8 and movie-list).
- Each lab is self-contained and has no shared dependencies with the others.
- Lab 8 stores data in memory only, so it resets whenever the server restarts.
