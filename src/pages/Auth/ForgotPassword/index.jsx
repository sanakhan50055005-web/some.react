import { Button, Card, Form, Input, message, Typography } from 'antd';
import { Link } from 'react-router-dom';

const ForgotPassword = () => {
  const [messageApi, contextHolder] = message.useMessage();

  const handleSubmit = () => {
    messageApi.info('Password reset is ready to connect to the backend.');
  };

  return (
    <main className="container py-5">
      {contextHolder}
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <Card>
            <Typography.Title level={2} className="text-center">
              Reset Password
            </Typography.Title>

            <p className="text-center mb-4">
              Remember Password? <Link to="/auth/login">Login</Link>
            </p>

            <Form layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: 'Please enter your email.' },
                  { type: 'email', message: 'Please enter a valid email address.' },
                ]}
              >
                <Input type="email" placeholder="Enter your email" size="large" />
              </Form.Item>

              <Button type="primary" htmlType="submit" size="large" block>
                Send Email
              </Button>
            </Form>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default ForgotPassword;