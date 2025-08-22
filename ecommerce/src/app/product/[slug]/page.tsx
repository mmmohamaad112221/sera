import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });

  if (!product) return notFound();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="relative aspect-square rounded-lg overflow-hidden border">
        <Image src={product.imageUrl} alt={product.title} fill className="object-cover" />
      </div>
      <div>
        <div className="text-sm text-gray-500">{product.category.name}</div>
        <h1 className="mt-1 text-2xl font-semibold">{product.title}</h1>
        <div className="mt-2 text-xl font-bold">${(product.priceCents / 100).toFixed(2)}</div>
        <p className="mt-4 text-gray-700 leading-7">{product.description}</p>
        <div className="mt-6">
          {/* @ts-expect-error Server -> Client */}
          {require("./AddToCartButton").default({
            productId: product.id,
            title: product.title,
            priceCents: product.priceCents,
            imageUrl: product.imageUrl,
          })}
        </div>
      </div>
    </div>
  );
}