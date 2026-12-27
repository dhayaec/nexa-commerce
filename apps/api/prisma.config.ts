import { defineConfig } from "prisma/config";

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL ?? "postgresql://nexa:nexa@localhost:5432/nexacommerce?schema=public",
  },
});
