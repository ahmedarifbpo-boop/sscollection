"use client";

import ProductGridPage from "@/components/ProductGridPage";

// Shows ALL products. To show only the products after the first 8
// (the same ones as the home page section), see the note in the chat.
export default function JustForYouPage() {
  return (
    <ProductGridPage
      eyebrow="HANDPICKED FOR YOU"
      title="Just For You"
      emptyText="No products available yet."
    />
  );
}