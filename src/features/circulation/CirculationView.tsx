import { useState } from 'react';
import { Button, Popconfirm, Space } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import CirculationTable from './CirculationTable';
import CirculationForm from './CirculationForm';
import { deleteCirculationCoin, type CirculationCoin } from './circulation';

interface CirculationViewProps {
  coinTypeId: number;
  country: string;
  denomination: string;
}

const CirculationView = ({ coinTypeId, country, denomination }: CirculationViewProps) => {
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<CirculationCoin | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey(k => k + 1);

  const handleEdit = (coin: CirculationCoin) => {
    setEditing(coin);
    setFormOpen(true);
  };

  const handleAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const handleDelete = async (id: number) => {
    await deleteCirculationCoin(id);
    refresh();
  };

  const actionColumn: ColumnsType<CirculationCoin>[number] = {
    title: '',
    key: 'actions',
    width: 80,
    render: (_, record) => (
      <Space>
        <Button
          type="text"
          icon={<EditOutlined />}
          onClick={() => handleEdit(record)}
        />
        <Popconfirm
          title="Eliminar moeda?"
          onConfirm={() => handleDelete(record.id)}
          okText="Sim"
          cancelText="Não"
        >
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      </Space>
    ),
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>{country} — {denomination}</h3>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          Adicionar
        </Button>
      </div>

      <CirculationTable
        coinTypeId={coinTypeId}
        refreshKey={refreshKey}
        actionColumn={actionColumn}
      />

      <CirculationForm
        open={formOpen}
        coinTypeId={coinTypeId}
        country={country}
        editing={editing}
        onClose={() => setFormOpen(false)}
        onSaved={refresh}
      />
    </div>
  );
};

export default CirculationView;