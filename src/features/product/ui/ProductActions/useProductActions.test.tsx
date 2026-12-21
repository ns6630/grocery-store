// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { model as cartModel } from "entities/cart";
import { types } from "shared/api";
import { useProductActions } from "./useProductActions";

const product: types.Product = {
  id: 1,
  name: "Apple",
  category: 1,
  price: 100,
  unit: "kg",
};

function TestComponent({ product }: { product: types.Product }) {
  const actions = useProductActions({ product });

  return <>{actions}</>;
}

describe("useProductActions", () => {
  beforeEach(() => {
    cartModel.useShoppingCart.setState(
      cartModel.useShoppingCart.getInitialState(),
      true,
    );
  });

  it("should display product controls after adding the product to the cart", async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();

    render(
      <QueryClientProvider client={queryClient}>
        <TestComponent product={product} />
      </QueryClientProvider>,
    );

    await user.click(
      screen.getByRole("button", {
        name: "В корзину",
      }),
    );

    const addToCartButton = screen.queryByRole("button", {
      name: "В корзину",
    });

    expect(addToCartButton).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: `Уменьшить количество ${product.name}`,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: `Увеличить количество ${product.name}`,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", {
        name: `Удалить ${product.name} из корзины`,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });
});
