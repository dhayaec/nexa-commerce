import { PrismaClient } from "@generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

config();

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Categories
  const categories = await Promise.all(
    ["Laptops", "Accessories", "Phones", "Audio"].map((name) =>
      prisma.category.upsert({
        where: { slug: name.toLowerCase() },
        update: {},
        create: { name, slug: name.toLowerCase() },
      }),
    ),
  );

  const laptops = categories.find((c) => c.name === "Laptops")!;
  const accessories = categories.find((c) => c.name === "Accessories")!;

  // Products
  await prisma.product.upsert({
    where: { slug: "probook-x14" },
    update: {},
    create: {
      name: "ProBook X14",
      slug: "probook-x14",
      description: "14-inch laptop for programming and AI workloads.",
      price: 74999,
      currency: "INR",
      image: "/next.svg",
      categoryId: laptops.id,
      rating: 4.5,
      reviewCount: 128,
      variants: {
        create: [
          { name: "8 GB RAM / 512 GB SSD", price: 74999, stock: 12 },
          { name: "16 GB RAM / 512 GB SSD", price: 82999, stock: 5 },
        ],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "gameforge-15" },
    update: {},
    create: {
      name: "GameForge 15",
      slug: "gameforge-15",
      description: "15.6-inch gaming laptop with discrete GPU.",
      price: 79999,
      currency: "INR",
      image: "/next.svg",
      categoryId: laptops.id,
      rating: 4.3,
      reviewCount: 94,
      variants: {
        create: [{ name: "16 GB RAM / 1 TB SSD", price: 79999, stock: 8 }],
      },
    },
  });

  await prisma.product.upsert({
    where: { slug: "mechtype-pro" },
    update: {},
    create: {
      name: "MechType Pro",
      slug: "mechtype-pro",
      description: "Mechanical keyboard with hot-swap switches.",
      price: 4999,
      currency: "INR",
      image: "/next.svg",
      categoryId: accessories.id,
      rating: 4.7,
      reviewCount: 312,
      variants: {
        create: [{ name: "Standard", price: 4999, stock: 40 }],
      },
    },
  });

  // Demo customer
  await prisma.user.upsert({
    where: { email: "demo@nexa.com" },
    update: {},
    create: {
      email: "demo@nexa.com",
      passwordHash: await hashPassword("password123"),
      name: "Demo Customer",
    },
  });

  console.log("Seed complete.");
}

async function hashPassword(password: string) {
  const bcrypt = await import("bcryptjs");
  return bcrypt.hash(password, 10);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
