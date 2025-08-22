import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    include: { category: true },
  });

  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight">Discover Products</h1>
        <p className="mt-2 text-gray-600">Curated items designed to delight.</p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <Link key={p.id} href={`/product/${p.slug}`} className="group rounded-lg border hover:shadow-sm transition overflow-hidden">
            <div className="aspect-square relative">
              <Image
                src={p.imageUrl}
                alt={p.title}
                fill
                className="object-cover group-hover:scale-[1.02] transition-transform"
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                priority={false}
              />
            </div>
            <div className="p-4">
              <div className="text-sm text-gray-500">{p.category.name}</div>
              <h3 className="font-medium mt-1 line-clamp-2">{p.title}</h3>
              <div className="mt-2 font-semibold">${(p.priceCents / 100).toFixed(2)}</div>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
