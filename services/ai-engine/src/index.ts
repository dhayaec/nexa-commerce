import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express from "express";
import { z } from "zod";

import { listProducts, getProduct } from "./commerce-client.js";
import { answerQuestion, recommend } from "./qa.js";
import { retrieve } from "./retrieve.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN ?? "http://localhost:3000", credentials: true }));
app.use(express.json());

const port = Number(process.env.PORT ?? 5000);

const AskSchema = z.object({
  question: z.string().min(1),
  productSlug: z.string().optional(),
});

const RecommendSchema = z.object({
  query: z.string().min(1),
});

const RetrieveSchema = z.object({
  query: z.string().min(1),
  k: z.number().int().min(1).max(20).default(5),
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "ai-engine" });
});

app.post("/ask", async (req, res) => {
  const parsed = AskSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  try {
    const product = parsed.data.productSlug ? await getProduct(parsed.data.productSlug) : null;
    const answer = await answerQuestion(parsed.data.question, product);
    res.json(answer);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI request failed" });
  }
});

app.post("/recommend", async (req, res) => {
  const parsed = RecommendSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  try {
    const products = await listProducts();
    const result = await recommend(parsed.data.query, products);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Recommendation failed" });
  }
});

app.post("/retrieve", async (req, res) => {
  const parsed = RetrieveSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.flatten() });
  }
  try {
    const chunks = await retrieve(parsed.data.query, parsed.data.k);
    res.json({ query: parsed.data.query, results: chunks });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Retrieval failed" });
  }
});

app.listen(port, () => {
  console.log(`AI engine listening on http://localhost:${port}`);
});
