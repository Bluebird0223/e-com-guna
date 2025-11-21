"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isString = exports.generateId = void 0;
const generateId = () => {
    return Math.random().toString(36).substr(2, 9);
};
exports.generateId = generateId;
const isString = (value) => {
    return typeof value === 'string';
};
exports.isString = isString;
