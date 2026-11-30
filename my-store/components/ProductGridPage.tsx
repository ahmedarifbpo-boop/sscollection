"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
// Adjust this path if your HomeClient file is somewhere else
import { ProductCard, type Product } from "@/app/HomeClient";

export default function ProductGridPage({
  eyebrow,
  title,
  filter,
  emptyText = "No products found.",
}: {
  eyebrow: string;
  title: string;
  filter?: (product: Product) => boolean;
  emptyText?: string;
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const response = await fetch("/api/products", {
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = await response.json();
        if (isMounted && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error("Products load error:", error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  const items = filter ? products.filter(filter) : products;

  return (
    <main className="pg-page">
      <Link href="/" className="pg-back">
        <span className="pg-back-icon">
          <ChevronLeft size={15} strokeWidth={2.5} />
        </span>
        <span>Back to Home</span>
      </Link>

      <div className="pg-heading">
        <span className="pg-eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        {!loading && <p>{items.length} items</p>}
      </div>

      {loading ? (
        <div className="pg-empty">Loading products...</div>
      ) : items.length === 0 ? (
        <div className="pg-empty">{emptyText}</div>
      ) : (
        <div className="pg-grid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <style jsx>{`
        .pg-page {
          width: 100%;
          max-width: 1240px;
          margin: 0 auto;
          padding: 22px 24px 50px;
          box-sizing: border-box;
        }

        /* Link renders its own <a>, so it needs :global to be styled */
        .pg-page :global(.pg-back) {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 18px;
          padding: 6px 18px 6px 6px;
          border: 1px solid var(--border);
          border-radius: 999px;
          background: #fff;
          color: var(--text-primary);
          font-size: 13px;
          font-weight: 600;
          line-height: 1;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06);
          transition: border-color 0.2s ease, box-shadow 0.2s ease,
            transform 0.2s ease;
        }

        .pg-back-icon {
          width: 28px;
          height: 28px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: rgba(248, 86, 6, 0.1);
          color: var(--accent);
          transition: background 0.2s ease, color 0.2s ease,
            transform 0.2s ease;
        }

        .pg-page :global(.pg-back:hover) {
          border-color: rgba(248, 86, 6, 0.4);
          box-shadow: 0 8px 20px rgba(248, 86, 6, 0.15);
          transform: translateY(-1px);
        }

        .pg-page :global(.pg-back:hover) .pg-back-icon {
          background: var(--accent);
          color: #fff;
          transform: translateX(-2px);
        }

        .pg-page :global(.pg-back:focus-visible) {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        .pg-heading {
          margin-bottom: 18px;
        }

        .pg-eyebrow {
          color: var(--accent);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .pg-heading h1 {
          margin: 5px 0;
          color: var(--text-primary);
          font-size: 25px;
          font-weight: 750;
          letter-spacing: -0.7px;
        }

        .pg-heading p {
          margin: 0;
          color: var(--text-muted);
          font-size: 13px;
        }

        .pg-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 16px;
        }

        .pg-empty {
          padding: 45px 20px;
          border: 1px dashed var(--border);
          border-radius: 13px;
          color: var(--text-muted);
          font-size: 14px;
          text-align: center;
        }

        @media (max-width: 768px) {
          .pg-page {
            padding: 14px 12px 40px;
          }

          .pg-heading h1 {
            font-size: 21px;
          }

          .pg-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 10px;
          }
        }
      `}</style>
    </main>
  );
}
