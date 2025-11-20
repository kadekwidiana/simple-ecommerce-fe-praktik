import ProductPageContent from "@/components/pages/product/ProductPage";
import { Suspense } from "react";

export default function ProductPage() {
  return (
    <Suspense fallback={<div className="p-4">Loading...</div>}>
      <ProductPageContent />
    </Suspense>
  );
}
