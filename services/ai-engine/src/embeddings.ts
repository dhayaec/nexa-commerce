import OpenAI from "openai";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = process.env.EMBEDDING_MODEL ?? "text-embedding-3-small";

export async function embed(text: string): Promise<number[]> {
  const resp = await openai.embeddings.create({ model: MODEL, input: text });
  return resp.data[0].embedding;
}

export async function embedBatch(texts: string[]): Promise<number[][]> {
  if (texts.length === 0) return [];
  const resp = await openai.embeddings.create({ model: MODEL, input: texts });
  return resp.data.map((d) => d.embedding);
}
