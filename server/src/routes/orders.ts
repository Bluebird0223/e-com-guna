import { Router, Request, Response } from 'express';
import { OrderModel, ProductModel } from '../models';
import { Order } from '../types';
import { createOrder } from '../services/payment';
import crypto from 'crypto';

const router = Router();

// Create Order (Initiate Payment)
router.post('/create', async (req: Request, res: Response) => {
    const { products, customerName, customerEmail } = req.body;

    try {
        // Calculate total amount
        let totalAmount = 0;
        for (const item of products) {
            const product = await ProductModel.findOne({ id: item.productId });
            if (product) {
                totalAmount += product.price * item.quantity;
            }
        }

        const razorpayOrder = await createOrder(totalAmount);

        const newOrder = new OrderModel({
            id: razorpayOrder.id as string, // Use Razorpay Order ID
            products,
            totalAmount,
            status: 'pending',
            customerName,
            customerEmail,
            createdAt: new Date(),
        });

        await newOrder.save();
        res.json({ order: newOrder, key: process.env.RAZORPAY_KEY_ID });
    } catch (error: any) {
        console.error('Order Creation Failed:', error);
        res.status(500).json({ error: error.message || 'Failed to create order' });
    }
});

// Verify Payment
router.post('/verify', async (req: Request, res: Response) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + '|' + razorpay_payment_id;
    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
        .update(body.toString())
        .digest('hex');

    if (expectedSignature === razorpay_signature) {
        await OrderModel.findOneAndUpdate(
            { id: razorpay_order_id },
            { status: 'paid', paymentId: razorpay_payment_id }
        );
        res.json({ status: 'success' });
    } else {
        await OrderModel.findOneAndUpdate(
            { id: razorpay_order_id },
            { status: 'failed' }
        );
        res.status(400).json({ status: 'failure' });
    }
});

export default router;
