import { getProductList } from '@/services/products.service';
import { useEffect, useState } from 'react';

export default function useGetProductList({
    page = 1,
    perpage = 10,
    name = '',
    category_id = '',
}) {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [productList, setProductList] = useState([]);
    const [pagination, setPagination] = useState({});

    const fetchData = async () => {
        setIsLoading(true);
        setError(null);

        try {
            const res = await getProductList({ page, perpage, name, category_id });

            setProductList(res.data);
            setPagination(res.pagination);
        } catch (error) {
            console.error(error);
            setError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [page, perpage, name, category_id]);

    return {
        isLoading,
        error,
        productList,
        pagination,
        fetchData
    };
}
