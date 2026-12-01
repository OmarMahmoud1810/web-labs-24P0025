# Mini-Twitter — CSE343 Lab 8

This project implements the Mini-Twitter API features specified in Lab 7 and the implementation task in Lab 8.

## Requirements

- Node.js (LTS version recommended)
- npm
- Postman (recommended for testing)

## Run the project

1. Open this folder in VS Code.
2. Open the terminal inside this folder.
3. Install the packages:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. The server will run at:

   `http://localhost:3000`

For development with automatic restart:

```bash
npm run dev
```

## API endpoints

| HTTP method | Endpoint | Purpose |
|---|---|---|
| GET | `/posts` | Read all posts |
| POST | `/posts` | Create/upload a post |
| PUT | `/posts/:id` | Edit a post |
| DELETE | `/posts/:id` | Delete a post |
| POST | `/posts/:id/comments` | Add a comment to a post |
| GET | `/posts/:id/comments` | Read comments of a post |

The `:id` part is a path parameter containing the post ID.

## Test with Postman

Use `http://localhost:3000` as the base URL. For POST and PUT requests, choose **Body → raw → JSON**.

### 1. Create a post

**POST** `/posts`

```json
{
  "title": "My first post",
  "content": "Hello Mini-Twitter!"
}
```

### 2. Read all posts

**GET** `/posts`

No request body is needed.

### 3. Edit a post

**PUT** `/posts/1`

```json
{
  "title": "Updated title",
  "content": "Updated content"
}
```

You can send either field or both.

### 4. Delete a post

**DELETE** `/posts/1`

No request body is needed.

### 5. Add a comment

First create a post. Then send:

**POST** `/posts/1/comments`

```json
{
  "text": "Nice post!"
}
```

### 6. Read post comments

**GET** `/posts/1/comments`

No request body is needed.

## Implementation notes

- The `posts` array stores post objects.
- Every post has an `id`, `title`, `content`, and a `comments` array.
- Each comment has an `id` and `text`.
- IDs are generated automatically.
- The code checks invalid input and missing post IDs and returns HTTP error status codes.
- Data is stored in memory only. It is lost when the server stops or restarts. This matches the Lab 8 instruction to use JavaScript arrays and objects instead of a database.
