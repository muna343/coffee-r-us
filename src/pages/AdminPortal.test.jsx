
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AdminPortal from "./AdminPortal";
import useProducts from "../hooks/useProducts";

vi.mock("../hooks/useProducts");

const mockProducts = [
  {
    id: "1",
    name: "Arabica Coffee",
    description: "Smooth coffee with a rich aroma.",
    origin: "Location 1",
    price: 850,
    image: "https://example.com/coffee.jpg",  },
];

const mockAddProduct = vi.fn();
const mockUpdateProduct = vi.fn();
const mockDeleteProduct = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();

  window.scrollTo = vi.fn();

  useProducts.mockReturnValue({
    products: mockProducts,
    loading: false,
    error: null,
    addProduct: mockAddProduct,
    updateProduct: mockUpdateProduct,
    deleteProduct: mockDeleteProduct,
  });
});

describe("Admin Portal Component", () => {
  it("displays existing coffee products", () => {
    render(<AdminPortal />);

    expect(screen.getByText("Arabica Coffee")).toBeInTheDocument();
    expect(screen.getByText("Manage Coffee Products")).toBeInTheDocument();
  });

  it("adds a new coffee product", async () => {
    mockAddProduct.mockResolvedValue({
      id: "2",
      name: "Robusta Coffee",
    });

    render(<AdminPortal />);

    fireEvent.change(screen.getByLabelText("Coffee Name"), {
      target: { value: "Robusta Coffee" },
    });

    fireEvent.change(screen.getByLabelText("Description"), {
      target: { value: "Bold coffee with a strong taste." },
    });

    fireEvent.change(screen.getByLabelText("Origin"), {
      target: { value: "Location 2" },
    });

    fireEvent.change(screen.getByLabelText("Price (KSh)"), {
      target: { value: "750" },
    });

    fireEvent.submit(screen.getByRole("button", {
      name: "Add Coffee Product",
    }).closest("form"));

    await waitFor(() => {
      expect(mockAddProduct).toHaveBeenCalledWith({
        name: "Robusta Coffee",
        description: "Bold coffee with a strong taste.",
        origin: "Location 2",
        price: 750,
        image: "",
      });
    });

    expect(
      await screen.findByText("Coffee product added successfully!")
    ).toBeInTheDocument();
  });

  it("updates an existing coffee product", async () => {
    mockUpdateProduct.mockResolvedValue({
      ...mockProducts[0],
      price: 950,
    });

    render(<AdminPortal />);

    fireEvent.click(screen.getByRole("button", { name: "Edit" }));

    expect(screen.getByDisplayValue("Arabica Coffee")).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Price (KSh)"), {
      target: { value: "950" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Update Coffee Product" })
    );

    await waitFor(() => {
      expect(mockUpdateProduct).toHaveBeenCalledWith("1", {
        name: "Arabica Coffee",
        description: "Smooth coffee with a rich aroma.",
        origin: "Location 1",
        price: 950,
        image: "https://example.com/coffee.jpg",
      });
    });

    expect(
      await screen.findByText("Coffee product updated successfully!")
    ).toBeInTheDocument();
  });

  it("deletes a coffee product after confirmation", async () => {
    mockDeleteProduct.mockResolvedValue(undefined);
    window.confirm = vi.fn(() => true);

    render(<AdminPortal />);

    fireEvent.click(screen.getByRole("button", { name: "Delete" }));

    expect(window.confirm).toHaveBeenCalled();

    await waitFor(() => {
      expect(mockDeleteProduct).toHaveBeenCalledWith("1");
    });

    expect(
      await screen.findByText("Coffee product deleted successfully!")
    ).toBeInTheDocument();
  });
});
