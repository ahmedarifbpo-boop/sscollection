"use client";

import { useParams } from "next/navigation";
import ProductGridPage from "@/components/ProductGridPage";

export default function CategoryPage() {
  const params = useParams<{ name: string }>();
  const raw = Array.isArray(params.name) ? params.name[0] : params.name;
  const name = decodeURIComponent(raw || "").trim();

  return (
    <ProductGridPage
      eyebrow="CATEGORY"
      title={name}
      filter={(product) =>
        product.category?.trim().toLowerCase() === name.toLowerCase()
      }
      emptyText="No products found in this category."
    />
  );
}