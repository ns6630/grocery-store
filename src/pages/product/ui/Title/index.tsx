import { Typography } from "antd";
import "./styles.scss";

const { Title: AntTitle } = Typography;

export function Title({ categoryName }: { categoryName: string }) {
  return <AntTitle className="product-page-title">{categoryName}</AntTitle>;
}
