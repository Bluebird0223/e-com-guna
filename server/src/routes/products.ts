import { Router, Request, Response } from 'express';
import { ProductModel } from '../models';
import { Product, UpdateProductInput } from '../types';
import { generateId } from '../utils';
import { upload } from '../middleware/upload';
import { searchService } from '../services/search';

const router = Router();

// Search products
router.get('/search', async (req: Request, res: Response) => {
    try {
        const { q, category, minPrice, maxPrice } = req.query;

        const filters = {
            query: q as string,
            category: category as string,
            minPrice: minPrice ? parseFloat(minPrice as string) : undefined,
            maxPrice: maxPrice ? parseFloat(maxPrice as string) : undefined,
        };

        const products = await searchService.searchProducts(filters);
        res.json(products);
    } catch (error) {
        console.error('Search error:', error);
        res.status(500).json({ error: 'Failed to search products' });
    }
});

// Get all products
router.get('/', async (req: Request, res: Response) => {
    try {
        const products = await ProductModel.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch products' });
    }
});

// Get product by ID
router.get('/:id', async (req: Request, res: Response) => {
    try {
        const product = await ProductModel.findOne({ id: req.params.id });
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch product' });
    }
});

// Create product (with image)
router.post('/', upload.single('image'), async (req: Request, res: Response) => {
    try {
        const { name, description, price, category, sizes, stock } = req.body;
        const file = req.file;

        if (!file) return res.status(400).json({ error: 'Image is required' });

        const newProduct = new ProductModel({
            id: generateId(),
            name,
            description,
            price: parseFloat(price),
            category,
            sizes: JSON.parse(sizes), // Expecting JSON string for array
            stock: parseInt(stock),
            imageUrl: `/uploads/${file.filename}`,
        });

        await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        console.error('Create product error:', error);
        res.status(500).json({ error: 'Failed to create product' });
    }
});

// Update product
router.put('/:id', async (req: Request, res: Response) => {
    try {
        const updates: UpdateProductInput = req.body;
        const updatedProduct = await ProductModel.findOneAndUpdate(
            { id: req.params.id },
            updates,
            { new: true }
        );

        if (!updatedProduct) return res.status(404).json({ error: 'Product not found' });
        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({ error: 'Failed to update product' });
    }
});

// Delete product
router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const result = await ProductModel.findOneAndDelete({ id: req.params.id });
        if (!result) return res.status(404).json({ error: 'Product not found' });
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

export default router;
