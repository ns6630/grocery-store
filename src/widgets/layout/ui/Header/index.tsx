import { Layout as AntLayout, Menu, MenuProps } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import { useCategoriesQuery } from "shared/api";

const { Header: AntHeader } = AntLayout;

export function Header() {
  const location = useLocation();
  const { data } = useCategoriesQuery();
  const navigate = useNavigate();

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
      <Menu
        className="layout-header__menu"
        theme="dark"
        items={menuItems}
        mode="horizontal"
        selectedKeys={[`${location.pathname}${location.search}`]}
        onClick={changePageHandler}
      />
    </AntHeader>
  );
}
