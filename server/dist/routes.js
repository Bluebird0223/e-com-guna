"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const store_1 = require("./store");
const utils_1 = require("./utils");
const router = (0, express_1.Router)();
const taskStore = new store_1.Store();
// Get all tasks
router.get('/tasks', (req, res) => {
    res.json(taskStore.getAll());
});
// Create task
router.post('/tasks', (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const input = req.body;
    // Basic validation
    if (!input.title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const newTask = {
        id: (0, utils_1.generateId)(),
        title: input.title,
        description: input.description || '',
        completed: false,
        createdAt: new Date(),
    };
    taskStore.add(newTask);
    // Notify via Socket.io (accessing global io instance if available, or pass it down)
    const io = req.app.get('io');
    if (io) {
        io.emit('taskCreated', newTask);
    }
    // Send email notification (demo)
    // await Mailer.getInstance().sendMail('user@example.com', 'New Task Created', `Task: ${newTask.title}`);
    res.status(201).json(newTask);
}));
// Update task
router.put('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const updates = req.body;
    const updatedTask = taskStore.update(id, updates);
    if (!updatedTask) {
        return res.status(404).json({ error: 'Task not found' });
    }
    const io = req.app.get('io');
    if (io) {
        io.emit('taskUpdated', updatedTask);
    }
    res.json(updatedTask);
});
// Delete task
router.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    const success = taskStore.delete(id);
    if (!success) {
        return res.status(404).json({ error: 'Task not found' });
    }
    const io = req.app.get('io');
    if (io) {
        io.emit('taskDeleted', id);
    }
    res.status(204).send();
});
exports.default = router;
