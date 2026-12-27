import OpenAI from "openai";
import { z } from "zod";
import type { ApiProduct } from "./commerce-client.js";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const AnswerSchema = z.object({
  answer: z.string(),
  product_name: z.string().nullable().optional(),
  facts: z.array(z.object({ field: z.string(), value: z.string() })).default([]),
  unknown: z.array(z.string()).default([]),
  disclaimer: z.string().nullable().optional(),
});

export type Answer = z.infer<typeof AnswerSchema>;

const SYSTEM_PROMPT = `You are NexaCommerce's shopping assistant.
You answer product questions ONLY using the catalog data provided to you.
Rules:
- Never invent prices, specs, stock, or review scores.
- If information is not in the catalog, list it under "unknown".
- Return valid JSON matching the requested schema.
- Keep answers concise and helpful.`;

export async function answerQuestion(question: string, product: ApiProduct | null): Promise<Answer> {
  const context = product ? JSON.stringify(product, null, 2) : "No product selected.";

  const userMsg = `Catalog data:\n${context}\n\nCustomer question: ${question}\n\nRespond as JSON with keys: answer, product_name, facts (list of {field, value}), unknown (list of strings), disclaimer (string or null).`;

  const resp = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userMsg },
    ],
    response_format: { type: "json_object" },
    temperature: 0.2,
  });

  const raw = resp.choices[0]?.message?.content ?? "{}";
  const data = JSON.parse(raw);
  return AnswerSchema.parse(data);
}

export async function recommend(query: string, products: ApiProduct[]): Promise<{ recommendations: Array<{ product_name: string; reason: string; trade_offs: string | null }>; summary: string }> {
  const context = JSON.stringify(products.map((p) => ({ name: p.name, price: p.price, description: p.description, rating: p.rating, reviewCount: p.reviewCount })), null, 2);

  const resp = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: "You are a shopping recommender. Use only the provided catalog. Return JSON with keys: recommendations (array of {product_name, reason, trade_offs}) and summary." },
      { role: "user", content: `Catalog:\n${context}\n\nCustomer request: ${query}` },
    ],
    response_format: { type: "json_object" },
    temperature: 0.3,
  });

  const raw = resp.choices[0]?.message?.content ?? "{}";
  return JSON.parse(raw);
}