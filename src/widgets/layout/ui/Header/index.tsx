import { App, Layout as AntLayout, Menu, MenuProps } from "antd";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCategoriesQuery } from "shared/api";
import { Spinner } from "shared/ui";

const { Header: AntHeader } = AntLayout;

export function Header() {
  const location = useLocation();
  const { data, error, isLoading } = useCategoriesQuery();
  const { notification } = App.useApp();
  const navigate = useNavigate();

  useEffect(() => {
    if (error) {
      notification.error({ message: error.message });
    }
  }, [error, notification]);

  const categoryItems =
    data?.map((category) => ({
      key: `/products?category=${category.id}`,
      label: category.name,
    })) || [];

  const menuItems = [
    {
      key: "/",
      label: "Домашняя страница",
    },
    ...categoryItems,
    {
      key: "/cart",
      label: "Корзина",
    },
  ];

  const changePageHandler: MenuProps["onClick"] = (e) => {
    navigate(e.key);
  };

  return (
    <AntHeader className="layout-header">
      {isLoading && <Spinner />}
      {data && (
        <Menu
          className="layout-header__menu"
          theme="dark"
          items={menuItems}
          mode="horizontal"
          selectedKeys={[`${location.pathname}${location.search}`]}
          onClick={changePageHandler}
        />
      )}
    </AntHeader>
  );
}
