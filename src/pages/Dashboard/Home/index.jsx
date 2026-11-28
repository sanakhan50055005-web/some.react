import { useEffect, useState } from 'react';
import {
  Button,
  Form,
  message,
  Modal,
  Popconfirm,
  Space,
  Table,
  Typography,
} from 'antd';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/useAuth';
import TodoFields from './TodoFields';
import { deleteTodo, loadTodos, saveTodo } from './todoStorage';
import './_todo.scss';

const Home = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [todoState, setTodoState] = useState(() => ({
    userId: user.uid,
    todos: [],
    loading: true,
    error: null,
  }));
  const isCurrentUserState = todoState.userId === user.uid;
  const todos = isCurrentUserState ? todoState.todos : [];
  const isLoading = !isCurrentUserState || todoState.loading;
  const loadError = isCurrentUserState ? todoState.error : null;
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let active = true;

    loadTodos(user.uid)
      .then((loadedTodos) => {
        if (active) {
          setTodoState({
            userId: user.uid,
            todos: loadedTodos,
            loading: false,
            error: null,
          });
        }
      })
      .catch((error) => {
        console.error('Unable to load todos from Firestore.', error);
        if (active) {
          setTodoState({
            userId: user.uid,
            todos: [],
            loading: false,
            error: 'Unable to load your tasks. Check your connection and Firestore rules.',
          });
        }
      });

    return () => {
      active = false;
    };
  }, [user.uid]);

  useEffect(() => {
    if (loadError) messageApi.error(loadError);
  }, [loadError, messageApi]);

  const persistTodo = async (todo) => {
    try {
      await saveTodo(user.uid, todo);
      setTodoState((currentState) => ({
        userId: user.uid,
        todos: [
          todo,
          ...(currentState.userId === user.uid
            ? currentState.todos.filter((item) => item.id !== todo.id)
            : []),
        ],
        loading: false,
        error: null,
      }));
      return true;
    } catch (error) {
      console.error('Unable to save todo to Firestore.', error);
      messageApi.error('Unable to save your task. Check your connection and Firestore rules.');
      return false;
    }
  };

  const openAddModal = () => {
    form.resetFields();
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    form.resetFields();
  };

  const handleSubmit = async (values) => {
    const todo = {
      id: crypto.randomUUID(),
      title: values.title.trim(),
      dueDate: values.dueDate ? values.dueDate.toISOString() : null,
      description: values.description?.trim() || null,
      priority: values.priority || null,
      createdAt: new Date().toISOString(),
    };

    if (await persistTodo(todo)) {
      messageApi.success('Todo added.');
      closeModal();
    }
  };

  const handleDelete = async (todoId) => {
    try {
      await deleteTodo(user.uid, todoId);
      setTodoState((currentState) => ({
        userId: user.uid,
        todos: currentState.userId === user.uid
          ? currentState.todos.filter((todo) => todo.id !== todoId)
          : [],
        loading: false,
        error: null,
      }));
      messageApi.success('Todo deleted.');
    } catch (error) {
      console.error('Unable to delete todo from Firestore.', error);
      messageApi.error('Unable to delete your task. Check your connection and Firestore rules.');
    }
  };

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Due Date',
      dataIndex: 'dueDate',
      key: 'dueDate',
      render: (dueDate) => (dueDate && dayjs(dueDate).isValid()
        ? dayjs(dueDate).format('YYYY-MM-DD HH:mm')
        : '—'),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (description) => description || '—',
    },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: (priority) => priority
        ? `${priority.charAt(0).toUpperCase()}${priority.slice(1)}`
        : '—',
    },
    {
      title: 'Date Created',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (createdAt) => (dayjs(createdAt).isValid()
        ? dayjs(createdAt).format('ddd DD-MM-YY')
        : '—'),
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, todo) => (
        <Space>
          <Button type="link" onClick={() => navigate(`/dashboard/todos/edit/${todo.id}`)}>
            Edit
          </Button>
          <Popconfirm
            title="Delete this todo?"
            description="This action cannot be undone."
            okText="Delete"
            cancelText="Cancel"
            onConfirm={() => handleDelete(todo.id)}
          >
            <Button type="link" danger>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const dueSoon = todos.filter((todo) => (
    todo.dueDate &&
    dayjs(todo.dueDate).isValid() &&
    dayjs(todo.dueDate).isAfter(dayjs()) &&
    dayjs(todo.dueDate).isBefore(dayjs().add(7, 'day'))
  )).length;
  const highPriority = todos.filter((todo) => todo.priority === 'high').length;
  const firstName = user.name?.trim().split(/\s+/)[0] || 'there';

  return (
    <main className="todo-page">
      {contextHolder}
      <section className="todo-content">
        <div className="dashboard-welcome">
          <div>
            <span className="eyebrow">YOUR PERSONAL WORKSPACE</span>
            <Typography.Title level={1}>Good to see you, {firstName}.</Typography.Title>
            <p>A little progress adds up. What would you like to get done?</p>
          </div>
          <Button
            type="primary"
            className="todo-submit-button"
            onClick={openAddModal}
            disabled={isLoading}
          >
            <span aria-hidden="true">＋</span> Add a task
          </Button>
        </div>

        <div className="dashboard-stats">
          <article className="dashboard-stat">
            <span className="dashboard-stat__icon dashboard-stat__icon--lavender" aria-hidden="true">◷</span>
            <div><span className="dashboard-stat__label">On your list</span><strong>{todos.length}</strong><small>tasks to keep in view</small></div>
          </article>
          <article className="dashboard-stat">
            <span className="dashboard-stat__icon dashboard-stat__icon--mint" aria-hidden="true">↗</span>
            <div><span className="dashboard-stat__label">Coming up</span><strong>{dueSoon}</strong><small>due in the next 7 days</small></div>
          </article>
          <article className="dashboard-stat">
            <span className="dashboard-stat__icon dashboard-stat__icon--peach" aria-hidden="true">✳</span>
            <div><span className="dashboard-stat__label">High priority</span><strong>{highPriority}</strong><small>worth your attention</small></div>
          </article>
        </div>

        <section className="todo-table-card">
          <div className="todo-heading">
            <div>
              <Typography.Title level={3}>Your tasks</Typography.Title>
              <p>Everything you’ve captured, all in one place.</p>
            </div>
            <span className="task-count">{todos.length} {todos.length === 1 ? 'task' : 'tasks'}</span>
          </div>
          <Table
            rowKey="id"
            columns={columns}
            dataSource={todos}
            loading={isLoading}
            pagination={{ pageSize: 5, showSizeChanger: false }}
            scroll={{ x: 800 }}
            locale={{ emptyText: 'No tasks just yet. Add one when you’re ready.' }}
          />
        </section>
      </section>

      <Modal
        title="Add Todo"
        open={modalOpen}
        onCancel={closeModal}
        footer={null}
        destroyOnHidden
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <TodoFields submitLabel="Add Todo" />
        </Form>
      </Modal>
    </main>
  );
};

export default Home;
