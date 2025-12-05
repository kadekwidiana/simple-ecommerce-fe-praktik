import toast from "react-hot-toast";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
    persist(
        (set, get) => ({
            carts: [],

            addToCart: (product) =>
                set((state) => {
                    // jika stok produk kosong
                    if (!product.stock) {
                        toast.error("Maaf, produk ini sedang habis");
                        return state;
                    }

                    // jika produk sudah ada, tambahkan quantity (maksimal stok)
                    const existing = state.carts.find((item) => item.id === product.id);

                    if (existing) {

                        // jika jumlah produk di keranjang melebihi stok
                        if (existing.quantity + 1 > product.stock) {
                            toast.error("Maaf, jumlah produk di keranjang melebihi stok yang tersedia");
                            return state;
                        }

                        toast.success("Produk berhasil ditambahkan ke keranjang");
                        return {
                            carts: state.carts.map((item) =>
                                item.id === product.id
                                    ? {
                                        ...item,
                                        quantity: item.quantity + 1
                                    }
                                    : item
                            ),
                        };
                    }

                    // jika produk belum ada di keranjang
                    toast.success("Produk berhasil ditambahkan ke keranjang");
                    return {
                        carts: [
                            ...state.carts,
                            { ...product, quantity: 1, isSelect: false },
                        ],
                    };
                }),

            updateCart: (cart) => {
                set((state) => ({
                    carts: state.carts.map((item) =>
                        item.id === cart.id ? { ...item, ...cart } : item
                    ),
                }));
            },

            removeFromCart: (id) => {
                toast.success("Produk berhasil dihapus dari keranjang");
                set((state) => ({
                    carts: state.carts.filter((item) => item.id !== id),
                }));
            },

            clearCart: () => {
                toast.success("Produk berhasil di bersihkan dari keranjang");
                set({ carts: [] });
            },

            buy: () => {
                toast.success("Produk berhasil dibeli. Terimakasih sudah berbelanja di toko kami.");
                set((state) => ({ carts: state.carts.filter((item) => !item.isSelect) }));
            },
        }),
        {
            name: "carts-storage", // nama key di localStorage
        }
    )
);