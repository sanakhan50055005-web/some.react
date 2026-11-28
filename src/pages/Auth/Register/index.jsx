import { useEffect, useState } from 'react';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/useAuth';

const Register = () => {
  const [feedback, setFeedback] = useState(null);
  const { handleRegister } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!feedback) return;

    if (feedback.type === 'success') {
      navigate('/dashboard', {
        replace: true,
        state: { notification: 'account-created' },
      });
      return;
    }
  }, [feedback, navigate]);

  const handleSubmit = async (values) => {
    try {
      await handleRegister(values);
      setFeedback({ type: 'success' });
    } catch (error) {
      console.error('Unable to create the account.', error);
      setFeedback({
        type: 'error',
        text: error.message || 'Unable to create your account. Please try again.',
      });
    }
  };

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <Card>
            <Typography.Title level={2} className="text-center">
              Register
            </Typography.Title>
            <p className="text-center mb-4">
              Already have an account? <Link to="/auth/login">Login</Link>
            </p>

            {feedback?.type === 'error' && (
              <Alert
                className="mb-3"
                type="error"
                showIcon
                message="Unable to create account"
                description={feedback.text}
              />
            )}

            <Form layout="vertical" onFinish={handleSubmit}>
              <Form.Item
                label="Full Name"
                name="name"
                rules={[{ required: true, message: 'Please enter your full name.' }]}
              >
                <Input placeholder="Enter your full name" size="large" />
              </Form.Item>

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

              <Form.Item
                label="Password"
                name="password"
                rules={[
                  { required: true, message: 'Please enter a password.' },
                  { min: 6, message: 'Password must be at least 6 characters.' },
                ]}
              >
                <Input.Password placeholder="Enter your password" size="large" />
              </Form.Item>

              <Form.Item
                label="Confirm Password"
                name="confirmPassword"
                dependencies={['password']}
                rules={[
                  { required: true, message: 'Please confirm your password.' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('password') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('The passwords do not match.'));
                    },
                  }),
                ]}
              >
                <Input.Password placeholder="Enter your password again" size="large" />
              </Form.Item>

              <Button type="primary" htmlType="submit" size="large" block>
                Create Account
              </Button>
            </Form>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default Register;
