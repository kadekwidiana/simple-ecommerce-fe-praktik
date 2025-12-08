import { getProductAll } from '@/services/products.service';

const DEFAULT_URLS = [
    {
        url: process.env.NEXT_PUBLIC_APP_URL,
        lastModified: new Date(),
    },
    {
        url: `${process.env.NEXT_PUBLIC_APP_URL}/products`,
        lastModified: new Date(),
    },
];

export default async function sitemap() {
    try {
        const res = await getProductAll();
        const products = res.data;
        const productUrls = products.map(product => ({
            url: `${process.env.NEXT_PUBLIC_APP_URL}/products/${product.id}`,
            lastModified: product.updated_at,
        }));

        return [
            ...DEFAULT_URLS,
            ...productUrls
        ];
    } catch (error) {
        console.error(error);
        return DEFAULT_URLS;
    }
}