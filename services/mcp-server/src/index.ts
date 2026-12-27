require("dotenv").config();
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const API_BASE = process.env.API_BASE_URL ?? "http://localhost:4000";

async function api(path: string, init?: RequestInit) {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) throw new Error(`API ${res.status}: ${await res.text()}`);
  return res.json();
}

const server = new McpServer({ name: "nexacommerce-mcp", version: "0.1.0" });

server.tool(
  "search_products",
  "Search the product catalog by keyword",
  { query: z.string().min(1), limit: z.number().int().min(1).max(50).default(10) },
  async ({ query, limit }) => {
    const data = await api(`/products?search=${encodeURIComponent(query)}&pageSize=${limit}`);
    return { content: [{ type: "text", text: JSON.stringify(data.items, null, 2) }] };
  },
);

server.tool(
  "get_product",
  "Get full details for a product by slug",
  { slug: z.string().min(1) },
  async ({ slug }) => {
    const data = await api(`/products/slug/${slug}`);
    return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
  },
);

server.tool(
  "check_inventory",
  "Check stock for a product variant",
  { productId: z.string().uuid(), variantId: z.string().uuid().optional() },
  async ({ productId, variantId }) => {
    const product = await api(`/products/${productId}`) as { variants: Array<{ id: string; name: string; stock: number }> };
    const variants = variantId ? product.variants.filter((v) => v.id === variantId) : product.variants;
    return { content: [{ type: "text", text: JSON.stringify(variants, null, 2) }] };
  },
);

server.tool(
  "compare_products",
  "Compare two products by slug",
  { slugA: z.string().min(1), slugB: z.string().min(1) },
  async ({ slugA, slugB }) => {
    const [a, b] = await Promise.all([api(`/products/slug/${slugA}`), api(`/products/slug/${slugB}`)]);
    return { content: [{ type: "text", text: JSON.stringify({ a, b }, null, 2) }] };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP server running on stdio");
}

if (require.main === module) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

export { server, api };
