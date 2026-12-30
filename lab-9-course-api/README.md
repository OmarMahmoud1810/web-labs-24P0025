# Course Management API — CSE343 Lab 9

Udemy-style course API built with **Express**, **Mongoose** and **MongoDB**, with the routes separated using an **Express Router**.

```
lab-9-course-api/
├── server.js                  # Express app + MongoDB connection
├── routes/courseRouter.js     # CRUD routes (mounted at /courses)
└── models/Course.js           # Mongoose schema + model
```

## Run

```bash
npm install
npm start
```

Server: http://localhost:3000

### MongoDB connection

The server reads the connection string from `MONGODB_URI`. Copy `.env.example` to `.env` and paste the string your TA gave you (`.env` is git-ignored, so the password is never pushed).

Alternatively, set it in the terminal before starting:

```bash
# macOS / Linux
MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/" npm start

# Windows PowerShell
$env:MONGODB_URI="mongodb+srv://<user>:<password>@<cluster>.mongodb.net/"; npm start
```

If the connection times out, the Atlas IP allowlist probably blocks your network; ask the TA to allow your IP.

## Course schema

| Field | Type | Notes |
|---|---|---|
| `title` | String | required |
| `description` | String | required |
| `instructor` | String | required |
| `price` | Number | required, >= 0 |
| `category` | String | required (e.g. Web Development, Design, Marketing) |
| `enrolledStudents` | Number | default `0`, >= 0 |

MongoDB also adds `_id`, and Mongoose adds `createdAt` / `updatedAt`.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/courses` | Read all courses (optional `?category=` and `?instructor=` filters) |
| GET | `/courses/:id` | Read one course |
| POST | `/courses` | Create a course |
| PUT | `/courses/:id` | Update a course (send any subset of fields) |
| DELETE | `/courses/:id` | Delete a course |

Errors return JSON: `400` for validation errors / invalid ID / invalid JSON, `404` when the course doesn't exist.

## Test with Postman

Import `Course-API-Lab9.postman_collection.json`. Run the three **Create** requests first (sample data); the ID of the last created course is saved automatically for the Read One / Update / Delete requests. The **ERROR** requests check the validation and 404 handling.

Example body for `POST /courses`:

```json
{
  "title": "Complete Web Development Bootcamp",
  "description": "HTML, CSS, JavaScript, Node and MongoDB from scratch.",
  "instructor": "Mazen",
  "price": 49.99,
  "category": "Web Development"
}
```
