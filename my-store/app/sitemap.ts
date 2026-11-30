import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

// Avoids database connection errors at build time
export const dynamic = "force-dynamic";

// IMPORTANT: this must be the SAME host as the property in Search Console
// (including www or non-www).
const baseUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.scollection.online"
).replace(/\/$/, "");

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  let products: { id: string; updatedAt: Date }[] = [];
  let categories: { name: string }[] = [];

  try {
    products = await prisma.product.findMany({
      select: { id: true, updatedAt: true },
    });
  } catch (e) {
    console.log("Sitemap product fetch error:", e);
  }

  try {
    // If your model/table has a different name, this is skipped safely
    categories = await (prisma as any).category.findMany({
      select: { name: true },
    });
  } catch (e) {
    console.log("Sitemap category fetch error:", e);
  }

  // Public pages worth indexing (cart is not useful for search)
  const staticRoutes: MetadataRoute.Sitemap = [
    { path: "", priority: 1, changeFrequency: "daily" as const },
    { path: "/just-for-you", priority: 0.8, changeFrequency: "daily" as const },
    { path: "/search", priority: 0.5, changeFrequency: "weekly" as const },
    { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/return-policy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" as const },
  ].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${baseUrl}/category/${encodeURIComponent(cat.name)}`,
    lastModified: now,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${baseUrl}/product/${product.id}`,
    lastModified: product.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}