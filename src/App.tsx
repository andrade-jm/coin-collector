import { useState, useEffect } from "react";
import { Layout, theme, Button } from "antd";
import { getDb } from "./shared/db/db";
import { seedDummyData } from "./shared/db/seed";
import TopNav from "./features/navigation/TopNav";
import Sidebar from "./features/navigation/Sidebar";
import CirculationView from "./features/circulation/CirculationView";
import CommemorativeView from "./features/commemorative/CommemorativeView";
import Dashboard from "./features/dashboard/Dashboard";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import "./App.css";

const { Header, Content, Footer, Sider } = Layout;

const App = () => {
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();
  const [activeTab, setActiveTab] = useState("home");
  const [siderCollapsed, setSiderCollapsed] = useState(true);
  const [selectedCoinTypeId, setSelectedCoinTypeId] = useState<number | null>(
    null,
  );
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedDenomination, setSelectedDenomination] = useState<
    string | null
  >(null);

  useEffect(() => {
    getDb()
      .then(() => seedDummyData())
      .catch(console.error);
  }, []);

  const handleTabChange = (key: string) => {
    setActiveTab(key);
    setSelectedCoinTypeId(null);
    setSelectedCountry(null);
    setSelectedDenomination(null);
    if (key === "circulation") {
      setSiderCollapsed(false);
    } else {
      setSiderCollapsed(true);
    }
  };

  const handleSidebarSelect = (
    coinTypeId: number,
    country: string,
    denomination: string,
  ) => {
    setSelectedCoinTypeId(coinTypeId);
    setSelectedCountry(country);
    setSelectedDenomination(denomination);
    setSiderCollapsed(true);
  };

  const renderContent = () => {
    if (activeTab === "home") return <Dashboard />;
    if (activeTab === "commemorative") return <CommemorativeView />;
    if (activeTab === "circulation") {
      if (selectedCoinTypeId && selectedCountry && selectedDenomination) {
        return (
          <CirculationView
            coinTypeId={selectedCoinTypeId}
            country={selectedCountry}
            denomination={selectedDenomination}
          />
        );
      }
      return <p>Abra o menu e selecione um país e denominação</p>;
    }
    return <Dashboard />;
  };

  return (
    <Layout className="app-layout">
      <Header style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <TopNav activeKey={activeTab} onChange={handleTabChange} />
      </Header>
      <div className="app-content-wrapper">
        <Layout
          className="app-inner-layout"
          style={{
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
            position: "relative",
          }}
        >
          <Sider
            collapsed={siderCollapsed}
            collapsedWidth={0}
            width={250}
            style={{ background: colorBgContainer }}
          >
            <Sidebar onSelect={handleSidebarSelect} />
          </Sider>

          {activeTab === "circulation" && (
            <Button
              type="text"
              icon={
                siderCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />
              }
              onClick={() => setSiderCollapsed(!siderCollapsed)}
              style={{
                position: "absolute",
                left: siderCollapsed ? 0 : 250,
                top: 12,
                zIndex: 10,
                transition: "left 0.2s",
              }}
            />
          )}

          <Content style={{ padding: "24px" }}>{renderContent()}</Content>
        </Layout>
      </div>
      <Footer className="app-footer">
        Coin Collector © {new Date().getFullYear()}
      </Footer>
    </Layout>
  );
};

export default App;
