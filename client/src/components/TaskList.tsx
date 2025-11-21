import React from 'react';
import type { Task, UpdateTaskInput } from '../types';

interface TaskListProps {
    tasks: Task[];
    onToggle: (id: string, updates: UpdateTaskInput) => void;
    onDelete: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onToggle, onDelete }) => {
    return (
        <div className="space-y-4">
            {tasks.map((task) => (
                <div
                    key={task.id}
                    className="flex items-center justify-between p-4 bg-white rounded-lg shadow"
                >
                    <div className="flex items-center space-x-4">
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={(e) => onToggle(task.id, { completed: e.target.checked })}
                            className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                        />
                        <div>
                            <h3
                                className={`text-lg font-medium ${task.completed ? 'text-gray-400 line-through' : 'text-gray-900'
                                    }`}
                            >
                                {task.title}
                            </h3>
                            <p className="text-gray-500">{task.description}</p>
                        </div>
                    </div>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="px-3 py-1 text-sm text-red-600 hover:text-red-800"
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
};
