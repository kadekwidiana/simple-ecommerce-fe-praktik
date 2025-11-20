import Link from "next/link";
import React from "react";
import Button from "../button/Button";
import { FaArrowRightLong } from "react-icons/fa6";

export default function HomeHeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-white dark:bg-gray-900 py-12">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
          Belanja Mudah & Aman di{" "}
          <span className="text-blue-600">Simple Ecommerce</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-400">
          Temukan berbagai produk pilihan dengan harga terbaik. Nikmati
          pengalaman belanja online yang cepat, aman, dan menyenangkan.
        </p>

        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link href="/products">
            <Button>
              Belanja Sekarang
              <FaArrowRightLong />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
