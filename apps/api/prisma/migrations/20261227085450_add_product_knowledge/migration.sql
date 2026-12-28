CREATE EXTENSION IF NOT EXISTS vector;

-- CreateTable
CREATE TABLE "ProductKnowledge" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "chunk" TEXT NOT NULL,
    "embedding" vector(1536),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProductKnowledge_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "ProductKnowledge" ADD CONSTRAINT "ProductKnowledge_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
