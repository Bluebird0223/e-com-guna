import express from 'express';
import http from 'http';
import cors from 'cors';
import mongoose from 'mongoose';
import { initSocket } from './socket';
import router from './routes';
import { UserModel } from './models';
import bcrypt from 'bcryptjs';
import { generateId } from './utils';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const server = http.createServer(app);

// Middleware
app.use(cors());
app.use(express.json());

// Socket.io
const io = initSocket(server);
app.set('io', io);

// Static files
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api', router);

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL || 'mongodb://localhost:27017/stylestore')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err));

// Seed Admin User
const seedAdmin = async () => {
    try {
        const adminEmail = 'admin@stylestore.com';
        const existingAdmin = await UserModel.findOne({ email: adminEmail });

        if (!existingAdmin) {
            console.log('Seeding admin user...');
            const passwordHash = await bcrypt.hash('admin123', 10);
            await UserModel.create({
                id: generateId(),
                name: 'Admin User',
                email: adminEmail,
                passwordHash,
                role: 'admin',
                createdAt: new Date()
            });
            console.log('Admin user created: admin@stylestore.com / admin123');
        }
    } catch (error) {
        console.error('Error seeding admin:', error);
    }
};

// Wait for DB connection before seeding
mongoose.connection.once('open', seedAdmin);

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
