import Link from "next/link";
import React from "react";
import Button from "../button/Button";
import { FaBagShopping } from "react-icons/fa6";
import { useCartStore } from "@/stores/cart.store";
import { useShallow } from "zustand/react/shallow";

export default function ProductCard({ product }) {
  const { addToCart } = useCartStore(
    useShallow((state) => ({
      addToCart: state.addToCart,
    }))
  );

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 hover:shadow-xl shadow-gray-300 transition-all duration-300 ">
      <Link href={`/products/${product.id}`}>
        <img
          className="p-4 rounded-t-lg h-72 w-full object-contain"
          src={product.image}
          alt="product image"
        />
      </Link>
      <div className="px-5 pb-5 flex flex-col gap-2">
        <Link href={`/products/${product.id}`}>
          <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white">
            {product.name}
          </h5>
        </Link>
        <div className="flex justify-between gap-2 items-center">
          <span className="bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-blue-400 border border-blue-400">
            {product.category.name}
          </span>
          <span className="text-gray-700 text-base">
            {product.stock} Tersedia
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(parseFloat(product.price))}
          </span>
          <Button
            className={`text-xs ${product.stock === 0 && "opacity-50"}`}
            onClick={() => addToCart(product)}
            disabled={product.stock === 0}
          >
            <FaBagShopping className="size-4" />
            Tambah ke Keranjang
          </Button>
        </div>
      </div>
    </div>
  );
}
