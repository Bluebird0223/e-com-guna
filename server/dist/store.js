"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Store = void 0;
class Store {
    constructor() {
        this.data = [];
    }
    getAll() {
        return this.data;
    }
    getById(id) {
        return this.data.find((item) => item.id === id);
    }
    add(item) {
        this.data.push(item);
    }
    update(id, updates) {
        const index = this.data.findIndex((item) => item.id === id);
        if (index === -1)
            return undefined;
        this.data[index] = Object.assign(Object.assign({}, this.data[index]), updates);
        return this.data[index];
    }
    delete(id) {
        const index = this.data.findIndex((item) => item.id === id);
        if (index === -1)
            return false;
        this.data.splice(index, 1);
        return true;
    }
}
exports.Store = Store;
