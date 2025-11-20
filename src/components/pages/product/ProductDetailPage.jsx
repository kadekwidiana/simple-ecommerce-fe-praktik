"use client";
import FrontpageLayout from "@/components/layouts/FrontpageLayout";
import Button from "@/components/ui/button/Button";
import { useParams } from "next/navigation";
import { FaBagShopping } from "react-icons/fa6";

export default function ProductDetailPageContent() {
  const { productId } = useParams();

  const product = {
    id: productId,
    name: `Product dengan id ${productId}`,
    description:
      "Ponsel pintar dengan kamera 108MP dan RAM 8GB. Performa tinggi untuk gaming dan multitasking.",
    image:
      "https://images.unsplash.com/photo-1592890288564-76628a30a657?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    price: "5999000.00",
    stock: 15,
    slug: "smartphone-android-terbaru-OfxcQ",
    category: {
      id: 1,
      name: "Elektronik",
      description: "Produk-produk seperti ponsel, laptop, dan TV.",
      created_at: "2025-11-03 08:06:01",
      updated_at: "2025-11-03 08:06:01",
    },
    created_at: "2025-11-03 08:06:01",
    updated_at: "2025-11-03 08:06:01",
  };

  return (
    <FrontpageLayout>
      <h3 className="font-bold text-gray-800 text-3xl text-start px-4 mb-4">
        Detail Produk
      </h3>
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
    </FrontpageLayout>
  );
}
