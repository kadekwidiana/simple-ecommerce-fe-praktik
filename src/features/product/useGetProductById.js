import { getProductById } from '@/services/products.service';
import { useEffect, useState } from 'react';

export default function useGetProductById(productId) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [product, setProduct] = useState({});

    const fetchData = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const res = await getProductById(productId);

            setProduct(res.data);
        } catch (error) {
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return { isLoading, error, product };
}
