import { useEffect, useState } from "react";
import { Table } from "antd";
import type { ColumnsType } from "antd/es/table";
import { getCirculationCoins, type CirculationCoin } from "./circulation";

interface CirculationTableProps {
  coinTypeId: number;
  refreshKey: number;
  actionColumn: ColumnsType<CirculationCoin>[number];
}

const columns: ColumnsType<CirculationCoin> = [
  {
    title: "Ano",
    dataIndex: "year",
    key: "year",
    width: 70,
  },
  {
    title: "Casa",
    dataIndex: "mint",
    key: "mint",
    width: 60,
    render: (v) => v ?? "—",
  },
  {
    title: "Var.",
    dataIndex: "variant",
    key: "variant",
    width: 50,
    render: (v) => v ?? "—",
  },
  {
    title: "Preço",
    dataIndex: "price",
    key: "price",
    width: 70,
    render: (v) => (v != null ? `${v}€` : "—"),
  },
  {
    title: "Tiragem",
    dataIndex: "mintage",
    key: "mintage",
    width: 120,
    render: (v) => (v != null ? v.toLocaleString("pt-PT") : "—"),
  },
  {
    title: "Obs.",
    dataIndex: "observations",
    key: "observations",
    render: (v) => v ?? "—",
  },
  {
    title: "S/ Álv.",
    dataIndex: "qty_no_album",
    key: "qty_no_album",
    width: 70,
    align: "center",
  },
  {
    title: "Álv.",
    dataIndex: "qty_in_album",
    key: "qty_in_album",
    width: 60,
    align: "center",
  },
  {
    title: "Bela/MBC",
    dataIndex: "qty_high_grade",
    key: "qty_high_grade",
    width: 80,
    align: "center",
  },
  {
    title: "Compradas",
    dataIndex: "qty_purchased",
    key: "qty_purchased",
    width: 90,
    align: "center",
  },
  {
    title: "Erros",
    dataIndex: "qty_errors",
    key: "qty_errors",
    width: 70,
    align: "center",
  },
];

const CirculationTable = ({
  coinTypeId,
  refreshKey,
  actionColumn,
}: CirculationTableProps) => {
  const [coins, setCoins] = useState<CirculationCoin[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getCirculationCoins(coinTypeId);
        setCoins(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [coinTypeId, refreshKey]);

  return (
    <Table
      rowKey="id"
      columns={[...columns, actionColumn]}
      dataSource={coins}
      loading={loading}
      size="small"
      pagination={false}
      scroll={{ x: "max-content" }}
    />
  );
};

export default CirculationTable;
