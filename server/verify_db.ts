import mongoose from 'mongoose';
import { UserModel } from './src/models';
import dotenv from 'dotenv';

dotenv.config();

const verify = async () => {
    try {
        console.log('Connecting to:', process.env.MONGO_URL);
        await mongoose.connect(process.env.MONGO_URL || '');
        console.log('Connected to MongoDB successfully.');

        const admin = await UserModel.findOne({ email: 'admin@stylestore.com' });
        if (admin) {
            console.log('Admin user found:', admin.email);
        } else {
            console.log('Admin user NOT found.');
        }

        process.exit(0);
    } catch (error) {
        console.error('Verification failed:', error);
        process.exit(1);
    }
};

verify();
