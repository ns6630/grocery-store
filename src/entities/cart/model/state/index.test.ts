import { beforeEach, describe, expect, it } from "vitest";
import type { types } from "shared/api";
import { useShoppingCart } from "./index";

const product: types.Product = {
  id: 1,
  name: "Apple",
  category: 1,
  price: 100,
  unit: "kg",
};

const anotherProduct: types.Product = {
  ...product,
  id: 2,
  name: "Banana",
};

describe("useShoppingCart", () => {
  beforeEach(() => {
    useShoppingCart.setState(useShoppingCart.getInitialState(), true);
  });

  it("should add a new product with count 1", () => {
    useShoppingCart.getState().incrementProduct(product);

    expect(useShoppingCart.getState().cart).toEqual({
      [product.id]: {
        ...product,
        count: 1,
      },
    });
  });

  it("should increment the count of an existing product", () => {
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().incrementProduct(product);

    expect(useShoppingCart.getState().cart).toEqual({
      [product.id]: {
        ...product,
        count: 2,
      },
    });
  });

  it("should add two different products to the cart", () => {
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().incrementProduct(anotherProduct);

    expect(useShoppingCart.getState().cart).toEqual({
      [product.id]: {
        ...product,
        count: 1,
      },
      [anotherProduct.id]: {
        ...anotherProduct,
        count: 1,
      },
    });
  });

  it("should decrement the count of an existing product", () => {
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().decrementProduct(product);

    expect(useShoppingCart.getState().cart).toEqual({
      [product.id]: {
        ...product,
        count: 1,
      },
    });
  });

  it("should remove a product when its count reaches zero", () => {
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().decrementProduct(product);

    expect(useShoppingCart.getState().cart).toEqual({});
  });

  it("should not change the cart when decrementing a missing product", () => {
    useShoppingCart.getState().incrementProduct(anotherProduct);
    useShoppingCart.getState().decrementProduct(product);

    expect(useShoppingCart.getState().cart).toEqual({
      [anotherProduct.id]: {
        ...anotherProduct,
        count: 1,
      },
    });
  });

  it("should remove a product regardless of its count", () => {
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().incrementProduct(anotherProduct);
    useShoppingCart.getState().removeProduct(product.id);

    expect(useShoppingCart.getState().cart).toEqual({
      [anotherProduct.id]: {
        ...anotherProduct,
        count: 1,
      },
    });
  });

  it("should not change the cart when removing a missing product", () => {
    useShoppingCart.getState().incrementProduct(anotherProduct);
    useShoppingCart.getState().removeProduct(product.id);

    expect(useShoppingCart.getState().cart).toEqual({
      [anotherProduct.id]: {
        ...anotherProduct,
        count: 1,
      },
    });
  });

  it("should clear a non-empty cart", () => {
    useShoppingCart.getState().incrementProduct(anotherProduct);
    useShoppingCart.getState().incrementProduct(product);
    useShoppingCart.getState().clearCart();

    expect(useShoppingCart.getState().cart).toEqual({});
  });

  it("should clear an empty cart", () => {
    useShoppingCart.getState().clearCart();

    expect(useShoppingCart.getState().cart).toEqual({});
  });
});
