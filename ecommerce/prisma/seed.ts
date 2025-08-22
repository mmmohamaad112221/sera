import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existingProductCount = await prisma.product.count();
  if (existingProductCount > 0) {
    console.log("Seed skipped: products already exist.");
    return;
  }

  const categories = await prisma.$transaction([
    prisma.category.create({ data: { name: "Accessories", slug: "accessories" } }),
    prisma.category.create({ data: { name: "Clothing", slug: "clothing" } }),
    prisma.category.create({ data: { name: "Home", slug: "home" } }),
  ]);

  const [accessories, clothing, home] = categories;

  await prisma.product.createMany({
    data: [
      {
        title: "Premium Leather Wallet",
        slug: "premium-leather-wallet",
        description: "Handcrafted leather wallet with RFID protection.",
        imageUrl: "https://images.unsplash.com/photo-1511381939415-c1c97df50bf2?auto=format&fit=crop&w=800&q=60",
        priceCents: 4500,
        currency: "USD",
        inStock: true,
        categoryId: accessories.id,
      },
      {
        title: "Minimalist Cotton T-Shirt",
        slug: "minimalist-cotton-tshirt",
        description: "100% organic cotton. Soft and breathable.",
        imageUrl: "https://images.unsplash.com/photo-1520975693419-24141a6f8b7d?auto=format&fit=crop&w=800&q=60",
        priceCents: 2500,
        currency: "USD",
        inStock: true,
        categoryId: clothing.id,
      },
      {
        title: "Ceramic Coffee Mug",
        slug: "ceramic-coffee-mug",
        description: "Matte finish ceramic mug, 350ml.",
        imageUrl: "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=60",
        priceCents: 1500,
        currency: "USD",
        inStock: true,
        categoryId: home.id,
      },
    ],
  });

  console.log("Seed completed.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });