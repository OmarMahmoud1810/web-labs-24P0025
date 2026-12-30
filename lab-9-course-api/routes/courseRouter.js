const express = require("express");
const mongoose = require("mongoose");
const Course = require("../models/Course");

const router = express.Router();

// Only these fields may be set from a request body.
const FIELDS = ["title", "description", "instructor", "price", "category", "enrolledStudents"];

function pickFields(body) {
    const data = {};
    for (const field of FIELDS) {
        if (body && body[field] !== undefined) data[field] = body[field];
    }
    return data;
}

// Turns Mongoose errors into proper HTTP responses.
function handleError(err, res) {
    if (err instanceof mongoose.Error.ValidationError) {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({ error: "Validation failed.", details: messages });
    }
    if (err instanceof mongoose.Error.CastError) {
        return res.status(400).json({ error: `Invalid value for '${err.path}'.` });
    }
    console.error(err);
    return res.status(500).json({ error: "Internal server error." });
}

// Rejects malformed IDs before they reach the database.
router.param("id", (req, res, next, id) => {
    if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ error: "Course ID is not a valid ObjectId." });
    }
    next();
});

// READ ALL   GET /courses
// Optional filters: ?category=Design&instructor=Sara
router.get("/", async (req, res) => {
    try {
        const filter = {};
        if (typeof req.query.category === "string") filter.category = req.query.category;
        if (typeof req.query.instructor === "string") filter.instructor = req.query.instructor;

        const courses = await Course.find(filter);
        res.status(200).json(courses);
    } catch (err) {
        handleError(err, res);
    }
});

// READ ONE   GET /courses/:id
router.get("/:id", async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);
        if (!course) return res.status(404).json({ error: "Course not found." });
        res.status(200).json(course);
    } catch (err) {
        handleError(err, res);
    }
});

// CREATE     POST /courses
router.post("/", async (req, res) => {
    try {
        const course = await Course.create(pickFields(req.body));
        res.status(201).json(course);
    } catch (err) {
        handleError(err, res);
    }
});

// UPDATE     PUT /courses/:id   (send any subset of the fields)
router.put("/:id", async (req, res) => {
    try {
        const updates = pickFields(req.body);
        if (Object.keys(updates).length === 0) {
            return res.status(400).json({ error: "Provide at least one field to update." });
        }

        const course = await Course.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true } // return updated doc + validate it
        );
        if (!course) return res.status(404).json({ error: "Course not found." });
        res.status(200).json(course);
    } catch (err) {
        handleError(err, res);
    }
});

// DELETE     DELETE /courses/:id
router.delete("/:id", async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) return res.status(404).json({ error: "Course not found." });
        res.status(200).json({ message: "Course deleted successfully.", course });
    } catch (err) {
        handleError(err, res);
    }
});

module.exports = router;
