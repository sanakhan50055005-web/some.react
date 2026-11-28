import { Button, DatePicker, Form, Input, Select } from 'antd';

const TodoFields = ({
  submitLabel,
  dueDateName = 'dueDate',
  dueDateLabel = 'Due Date & Time',
}) => (
  <>
    <Form.Item
      label="Title"
      name="title"
      rules={[
        { required: true, message: 'Please enter a todo title.' },
        { whitespace: true, message: 'Todo title cannot be empty.' },
      ]}
    >
      <Input placeholder="Enter title" size="large" maxLength={120} />
    </Form.Item>

    <Form.Item label={dueDateLabel} name={dueDateName}>
      <DatePicker
        className="todo-date-picker"
        placeholder="Enter due date and time"
        size="large"
        showTime={{ format: 'HH:mm' }}
        format="YYYY-MM-DD HH:mm"
      />
    </Form.Item>

    <Form.Item label="Description" name="description">
      <Input.TextArea
        placeholder="Enter description"
        autoSize={{ minRows: 4, maxRows: 4 }}
        maxLength={1000}
        showCount
      />
    </Form.Item>

    <Form.Item label="Priority" name="priority">
      <Select
        size="large"
        placeholder="Please select priority"
        allowClear
        options={[
          { value: 'low', label: 'Low' },
          { value: 'medium', label: 'Medium' },
          { value: 'high', label: 'High' },
        ]}
      />
    </Form.Item>

    <Button className="todo-submit-button" type="primary" htmlType="submit" size="large" block>
      {submitLabel}
    </Button>
  </>
);

export default TodoFields;
