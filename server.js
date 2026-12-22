
require("dotenv").config();

const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

app.use(express.json());

const PORT = process.env.PORT || 3000;

// Home route
app.get("/", (req, res) => {
    res.send("User Management Database API is running!");
});

// Input validation
function validateUser(data) {
    const { name, email, age } = data || {};

    if (typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || age === undefined) {
        return "Name, email and age are required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        return "Invalid email address";
    }

    if (!Number.isInteger(age) || age < 1 || age > 120) {
        return "Age must be an integer between 1 and 120";
    }

    if (name.length > 191 || email.length > 191) {
        return "Name or email is too long";
    }

    return null;
}

// Database error handling
function handleError(error, res) {
    if (error.code === "P2002") {
        return res.status(409).json({
            message: "Email already exists"
        });
    }

    if (error.code === "P2025") {
        return res.status(404).json({
            message: "User not found"
        });
    }

    console.error(error.code || error.name);

    return res.status(500).json({
        message: "Internal server error"
    });
}

// CREATE USER
app.post("/users", async (req, res) => {
    const error = validateUser(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    try {
        const { name, email, age } = req.body;

        const user = await prisma.user.create({
            data: { name, email, age }
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });
    } catch (error) {
        handleError(error, res);
    }
});

// GET ALL USERS
app.get("/users", async (req, res) => {
    try {
        const users = await prisma.user.findMany();

        res.status(200).json(users);
    } catch (error) {
        handleError(error, res);
    }
});

// GET USER BY ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: req.params.id }
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);
    } catch (error) {
        handleError(error, res);
    }
});

// UPDATE USER
app.put("/users/:id", async (req, res) => {
    const error = validateUser(req.body);

    if (error) {
        return res.status(400).json({ message: error });
    }

    try {
        const { name, email, age } = req.body;

        const user = await prisma.user.update({
            where: { id: req.params.id },
            data: { name, email, age }
        });

        res.status(200).json({
            message: "User updated successfully",
            user
        });
    } catch (error) {
        handleError(error, res);
    }
});

// DELETE USER
app.delete("/users/:id", async (req, res) => {
    try {
        await prisma.user.delete({
            where: { id: req.params.id }
        });

        res.status(200).json({
            message: "User deleted successfully"
        });
    } catch (error) {
        handleError(error, res);
    }
});

// Unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// General error handling
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            message: "Invalid JSON body"
        });
    }

    res.status(500).json({
        message: "Internal server error"
    });
});

// Start server
async function startServer() {
    try {
        await prisma.$connect();

        console.log("MySQL database connected successfully!");

        app.listen(PORT, "127.0.0.1", () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error(
            "Database connection failed:",
            error.code || error.name
        );

        await prisma.$disconnect();
        process.exit(1);
    }
}

startServer();
