"use client";
import FrontpageLayout from "@/components/layouts/FrontpageLayout";
import Button from "@/components/ui/button/Button";
import FetchError from "@/components/ui/error/FetchError";
import SpinnerLoading from "@/components/ui/loading/SpinnerLoading";
import useGetProductById from "@/features/product/useGetProductById";
import { useParams } from "next/navigation";
import { FaBagShopping } from "react-icons/fa6";

export default function ProductDetailPageContent() {
  const { productId } = useParams();

  const { isLoading, error, product } = useGetProductById(productId);

  return (
    <FrontpageLayout>
      <h3 className="font-bold text-gray-800 text-3xl text-start px-4 mb-4">
        Detail Produk
      </h3>
      {isLoading && <SpinnerLoading />}
      {error && <FetchError text={error} />}
      {!isLoading && !error && product && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 px-4">
          <img src={product.image} alt="product image" className="rounded-sm" />
          <ul className="flex flex-col gap-4">
            <li className="text-3xl font-semibold">{product.name}</li>{" "}
            <li>Kategori: {product?.category?.name}</li>{" "}
            <li>
              {" "}
              Harga:{" "}
              {product.price
                ? new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    minimumFractionDigits: 0,
                  }).format(parseFloat(product.price))
                : "Rp 0"}{" "}
            </li>
            <li>Stok: {product.stock}</li>{" "}
            <li>Deskripsi: {product.description}</li>{" "}
            <li>
              <Button
                className={`text-xs ${product.stock === 0 && "opacity-50"}`}
                disabled={product.stock === 0}
              >
                <FaBagShopping className="size-4" />
                Tambah ke Keranjang
              </Button>
            </li>
          </ul>
        </div>
      )}
    </FrontpageLayout>
  );
}
