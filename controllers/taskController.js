// controllers/taskController.js
const { Task, tasks } = require('../models/task');

exports.getAllTasks = (req, res) => {
    const { status, page = 1, limit = 10 } = req.query;
    let taskList = Array.from(tasks.values());

    if (status) {
        taskList = taskList.filter(task => task.status === status);
    }

    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const resultTasks = taskList.slice(startIndex, endIndex);

    res.status(200).json({
        totalTasks: taskList.length,
        page,
        limit,
        tasks: resultTasks,
    });
};

exports.getTaskById = (req, res) => {
    const task = tasks.get(req.params.id);
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(task);
};

exports.createTask = (req, res) => {
    const { title, description, status } = req.body;
    const newTask = new Task(title, description, status);
    tasks.set(newTask.id, newTask);
    res.status(201).json(newTask);
};

exports.updateTask = (req, res) => {
    const task = tasks.get(req.params.id);
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }

    const { title, description, status } = req.body;
    task.title = title || task.title;
    task.description = description || task.description;
    task.status = status || task.status;
    task.updatedAt = new Date();

    res.status(200).json(task);
};

exports.deleteTask = (req, res) => {
    const task = tasks.get(req.params.id);
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }
    tasks.delete(req.params.id);
    res.status(204).send();
};
