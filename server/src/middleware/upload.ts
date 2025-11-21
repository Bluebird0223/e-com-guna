import multer from 'multer';
import path from 'path';
import { generateId } from '../utils';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const ext = path.extname(file.originalname);
        cb(null, `${generateId()}${ext}`);
    },
});

export const upload = multer({ storage });
