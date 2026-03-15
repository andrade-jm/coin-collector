import { Menu } from "antd";
import { HomeOutlined } from "@ant-design/icons";
import type { MenuProps } from "antd";

interface TopNavProps {
  activeKey: string;
  onChange: (key: string) => void;
}

const TopNav = ({ activeKey, onChange }: TopNavProps) => {
  const items: MenuProps["items"] = [
    { key: "home", icon: <HomeOutlined />, label: "Início" },
    { key: "circulation", label: "Circulação" },
    { key: "commemorative", label: "Comemorativas" },
  ];

  return (
    <Menu
      theme="dark"
      mode="horizontal"
      selectedKeys={[activeKey]}
      items={items}
      onSelect={({ key }) => onChange(key)}
      style={{ flex: 1, minWidth: 0 }}
    />
  );
};

export default TopNav;
