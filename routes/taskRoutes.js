const express = require("express");
const taskActions = require("../controllers/taskController");

const router = express.Router();

router.post("/", taskActions.addTask);

router.get("/", taskActions.listTasks);

router.get("/:id", taskActions.findTask);

router.put("/:id", taskActions.editTask);

router.patch("/:id", taskActions.editTask);

router.delete("/:id", taskActions.removeTask);

module.exports = router;