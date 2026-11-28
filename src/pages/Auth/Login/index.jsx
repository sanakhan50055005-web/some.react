import { useEffect, useState } from 'react';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/useAuth';

const getLoginErrorMessage = (error) => {
  if (['auth/invalid-credential', 'auth/wrong-password', 'auth/user-not-found'].includes(error.code)) {
    return 'The email or password is incorrect.';
  }
  return error.message || 'Unable to sign in. Please try again.';
};

const Login = () => {
  const [feedback, setFeedback] = useState(null);
  const { handleLogin } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!feedback) return;

    if (feedback.type === 'success') {
      navigate(location.state?.from?.pathname ?? '/dashboard', {
        replace: true,
        state: { notification: 'signed-in' },
      });
    }
  }, [feedback, location.state?.from?.pathname, navigate]);

  const handleSubmit = async (values) => {
    setFeedback(null);
    try {
      await handleLogin(values);
      setFeedback({ type: 'success' });
    } catch (error) {
      console.error('Unable to sign in.', error);
      setFeedback({
        type: 'error',
        text: getLoginErrorMessage(error),
      });
    }
  };

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <Card>
            <Typography.Title level={2} className="text-center">
              Login
            </Typography.Title>

            <p className="text-center">
              Don't have an account? <Link to="/auth/register">Create Account</Link>
            </p>
            <p className="text-center">
              Sign in with the email and password you registered with.
            </p>
            <p className="text-center mb-4">
              Forgot Password? <Link to="/auth/forgot-password">Reset Password</Link>
            </p>

            {feedback?.type === 'error' && (
              <Alert
                className="mb-3"
                type="error"
                showIcon
                message="Unable to sign in"
                description={feedback.text}
              />
            )}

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

              <Form.Item
                label="Password"
                name="password"
                rules={[{ required: true, message: 'Please enter your password.' }]}
              >
                <Input.Password placeholder="Enter your password" size="large" />
              </Form.Item>

              <Button type="primary" htmlType="submit" size="large" block>
                Login
              </Button>
            </Form>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default Login;