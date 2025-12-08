import { ProductModel } from '../models';
import { Product } from '../types';

export interface SearchFilters {
    query?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
}

export class SearchService {
    /**
     * Search products using MongoDB text search
     * @param filters - Search filters including query, category, and price range
     * @returns Array of matching products
     */
    async searchProducts(filters: SearchFilters): Promise<Product[]> {
        const { query, category, minPrice, maxPrice } = filters;

        // Build the search query
        let searchQuery: any = {};

        // Text search if query is provided
        if (query && query.trim()) {
            searchQuery.$text = { $search: query };
        }

        // Category filter
        if (category && category.trim()) {
            searchQuery.category = { $regex: category, $options: 'i' };
        }

        // Price range filter
        if (minPrice !== undefined || maxPrice !== undefined) {
            searchQuery.price = {};
            if (minPrice !== undefined) {
                searchQuery.price.$gte = minPrice;
            }
            if (maxPrice !== undefined) {
                searchQuery.price.$lte = maxPrice;
            }
        }

        try {
            // Execute search with text score for relevance sorting
            const products = await ProductModel
                .find(searchQuery, query ? { score: { $meta: 'textScore' } } : {})
                .sort(query ? { score: { $meta: 'textScore' } } : { createdAt: -1 })
                .limit(50) // Limit results for performance
                .lean()
                .exec();

            return products as Product[];
        } catch (error) {
            console.error('Search error:', error);
            throw new Error('Failed to search products');
        }
    }

    /**
     * Get search suggestions based on partial query
     * @param query - Partial search query
     * @returns Array of suggested product names
     */
    async getSearchSuggestions(query: string): Promise<string[]> {
        if (!query || query.trim().length < 2) {
            return [];
        }

        try {
            const products = await ProductModel
                .find({
                    $or: [
                        { name: { $regex: query, $options: 'i' } },
                        { category: { $regex: query, $options: 'i' } }
                    ]
                })
                .select('name')
                .limit(5)
                .lean()
                .exec();

            return products.map(p => p.name);
        } catch (error) {
            console.error('Suggestions error:', error);
            return [];
        }
    }
}

export const searchService = new SearchService();
