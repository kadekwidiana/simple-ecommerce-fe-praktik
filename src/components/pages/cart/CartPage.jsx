"use client";
import FrontpageLayout from "@/components/layouts/FrontpageLayout";
import Button from "@/components/ui/button/Button";
import ProductCartCard from "@/components/ui/card/ProductCartCard";
import SummaryOrderCard from "@/components/ui/card/SummaryOrderCard";
import FetchError from "@/components/ui/error/FetchError";
import { useCartStore } from "@/stores/cart.store";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import { useShallow } from "zustand/react/shallow";

export default function CartPageContent() {
  const { carts, clearCart } = useCartStore(
    useShallow((state) => ({
      carts: state.carts,
      clearCart: state.clearCart,
    }))
  );

  return (
    <FrontpageLayout>
      <h3 className="font-bold text-gray-800 text-3xl text-start px-4 mb-4">
        Keranjang
      </h3>
      {!carts.length ? (
        <div className="flex flex-col gap-4 items-center">
          <FetchError text="Produk tidak ditemukan, silahkan tambahkan produk ke keranjang" />
          <Link href={"/products"}>
            <Button>
              Belanja Sekarang
              <FaArrowRightLong />
            </Button>
          </Link>
        </div>
      ) : (
        <>
          <div
            key={carts.length}
            className="grid lg:grid-cols-3 lg:gap-x-8 gap-x-6 gap-y-8 mt-6 px-4"
          >
            <div className="lg:col-span-2 space-y-6">
              {carts.map((cart, index) => (
                <ProductCartCard key={index} productCart={cart} />
              ))}
            </div>

            <SummaryOrderCard />
          </div>
          <div className="p-4">
            <button
              type="button"
              onClick={() =>
                confirm("Apakah anda yakin ingin bersihkan keranjang?") &&
                clearCart()
              }
              className="focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
            >
              Bersihkan Keranjang
            </button>
          </div>
        </>
      )}
    </FrontpageLayout>
  );
}
