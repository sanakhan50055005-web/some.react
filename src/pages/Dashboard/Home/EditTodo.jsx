import { useEffect, useState } from 'react';
import { Alert, Button, Form, message, Spin, Typography } from 'antd';
import dayjs from 'dayjs';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../context/useAuth';
import TodoFields from './TodoFields';
import { loadTodos, saveTodo } from './todoStorage';
import './_todo.scss';

const EditTodo = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [todoState, setTodoState] = useState(() => ({
    userId: user.uid,
    todoId: id,
    todo: null,
    loading: true,
    error: null,
  }));
  const isCurrentTodoState = todoState.userId === user.uid && todoState.todoId === id;
  const todo = isCurrentTodoState ? todoState.todo : null;
  const isLoading = !isCurrentTodoState || todoState.loading;
  const loadError = isCurrentTodoState ? todoState.error : null;

  useEffect(() => {
    let active = true;

    loadTodos(user.uid)
      .then((todos) => {
        if (active) {
          setTodoState({
            userId: user.uid,
            todoId: id,
            todo: todos.find((item) => item.id === id) || null,
            loading: false,
            error: null,
          });
        }
      })
      .catch((error) => {
        console.error('Unable to load todo from Firestore.', error);
        if (active) {
          setTodoState({
            userId: user.uid,
            todoId: id,
            todo: null,
            loading: false,
            error: 'Unable to load this task. Check your connection and Firestore rules.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [user.uid, id]);

  const handleSubmit = async (values) => {
    const updatedTodo = {
      ...todo,
      title: values.title.trim(),
      dueDate: values.newDueDate ? values.newDueDate.toISOString() : todo.dueDate,
      description: values.description?.trim() || null,
      priority: values.priority || null,
    };

    try {
      await saveTodo(user.uid, updatedTodo);
      messageApi.success('Todo updated.');
      navigate('/dashboard/todos');
    } catch (error) {
      console.error('Unable to update todo in Firestore.', error);
      messageApi.error('Unable to update your task. Check your connection and Firestore rules.');
    }
  };

  if (isLoading) {
    return (
      <main className="todo-page todo-edit-page">
        {contextHolder}
        <Spin size="large" />
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="todo-page todo-edit-page">
        {contextHolder}
        <section className="todo-edit-card">
          <Alert type="error" message={loadError} showIcon />
          <Button type="primary" onClick={() => navigate('/dashboard/todos')}>
            Back to tasks
          </Button>
        </section>
      </main>
    );
  }

  if (!todo) return <Navigate to="/dashboard/todos" replace />;

  return (
    <main className="todo-page todo-edit-page">
      {contextHolder}
      <section className="todo-edit-card">
        <div className="todo-edit-heading">
          <Typography.Title level={2}>Update Todo</Typography.Title>
          <Button
            type="primary"
            className="todo-submit-button"
            onClick={() => navigate('/dashboard/todos')}
          >
            Todos
          </Button>
        </div>

        <Form
          form={form}
          layout="vertical"
          initialValues={{
            title: todo.title,
            description: todo.description ?? '',
            priority: todo.priority ?? undefined,
          }}
          onFinish={handleSubmit}
        >
          <TodoFields
            submitLabel="Update Todo"
            dueDateName="newDueDate"
            dueDateLabel={(
              <>
                Due Date:
                {' '}
                {todo.dueDate && dayjs(todo.dueDate).isValid()
                  ? dayjs(todo.dueDate).format('YYYY-MM-DD HH:mm')
                  : 'Not set'}
              </>
            )}
          />
        </Form>
      </section>
    </main>
  );
};

export default EditTodo;
