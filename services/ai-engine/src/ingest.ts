import { Pool } from "pg";
import { listProducts } from "./commerce-client.js";
import { embedBatch } from "./embeddings.js";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

function chunk(text: string, size = 400): string[] {
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  let buf: string[] = [];
  for (const w of words) {
    buf.push(w);
    if (buf.join(" ").length >= size) {
      chunks.push(buf.join(" "));
      buf = [];
    }
  }
  if (buf.length) chunks.push(buf.join(" "));
  return chunks;
}

export async function ingest() {
  const products = await listProducts();
  let total = 0;
  for (const p of products) {
    const text = `${p.name}. ${p.description}. Category: ${p.category.name}. Price: ${p.price} ${p.currency}. Rating: ${p.rating} (${p.reviewCount} reviews).`;
    const chunks = chunk(text);
    const embeddings = await embedBatch(chunks);
    for (let i = 0; i < chunks.length; i++) {
      await pool.query(
        `INSERT INTO "ProductKnowledge" (id, "productId", chunk, embedding, "createdAt")
         VALUES (gen_random_uuid()::text, $1, $2, $3::vector, NOW())`,
        [p.id, chunks[i], `[${embeddings[i].join(",")}]`],
      );
      total++;
    }
  }
  console.log(`Ingested ${total} chunks from ${products.length} products`);
  await pool.end();
}

if (process.argv[1]?.endsWith("ingest.ts") || process.argv[1]?.endsWith("ingest.js")) {
  ingest().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
