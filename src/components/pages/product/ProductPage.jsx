"use client";
import FrontpageLayout from "@/components/layouts/FrontpageLayout";
import ProductCard from "@/components/ui/card/ProductCard";
import FetchError from "@/components/ui/error/FetchError";

export default function ProductPageContent() {
  const productList = [
    {
      id: 1,
      name: "Smartphone Android Terbaru",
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
    },
    {
      id: 2,
      name: "Laptop Ultra Tipis 13 Inci",
      description:
        "Laptop ringan dan portabel. Ideal untuk profesional yang sering bepergian.",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
      price: "12500000.00",
      stock: 0,
      slug: "laptop-ultra-tipis-13-inci-Dr7oL",
      category: {
        id: 1,
        name: "Elektronik",
        description: "Produk-produk seperti ponsel, laptop, dan TV.",
        created_at: "2025-11-03 08:06:01",
        updated_at: "2025-11-03 08:06:01",
      },
      created_at: "2025-11-03 08:06:01",
      updated_at: "2025-11-03 08:06:01",
    },
  ];

  return (
    <FrontpageLayout>
      <div className="flex flex-col gap-4 w-full px-4">
        <div className="flex justify-between items-center gap-2">
          <h3 className="font-bold text-gray-800 text-3xl text-start mb-4">
            Produk
          </h3>

          <form className="w-1/2 sm:w-1/3">
            <label
              htmlFor="default-search"
              className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
            >
              Search
            </label>
            <div className="relative">
              <input
                type="search"
                id="default-search"
                className="block w-full p-4 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                placeholder="Cari produk..."
              />
              <button
                type="submit"
                className="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
              >
                Cari
              </button>
            </div>
          </form>
        </div>

        {productList.length === 0 && (
          <FetchError text={"Produk tidak ditemukan"} />
        )}

        {productList.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {productList.map((product, index) => (
                <ProductCard key={index} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </FrontpageLayout>
  );
}
