
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useProducts from "./useProducts";

const API_URL = "http://localhost:3002/products";

const mockProducts = [
  {
    id: "1",
    name: "Arabica Coffee",
    description: "Smooth coffee.",
    origin: "Location 1",
    price: 850,
    image: "https://example.com/coffee.jpg",
  },
];

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn());
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("useProducts Hook", () => {
  it("fetches products successfully (GET)", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => mockProducts,
    });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.products).toEqual(mockProducts);
      expect(result.current.loading).toBe(false);
    });

    expect(fetch).toHaveBeenCalledWith(API_URL);
  });

  it("adds a product successfully (POST)", async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          id: "2",
          name: "Robusta Coffee",
          price: 750,
        }),
      });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    const newProduct = {
      name: "Robusta Coffee",
      description: "Bold coffee.",
      origin: "Location 2",
      price: 750,
      image: "",
    };

    await act(async () => {
      await result.current.addProduct(newProduct);
    });

    expect(fetch).toHaveBeenLastCalledWith(
      API_URL,
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify(newProduct),
      })
    );

    expect(result.current.products).toHaveLength(2);
  });

  it("updates a product successfully (PATCH)", async () => {
    const updatedProduct = { ...mockProducts[0], price: 950 };

    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => updatedProduct,
      });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    await act(async () => {
      await result.current.updateProduct("1", { price: 950 });
    });

    expect(fetch).toHaveBeenLastCalledWith(
      `${API_URL}/1`,
      expect.objectContaining({
        method: "PATCH",
      })
    );

    expect(result.current.products[0].price).toBe(950);
  });

  it("deletes a product successfully (DELETE)", async () => {
    fetch
      .mockResolvedValueOnce({
        ok: true,
        json: async () => mockProducts,
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    await act(async () => {
      await result.current.deleteProduct("1");
    });

    expect(fetch).toHaveBeenLastCalledWith(
      `${API_URL}/1`,
      expect.objectContaining({
        method: "DELETE",
      })
    );

    expect(result.current.products).toHaveLength(0);
  });

  it("handles a failed GET request", async () => {
    fetch.mockResolvedValue({
      ok: false,
    });

    const { result } = renderHook(() => useProducts());

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("Failed to fetch products");
  });
});
