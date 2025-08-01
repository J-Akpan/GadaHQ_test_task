// models/task.js
const { v4: uuidv4 } = require('uuid');

class Task {
    constructor(title, description = '', status = 'pending') {
        this.id = uuidv4();
        this.title = title;
        this.description = description;
        this.status = status;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}

const tasks = new Map();

module.exports = { Task, tasks };
