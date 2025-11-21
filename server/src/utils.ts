export const generateId = (): string => {
    return Math.random().toString(36).substr(2, 9);
};

export const isString = (value: unknown): value is string => {
    return typeof value === 'string';
};
