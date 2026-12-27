import { Pool } from "pg";
import { embed } from "./embeddings.js";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export interface RetrievedChunk {
  id: string;
  productId: string;
  chunk: string;
  similarity: number;
}

export async function retrieve(query: string, k = 5): Promise<RetrievedChunk[]> {
  const qEmb = await embed(query);
  const vec = `[${qEmb.join(",")}]`;
  const res = await pool.query(
    `SELECT id, "productId", chunk, 1 - (embedding <=> $1::vector) AS similarity
     FROM "ProductKnowledge"
     ORDER BY embedding <=> $1::vector
     LIMIT $2`,
    [vec, k],
  );
  return res.rows as RetrievedChunk[];
}
