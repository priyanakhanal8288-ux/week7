const mongoose = require("mongoose");
const Task = require("../models/Task");

const validId = id => mongoose.isValidObjectId(id);

exports.addTask = async (req, res, next) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a task title."
            });
        }

        if (title.trim().length > 100) {
            return res.status(400).json({
                success: false,
                message: "Title must not exceed 100 characters."
            });
        }

        const newTask = await Task.create({
            title,
            description,
            isCompleted,
            dueDate
        });

        res.status(201).json({
            success: true,
            message: "New task added successfully.",
            data: newTask
        });

    } catch (error) {
        next(error);
    }
};


exports.listTasks = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.completed !== undefined) {
            if (!["true", "false"].includes(req.query.completed)) {
                return res.status(400).json({
                    success: false,
                    message: "Completed filter must be true or false."
                });
            }

            filter.isCompleted = req.query.completed === "true";
        }

        const tasks = await Task.find(filter)
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: tasks.length,
            data: tasks
        });

    } catch (error) {
        next(error);
    }
};


exports.findTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Requested task was not found."
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (error) {
        next(error);
    }
};


exports.editTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const permittedFields = [
            "title",
            "description",
            "isCompleted",
            "dueDate"
        ];

        const submittedFields = Object.keys(req.body);

        const invalidFields = submittedFields.filter(
            field => !permittedFields.includes(field)
        );

        if (submittedFields.length === 0 || invalidFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: "Provide valid task information to update."
            });
        }

        if (req.body.title !== undefined &&
            (typeof req.body.title !== "string" ||
             !req.body.title.trim() ||
             req.body.title.trim().length > 100)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid title of maximum 100 characters."
            });
        }

        if (req.body.description !== undefined &&
            typeof req.body.description !== "string") {
            return res.status(400).json({
                success: false,
                message: "Description must be text."
            });
        }

        if (req.body.isCompleted !== undefined &&
            typeof req.body.isCompleted !== "boolean") {
            return res.status(400).json({
                success: false,
                message: "Completion status must be true or false."
            });
        }

        if (req.body.dueDate !== undefined &&
            req.body.dueDate !== null &&
            (typeof req.body.dueDate !== "string" ||
             Number.isNaN(Date.parse(req.body.dueDate)))) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid due date."
            });
        }

        const updatedTask = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: req.body },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task does not exist."
            });
        }

        res.status(200).json({
            success: true,
            message: "Task information updated.",
            data: updatedTask
        });

    } catch (error) {
        next(error);
    }
};


exports.removeTask = async (req, res, next) => {
    try {
        if (!validId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const deletedTask = await Task.findByIdAndDelete(req.params.id);

        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task was not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Task removed successfully."
        });

    } catch (error) {
        next(error);
    }
};