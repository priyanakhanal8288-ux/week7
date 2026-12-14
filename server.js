require("dotenv").config();

const cors = require ("cors");
const express = require("express");
const openDatabase = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const {
    routeNotFound,
    handleErrors
} = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "10kb" }));

app.use(cors({
    origin: "http://localhost:5173"
}))

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Task Management API is running."
    });
});



app.use("/api/tasks", taskRoutes);


app.use(routeNotFound);
app.use(handleErrors);



async function launchServer() {
    try {
        await openDatabase();

        app.listen(PORT, () => {
            console.log(`Server started at http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error("Unable to start application:", error.message);
        process.exit(1);
    }
}

launchServer();