// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { model as cartModel } from "entities/cart";
import type { types } from "shared/api";
import { CartProductActions } from "./index";

const product: types.Product = {
  id: 1,
  name: "Apple",
  category: 1,
  price: 100,
  unit: "kg",
};

describe("CartProductActions", () => {
  beforeEach(() => {
    cartModel.useShoppingCart.setState(
      cartModel.useShoppingCart.getInitialState(),
      true,
    );
  });

  it("should increase the product count when clicking the increment button", async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();

    cartModel.useShoppingCart.getState().incrementProduct(product);

    render(
      <QueryClientProvider client={queryClient}>
        <CartProductActions product={product} />
      </QueryClientProvider>,
    );

    await user.click(
      screen.getByRole("button", {
        name: `Увеличить количество ${product.name}`,
      }),
    );

    expect(cartModel.useShoppingCart.getState().cart[product.id].count).toBe(2);
  });

  it("should decrement the product count when clicking the decrement button", async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();

    cartModel.useShoppingCart.getState().incrementProduct(product);
    cartModel.useShoppingCart.getState().incrementProduct(product);

    render(
      <QueryClientProvider client={queryClient}>
        <CartProductActions product={product} />
      </QueryClientProvider>,
    );

    await user.click(
      screen.getByRole("button", {
        name: `Уменьшить количество ${product.name}`,
      }),
    );

    expect(cartModel.useShoppingCart.getState().cart[product.id].count).toBe(1);
  });

  it("should remove the product when decrementing its count from 1", async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();

    cartModel.useShoppingCart.getState().incrementProduct(product);

    render(
      <QueryClientProvider client={queryClient}>
        <CartProductActions product={product} />
      </QueryClientProvider>,
    );

    await user.click(
      screen.getByRole("button", {
        name: `Уменьшить количество ${product.name}`,
      }),
    );

    expect(
      cartModel.useShoppingCart.getState().cart[product.id],
    ).toBeUndefined();
  });

  it("should remove the product regardless of its count", async () => {
    const user = userEvent.setup();
    const queryClient = new QueryClient();

    cartModel.useShoppingCart.getState().incrementProduct(product);
    cartModel.useShoppingCart.getState().incrementProduct(product);

    render(
      <QueryClientProvider client={queryClient}>
        <CartProductActions product={product} />
      </QueryClientProvider>,
    );

    await user.click(
      screen.getByRole("button", {
        name: `Удалить ${product.name} из корзины`,
      }),
    );

    expect(
      cartModel.useShoppingCart.getState().cart[product.id],
    ).toBeUndefined();
  });
});
