import { useEffect, useState } from 'react';
import { Card, Col, Row, Statistic, Table, Progress } from 'antd';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { ColumnsType } from 'antd/es/table';
import { getDashboardStats, type CountryStat, type DashboardStats } from './dashboardService';

const columns: ColumnsType<CountryStat> = [
  {
    title: 'País',
    dataIndex: 'country',
    key: 'country',
  },
  {
    title: 'Progresso',
    key: 'progress',
    render: (_, record) => (
      <Progress
        percent={Math.round((record.owned_types / record.total_types) * 100)}
        size="small"
      />
    ),
  },
  {
    title: 'Tipos',
    key: 'types',
    width: 100,
    align: 'center',
    render: (_, record) => `${record.owned_types} / ${record.total_types}`,
  },
  {
    title: 'Total moedas',
    dataIndex: 'total_owned',
    key: 'total_owned',
    width: 120,
    align: 'center',
  },
];

const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading || !stats) return <p>A carregar...</p>;

  const completionPct = Math.round((stats.total_owned_types / stats.total_types) * 100) || 0;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic title="Total de moedas" value={stats.total_coins} />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Tipos em coleção"
              value={stats.total_owned_types}
              suffix={`/ ${stats.total_types}`}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Completude geral"
              value={completionPct}
              suffix="%"
            />
            <Progress percent={completionPct} showInfo={false} style={{ marginTop: 8 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={16}>
        <Col span={12}>
          <Card title="Moedas por país">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.countries} margin={{ top: 0, right: 0, left: 0, bottom: 40 }}>
                <XAxis dataKey="country" angle={-35} textAnchor="end" interval={0} tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="total_owned" name="Total moedas" radius={[4, 4, 0, 0]} fill="#1677ff" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="Completude por país">
            <Table
              rowKey="country"
              columns={columns}
              dataSource={stats.countries}
              size="small"
              pagination={false}
              loading={loading}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;