import { useCartStore } from "@/stores/cart.store";
import React from "react";
import { useShallow } from "zustand/react/shallow";

export default function SummaryOrderCard() {
  const { carts, buy } = useCartStore(
    useShallow((state) => ({
      carts: state.carts,
      buy: state.buy,
    }))
  );

  const SHIPMENT_COST = 0;

  const subTotal = carts
    .filter((item) => item.isSelect)
    .reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0);

  const total = subTotal + SHIPMENT_COST;

  const cartsIsSelect = carts.filter((item) => item.isSelect);

  return (
    <div className="bg-white rounded-md px-4 py-6 h-max shadow-sm border border-gray-200">
      <ul className="text-slate-500 font-medium space-y-4">
        <li className="flex flex-wrap gap-4 text-sm">
          Subtotal{" "}
          <span className="ml-auto font-semibold text-slate-900">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(parseFloat(subTotal))}
          </span>
        </li>
        <li className="flex flex-wrap gap-4 text-sm">
          Pengiriman{" "}
          <span className="ml-auto font-semibold text-slate-900">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(parseFloat(SHIPMENT_COST))}
          </span>
        </li>
        <hr className="border-slate-300" />
        <li className="flex flex-wrap gap-4 text-sm font-semibold text-slate-900">
          Total{" "}
          <span className="ml-auto">
            {new Intl.NumberFormat("id-ID", {
              style: "currency",
              currency: "IDR",
              minimumFractionDigits: 0,
            }).format(parseFloat(total))}
          </span>
        </li>
      </ul>
      <div className="mt-8 space-y-4">
        <button
          type="button"
          className={`text-sm px-4 py-2.5 w-full font-medium tracking-wide bg-blue-800 hover:bg-blue-900 text-white rounded-md cursor-pointer ${
            !cartsIsSelect.length && "opacity-50 cursor-not-allowed"
          }`}
          onClick={() =>
            confirm("Anda yakin ingin membeli produk ini?") && buy()
          }
          disabled={!cartsIsSelect.length}
        >
          Beli Sekarang
        </button>
      </div>
    </div>
  );
}
