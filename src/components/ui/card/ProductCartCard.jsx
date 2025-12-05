import { useCartStore } from "@/stores/cart.store";
import Link from "next/link";
import React from "react";
import { FaTrashAlt } from "react-icons/fa";
import { FaCircleMinus, FaCirclePlus } from "react-icons/fa6";
import { useShallow } from "zustand/react/shallow";

export default function ProductCartCard({ productCart }) {
  const { removeFromCart, updateCart } = useCartStore(
    useShallow((state) => ({
      removeFromCart: state.removeFromCart,
      updateCart: state.updateCart,
    }))
  );

  return (
    <div className="flex gap-4 bg-white px-4 py-6 rounded-md shadow-sm border border-gray-200">
      <div className="flex items-center w-fit">
        <input
          id="checked-checkbox"
          type="checkbox"
          defaultChecked={productCart.isSelect}
          onChange={() =>
            updateCart({ ...productCart, isSelect: !productCart.isSelect })
          }
          className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
        />
      </div>
      <div className="flex gap-6 sm:gap-4 max-sm:flex-col">
        <div className="w-24 h-24 max-sm:w-24 max-sm:h-24 shrink-0">
          <img
            src={productCart.image}
            alt="product image"
            className="w-full h-full object-contain border rounded-sm border-gray-200"
          />
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <Link href={`/products/${productCart.id}`}>
              <h3 className="text-sm sm:text-base font-semibold text-slate-900 hover:underline">
                {productCart.name}
              </h3>
            </Link>
            <span className="bg-blue-100 text-blue-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm dark:bg-gray-700 dark:text-blue-400 border border-blue-400">
              {productCart.category.name}
            </span>
          </div>
          <div className="mt-auto">
            <h3 className="text-sm font-semibold text-slate-900">
              {new Intl.NumberFormat("id-ID", {
                style: "currency",
                currency: "IDR",
                minimumFractionDigits: 0,
              }).format(parseFloat(productCart.price * productCart.quantity))}
            </h3>
          </div>
        </div>
      </div>

      <div className="ml-auto flex flex-col">
        <div className="flex items-start gap-4 justify-end">
          <button
            type="button"
            onClick={() =>
              confirm("Apakah anda yakin menghapus data ini?") &&
              removeFromCart(productCart.id)
            }
          >
            <FaTrashAlt className="text-red-500" />
          </button>
        </div>
        <div className="flex items-center gap-3 mt-auto">
          <button
            type="button"
            onClick={() =>
              updateCart({ ...productCart, quantity: productCart.quantity - 1 })
            }
            disabled={productCart.quantity === 1}
          >
            <FaCircleMinus
              className={`size-4 ${
                productCart.quantity === 1 ? "text-gray-400" : "text-gray-800"
              }`}
            />
          </button>
          <span className="font-semibold text-base leading-[18px]">
            {productCart.quantity}
          </span>
          <button
            type="button"
            onClick={() =>
              updateCart({ ...productCart, quantity: productCart.quantity + 1 })
            }
            disabled={productCart.quantity === productCart.stock}
          >
            <FaCirclePlus
              className={`size-4 ${
                productCart.quantity === productCart.stock
                  ? "text-gray-400"
                  : "text-gray-800"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
