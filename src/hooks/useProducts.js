import { useState, useEffect, useCallback } from 'react';

import {
    getProducts,
    searchProducts,
    getProductsCategories,
    getProductsByCategory
} from '../services/productService';

const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentQuery, setCurrentQuery] = useState('');
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');

    const fetchProducts = useCallback(async (query = '') => {
        try {
            setLoading(true);
            setError(null);
            setCurrentQuery(query);
            setSelectedCategory('');

            const data = query.trim()
                ? await searchProducts(query.trim())
                : await getProducts();

            if (data) {
                setProducts(data.products);
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    const refetch = useCallback(() => {
        fetchProducts(currentQuery);
    }, [fetchProducts, currentQuery]);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Categories
    const fetchCategories = useCallback(async () => {
        try {
            const data = await getProductsCategories();
            if (data) setCategories(data);

        } catch (error) {
            setError(error.message);
        }
    }, []);

    useEffect(() => { // will load the categories when the hook is first used
        fetchCategories();
    }, [fetchCategories]);

    const filterByCategory = useCallback(async (category = '') => {
        try {
            setLoading(true);
            setError(null);
            setSelectedCategory(category);
            setCurrentQuery('');

            const data = category
                ? await getProductsByCategory(category)
                : await getProducts();

            setProducts(data.products);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }, []);

    return {
        products,
        loading,
        error,
        fetchProducts,
        refetch,
        fetchCategories,
        categories,
        selectedCategory,
        setSelectedCategory,
        filterByCategory
    }
};

export default useProducts;
