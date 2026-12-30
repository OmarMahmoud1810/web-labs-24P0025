require("dotenv").config(); // loads MONGODB_URI from .env
const express = require("express");
const mongoose = require("mongoose");
const courseRouter = require("./routes/courseRouter");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Course Management API is running",
        endpoints: [
            "GET /courses",
            "GET /courses/:id",
            "POST /courses",
            "PUT /courses/:id",
            "DELETE /courses/:id"
        ]
    });
});

// Mount the router: every route inside it is prefixed with /courses
app.use("/courses", courseRouter);

// 404 for unknown routes
app.use((req, res) => {
    res.status(404).json({ error: "Route not found." });
});

// Invalid JSON / unexpected errors
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ error: "Invalid JSON request body." });
    }
    console.error(err);
    res.status(500).json({ error: "Internal server error." });
});

function getMongoUri() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not set. Create a .env file (see .env.example) with the connection string.");
    }
    return uri;
}

const databaseConnect = async () => {
    try {
        const uri = getMongoUri();
        await mongoose.connect(uri);
        console.log("Successful Connection to MongoDB");

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
            console.log("Press Ctrl+C to stop the server");
        });
    } catch (error) {
        console.error("Failed to start:", error);
        process.exit(1);
    }
};

databaseConnect();
