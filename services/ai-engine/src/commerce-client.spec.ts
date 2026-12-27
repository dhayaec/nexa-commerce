import { listProducts, getProduct } from "./commerce-client.js";

const mockFetch = jest.fn();
global.fetch = mockFetch as any;

describe("commerce-client", () => {
  beforeEach(() => mockFetch.mockReset());

  it("listProducts returns items", async () => {
    mockFetch.mockResolvedValue({
      ok: true,
      json: async () => ({ items: [{ id: "1", name: "P", slug: "p" }] }),
    });
    const res = await listProducts();
    expect(res).toHaveLength(1);
    expect(res[0].name).toBe("P");
  });

  it("listProducts returns empty on missing items", async () => {
    mockFetch.mockResolvedValue({ ok: true, json: async () => ({}) });
    const res = await listProducts();
    expect(res).toEqual([]);
  });

  it("listProducts throws on non-ok", async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 500 });
    await expect(listProducts()).rejects.toThrow("API 500");
  });

  it("getProduct returns null on 404", async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 404 });
    const res = await getProduct("x");
    expect(res).toBeNull();
  });

  it("getProduct returns product", async () => {
    mockFetch.mockResolvedValue({ ok: true, json: async () => ({ id: "1", slug: "x" }) });
    const res = await getProduct("x");
    expect(res?.slug).toBe("x");
  });
});