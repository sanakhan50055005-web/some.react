import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from 'firebase/firestore';
import { firestore } from '../../../config/firebase';

export const isTodo = (value) => (
  value &&
  typeof value.id === 'string' &&
  typeof value.title === 'string' &&
  (value.dueDate === null || typeof value.dueDate === 'string') &&
  (value.description === null || typeof value.description === 'string') &&
  (value.priority === null || typeof value.priority === 'string') &&
  typeof value.createdAt === 'string'
);

const localTodosKey = (userId) => `todos-${userId}`;
const migrationKey = (userId) => `todos-migrated-to-firestore-${userId}`;

const loadLocalTodos = (userId) => {
  const savedTodos = window.localStorage.getItem(localTodosKey(userId));
  if (!savedTodos) return [];

  const todos = JSON.parse(savedTodos);
  if (!Array.isArray(todos) || !todos.every(isTodo)) {
    throw new Error('Saved todo data has an invalid format.');
  }

  return todos;
};

const getUserTodosCollection = (userId) => (
  collection(firestore, 'users', userId, 'todos')
);

export const loadTodos = async (userId) => {
  const todosCollection = getUserTodosCollection(userId);
  const localTodos = loadLocalTodos(userId);
  const savedSnapshot = await getDocs(todosCollection);

  if (window.localStorage.getItem(migrationKey(userId)) !== 'complete') {
    const savedIds = new Set(savedSnapshot.docs.map((savedTodo) => savedTodo.id));

    for (const todo of localTodos) {
      if (!savedIds.has(todo.id)) {
        await setDoc(doc(todosCollection, todo.id), todo);
      }
    }

    window.localStorage.setItem(migrationKey(userId), 'complete');
  }

  const snapshot = await getDocs(todosCollection);
  const todos = snapshot.docs.map((savedTodo) => ({
    ...savedTodo.data(),
    id: savedTodo.id,
  }));

  if (!todos.every(isTodo)) {
    throw new Error('A saved Firestore todo has an invalid format.');
  }

  return todos.sort((first, second) => second.createdAt.localeCompare(first.createdAt));
};

export const saveTodo = async (userId, todo) => {
  await setDoc(doc(getUserTodosCollection(userId), todo.id), todo);
};

export const deleteTodo = async (userId, todoId) => {
  await deleteDoc(doc(getUserTodosCollection(userId), todoId));
};
