import { useState, useEffect } from 'react';
import type { Task, CreateTaskInput, UpdateTaskInput } from '../types';
import { useSocket } from './useSocket';

const API_URL = 'http://localhost:3000/api/tasks';

export const useTasks = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const socket = useSocket();

    useEffect(() => {
        fetchTasks();
    }, []);

    useEffect(() => {
        if (!socket) return;

        socket.on('taskCreated', (newTask: Task) => {
            setTasks((prev) => [...prev, newTask]);
        });

        socket.on('taskUpdated', (updatedTask: Task) => {
            setTasks((prev) =>
                prev.map((task) => (task.id === updatedTask.id ? updatedTask : task))
            );
        });

        socket.on('taskDeleted', (taskId: string) => {
            setTasks((prev) => prev.filter((task) => task.id !== taskId));
        });

        return () => {
            socket.off('taskCreated');
            socket.off('taskUpdated');
            socket.off('taskDeleted');
        };
    }, [socket]);

    const fetchTasks = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setTasks(data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    };

    const createTask = async (input: CreateTaskInput) => {
        try {
            await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(input),
            });
        } catch (error) {
            console.error('Error creating task:', error);
        }
    };

    const updateTask = async (id: string, input: UpdateTaskInput) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(input),
            });
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const deleteTask = async (id: string) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    };

    return { tasks, createTask, updateTask, deleteTask };
};
