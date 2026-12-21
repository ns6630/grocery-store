import { Table, Typography } from "antd";
import type { ColumnsType } from "antd/es/table";
import { CartProductActions } from "features/cart";
import { model as cartModel } from "entities/cart";
import "./styles.scss";

const { Title: AntTitle } = Typography;

export function Cart() {
  const cart = cartModel.useShoppingCart((state) => state.cart);
  const tableData: cartModel.CountedProduct[] = Object.values(cart);
  const check = tableData.reduce(
    (summ, { price, count }) => summ + price * count,
    0,
  );

  const columns: ColumnsType<cartModel.CountedProduct> = [
    {
      title: "Наименование товара",
      dataIndex: "name",
      key: "name",
      render: (_, { name }) => (
        <div className="cart-widget__product-name">{name}</div>
      ),
    },
    {
      title: "Цена",
      dataIndex: "price",
      key: "price",
      render: (_, { price, unit }) => `Цена ${price} ₽ за ${unit}`,
    },
    {
      title: "Количество единиц",
      dataIndex: "count",
      key: "count",
    },
    {
      title: "Действия",
      key: "action",
      render: (_, product) => <CartProductActions product={product} />,
    },
  ];

  return (
    <div className="cart-widget">
      <Table<cartModel.CountedProduct>
        rowKey="id"
        scroll={{ x: 720 }}
        columns={columns}
        dataSource={tableData}
      />
      <AntTitle level={2} className="cart-widget__check">
        Выбрано товаров на сумму: {check} ₽.
      </AntTitle>
    </div>
  );
}
