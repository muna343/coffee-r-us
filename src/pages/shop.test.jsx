
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Shop from "./Shop";
import useProducts from "../hooks/useProducts";

vi.mock("../hooks/useProducts");

const mockProducts = [
  {
    id: "1",
    name: "Arabica Coffee",
    description: "Smooth coffee with a rich aroma.",
    origin: "Location 1",
    price: 850,
    image: "coffee.jpg",
  },
  {
    id: "2",
    name: "Robusta Coffee",
    description: "Bold coffee with a strong taste.",
    origin: "Location 2",
    price: 750,
    image: "robusta.jpg",
  },
];

describe("Shop Component", () => {
  it("displays coffee products", () => {
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    });

    render(<Shop />);

    expect(screen.getByText("Arabica Coffee")).toBeInTheDocument();
    expect(screen.getByText("Robusta Coffee")).toBeInTheDocument();
  });

  it("filters products using the search input", () => {
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    });

    render(<Shop />);

    fireEvent.change(screen.getByPlaceholderText("Search for coffee..."), {
      target: { value: "Arabica" },
    });

    expect(screen.getByText("Arabica Coffee")).toBeInTheDocument();
    expect(screen.queryByText("Robusta Coffee")).not.toBeInTheDocument();
  });

  it("filters products by location", () => {
    useProducts.mockReturnValue({
      products: mockProducts,
      loading: false,
      error: null,
    });

    render(<Shop />);

    fireEvent.change(screen.getByRole("combobox"), {
      target: { value: "Location 1" },
    });

    expect(screen.getByText("Arabica Coffee")).toBeInTheDocument();
    expect(screen.queryByText("Robusta Coffee")).not.toBeInTheDocument();
  });
});
