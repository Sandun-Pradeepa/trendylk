import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { PHONE_MODELS, PRODUCTS as FALLBACK_PRODUCTS } from '../data/products';

export function useProducts() {
    const [products, setProducts] = useState(FALLBACK_PRODUCTS);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        if (!supabase) {
            setLoading(false);
            return;
        }

        setLoading(true);
        try {
            const { data, error } = await supabase
                .from('products')
                .select('*')
                .order('created_at', { ascending: false });

            if (!error && data && data.length > 0) {
                const normalized = data.map((row) => ({
                    id: row.id,
                    name: row.name,
                    category: row.category,
                    badge: row.badge || 'New Drop',
                    image: row.image,
                    finish: row.finish || 'Premium Protective Finish',
                    description: row.description || '',
                    supportedModels: row.supported_models || PHONE_MODELS,
                }));
                setProducts(normalized);
            }
        } catch (err) {
            console.error('Failed to fetch products from Supabase:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return { products, loading, refetch: fetchProducts };
}