import ProductDetailPageContent from "@/components/pages/product/ProductDetailPage";
import React from "react";

export async function generateMetadata({ params }) {
  try {
    const { productId } = await params;

    const res = await getProductById(productId);
    const product = res.data;

    return {
      title: `${product.name} | Simple Ecommerce`,
      description: product.description,
      openGraph: {
        title: product.name,
        description: product.description,
        images: product.image ? [product.image] : [],
      },
    };
  } catch (error) {
    return {
      title: "Detail Produk",
      description: "Informasi produk tidak tersedia.",
    };
  }
}

export default function ProductDetailPage() {
  return <ProductDetailPageContent />;
}
