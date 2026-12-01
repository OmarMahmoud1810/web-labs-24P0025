const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory storage using JavaScript arrays and objects, as required by Lab 8.
const posts = [];
let nextPostId = 1;
let nextCommentId = 1;

// Home / API information
app.get("/", (req, res) => {
    res.json({
        message: "Mini-Twitter API is running",
        endpoints: [
            "GET /posts",
            "POST /posts",
            "PUT /posts/:id",
            "DELETE /posts/:id",
            "POST /posts/:id/comments",
            "GET /posts/:id/comments"
        ]
    });
});

// READ ALL POSTS
// GET /posts
app.get("/posts", (req, res) => {
    res.status(200).json(posts);
});

// CREATE A POST
// POST /posts
// Expected JSON body: { "title": "...", "content": "..." }
app.post("/posts", (req, res) => {
    const { title, content } = req.body;

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({ error: "Title is required." });
    }

    if (typeof content !== "string" || content.trim() === "") {
        return res.status(400).json({ error: "Content is required." });
    }

    const post = {
        id: nextPostId++,
        title: title.trim(),
        content: content.trim(),
        comments: []
    };

    posts.push(post);
    res.status(201).json(post);
});

// EDIT A POST
// PUT /posts/:id
// Expected JSON body can contain title, content, or both.
app.put("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Post ID must be a positive integer." });
    }

    const post = posts.find((item) => item.id === id);

    if (!post) {
        return res.status(404).json({ error: "Post not found." });
    }

    const { title, content } = req.body;

    if (title === undefined && content === undefined) {
        return res.status(400).json({ error: "Provide a title or content to update." });
    }

    if (title !== undefined) {
        if (typeof title !== "string" || title.trim() === "") {
            return res.status(400).json({ error: "Title must be a non-empty string." });
        }
        post.title = title.trim();
    }

    if (content !== undefined) {
        if (typeof content !== "string" || content.trim() === "") {
            return res.status(400).json({ error: "Content must be a non-empty string." });
        }
        post.content = content.trim();
    }

    res.status(200).json(post);
});

// DELETE A POST
// DELETE /posts/:id
app.delete("/posts/:id", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Post ID must be a positive integer." });
    }

    const postIndex = posts.findIndex((item) => item.id === id);

    if (postIndex === -1) {
        return res.status(404).json({ error: "Post not found." });
    }

    const deletedPost = posts.splice(postIndex, 1)[0];
    res.status(200).json({
        message: "Post deleted successfully.",
        post: deletedPost
    });
});

// ADD A COMMENT TO A POST
// POST /posts/:id/comments
// Expected JSON body: { "text": "..." }
app.post("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Post ID must be a positive integer." });
    }

    const post = posts.find((item) => item.id === id);

    if (!post) {
        return res.status(404).json({ error: "Post not found." });
    }

    const { text } = req.body;

    if (typeof text !== "string" || text.trim() === "") {
        return res.status(400).json({ error: "Comment text is required." });
    }

    const comment = {
        id: nextCommentId++,
        text: text.trim()
    };

    post.comments.push(comment);
    res.status(201).json(comment);
});

// READ COMMENTS OF A POST
// GET /posts/:id/comments
app.get("/posts/:id/comments", (req, res) => {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "Post ID must be a positive integer." });
    }

    const post = posts.find((item) => item.id === id);

    if (!post) {
        return res.status(404).json({ error: "Post not found." });
    }

    res.status(200).json(post.comments);
});

// Invalid JSON / unexpected errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ error: "Invalid JSON request body." });
    }

    console.error(err);
    res.status(500).json({ error: "Internal server error." });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
