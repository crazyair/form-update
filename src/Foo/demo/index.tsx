import { Form, Input } from 'antd';
import React from 'react';

const Demo = () => {
  return (
    <Form initialValues={{ name: 'aa', users: [{ name: '1' }, { name: '2' }] }}>
      <Form.Item name="name">
        <Input />
      </Form.Item>
      <Form.List name="users">
        {(fields) =>
          fields.map((field) => (
            <Form.Item key={field.key} name={[field.name, 'name']}>
              <Input />
            </Form.Item>
          ))
        }
      </Form.List>
      <Form.Item noStyle shouldUpdate={() => true}>
        {(form) => {
          const values = form.getFieldsValue();
          return JSON.stringify(values);
        }}
      </Form.Item>
    </Form>
  );
};

export default Demo;
