'use server';
import axios from 'axios';

export const getProductList = async ({ page, perpage, name, category_id }) => {
    try {
        const res = await axios({
            method: 'GET',
            url: `${process.env.NEXT_PUBLIC_API_URL}/api/products/list`,
            params: {
                page,
                perpage,
                name,
                category_id
            },
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return res.data;
    } catch (error) {
        throw new Error(
            error?.response?.data?.message ||
            'Terjadi kesalahan saat mengambil data produk.'
        );
    }
};

export const getProductById = async (productId) => {
    try {
        const res = await axios({
            method: 'GET',
            url: `${process.env.NEXT_PUBLIC_API_URL}/api/products/${productId}`,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return res.data;
    } catch (error) {
        throw new Error(
            error?.response?.data?.message ||
            'Terjadi kesalahan saat mengambil data produk.'
        );
    }
};

export const getProductAll = async () => {
    try {
        const res = await axios({
            method: 'GET',
            url: `${process.env.NEXT_PUBLIC_API_URL}/api/products/all`,
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return res.data;
    } catch (error) {
        throw new Error(
            error?.response?.data?.message ||
            'Terjadi kesalahan saat mengambil data produk.'
        );
    }
};