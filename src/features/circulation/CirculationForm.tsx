import { useEffect } from "react";
import { Modal, Form, Input, InputNumber, Row, Col, Select } from "antd";
import {
  upsertCirculationCoin,
  updateCirculationCoin,
  type CirculationCoin,
} from "./circulation";

interface CirculationFormProps {
  open: boolean;
  coinTypeId: number;
  country: string;
  editing: CirculationCoin | null;
  onClose: () => void;
  onSaved: () => void;
}

const MINT_MARKS: Record<string, string[]> = {
  Alemanha: ["A", "D", "F", "G", "J"],
};

const VARIANT_OPTIONS = ["1", "2", "3", "A", "B", "A1", "B1"];

const CirculationForm = ({
  open,
  coinTypeId,
  country,
  editing,
  onClose,
  onSaved,
}: CirculationFormProps) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (open) {
      form.setFieldsValue(
        editing ?? {
          year: new Date().getFullYear(),
          mint: null,
          variant: null,
          price: null,
          mintage: null,
          observations: null,
          qty_no_album: 0,
          qty_in_album: 0,
          qty_high_grade: 0,
          qty_purchased: 0,
          qty_errors: 0,
        },
      );
    }
  }, [open, editing]);

  const onOk = async () => {
    try {
      const values = await form.validateFields();
      if (editing) {
        await updateCirculationCoin({ ...editing, ...values });
      } else {
        await upsertCirculationCoin({ coin_type_id: coinTypeId, ...values });
      }
      onSaved();
      onClose();
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <Modal
      title={editing ? "Editar moeda" : "Adicionar moeda"}
      open={open}
      onOk={onOk}
      onCancel={onClose}
      okText={editing ? "Guardar" : "Adicionar"}
      cancelText="Cancelar"
      width={600}
    >
      <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item
              name="year"
              label="Ano"
              rules={[{ required: true, message: "Obrigatório" }]}
            >
              <InputNumber style={{ width: "100%" }} min={1999} max={2100} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="mint" label="Casa da Moeda">
              {MINT_MARKS[country] ? (
                <Select
                  allowClear
                  options={MINT_MARKS[country].map((m) => ({
                    label: m,
                    value: m,
                  }))}
                />
              ) : (
                <Input />
              )}
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="variant" label="Variante">
              <Select
                allowClear
                mode="tags"
                maxCount={1}
                options={VARIANT_OPTIONS.map((v) => ({ label: v, value: v }))}
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="price" label="Preço (€)">
              <InputNumber style={{ width: "100%" }} step={0.01} min={0} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="mintage" label="Tiragem">
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="observations" label="Observações">
              <Input />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="qty_no_album" label="S/ Álveolos">
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="qty_in_album" label="Álveolos">
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="qty_high_grade" label="Bela/MBC">
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={8}>
            <Form.Item name="qty_purchased" label="Compradas">
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item name="qty_errors" label="Erros">
              <InputNumber style={{ width: "100%" }} min={0} />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  );
};

export default CirculationForm;
