'use client';

import React, { useMemo } from 'react';
import { Form, Input, Modal, Select, Upload, message } from 'antd';
import type { UploadProps } from 'antd';
import type { TicketPriority } from '@/lib/types';

const { TextArea } = Input;

export type CreateTicketFormValues = {
  title: string;
  description?: string;
  category: 'IT' | 'HR' | 'ACCOUNTING';
  priority: TicketPriority;
  files?: any[];
};

const MAX_MB = 50;
const MAX_BYTES = MAX_MB * 1024 * 1024;

const ACCEPTED_EXT = ['.pdf', '.docx', '.xlsx', '.png', '.jpg', '.jpeg', '.webp'];

export function CreateTicketModal({
  open,
  onCancel,
  onCreate
}: {
  open: boolean;
  onCancel: () => void;
  onCreate: (values: CreateTicketFormValues) => Promise<void> | void;
}) {
  const [form] = Form.useForm<CreateTicketFormValues>();

  const uploadProps: UploadProps = useMemo(
    () => ({
      multiple: true,
      maxCount: 10,
      beforeUpload: (file) => {
        const ext = `.${file.name.split('.').pop() || ''}`.toLowerCase();
        if (!ACCEPTED_EXT.includes(ext)) {
          message.error(`Недопустимый формат файла: ${file.name}`);
          return Upload.LIST_IGNORE;
        }
        if (file.size > MAX_BYTES) {
          message.error(`Файл ${file.name} больше ${MAX_MB} МБ`);
          return Upload.LIST_IGNORE;
        }
        // предотвращаем авто-загрузку; отправим на API при submit
        return false;
      },
      itemRender: (originNode) => originNode
    }),
    []
  );

  return (
    <Modal
      title="Создать заявку"
      open={open}
      onCancel={onCancel}
      okText="Создать"
      cancelText="Отмена"
      onOk={async () => {
        const values = await form.validateFields();
        await onCreate(values);
        form.resetFields();
      }}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={{ priority: 'MEDIUM', category: 'IT' }}
        className="mt-2"
      >
        <Form.Item name="title" label="Тема" rules={[{ required: true, message: 'Введите тему' }]}>
          <Input placeholder="Например: Не работает VPN" />
        </Form.Item>

        <Form.Item name="description" label="Описание">
          <TextArea rows={4} placeholder="Опишите проблему/запрос" />
        </Form.Item>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Form.Item name="category" label="Категория" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 'IT', label: 'IT' },
                { value: 'HR', label: 'HR' },
                { value: 'ACCOUNTING', label: 'Бухгалтерия' }
              ]}
            />
          </Form.Item>

          <Form.Item name="priority" label="Приоритет" rules={[{ required: true }]}>
            <Select
              options={[
                { value: 'HIGH', label: 'Высокий' },
                { value: 'MEDIUM', label: 'Средний' },
                { value: 'LOW', label: 'Низкий' }
              ]}
            />
          </Form.Item>
        </div>

        <Form.Item name="files" label="Файлы (до 50 МБ)">
          <Upload.Dragger {...uploadProps}>
            <p className="ant-upload-drag-icon" />
            <p className="ant-upload-text">Перетащите файлы сюда или нажмите для выбора</p>
            <p className="ant-upload-hint">Поддержка: {ACCEPTED_EXT.join(', ')}</p>
          </Upload.Dragger>
        </Form.Item>
      </Form>
    </Modal>
  );
}

