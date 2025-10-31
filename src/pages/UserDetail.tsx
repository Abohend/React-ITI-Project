import { useQuery } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Post, Todo } from '../types';
import { useTodoState } from '../context/TodoContext';

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { todoStates, toggleTodo } = useTodoState();

  const { data: user, isLoading: userLoading } = useQuery<User>({
    queryKey: ['user', id],
    queryFn: async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
      if (!response.ok) throw new Error('Failed to fetch user');
      return response.json();
    }
  });

  const { data: posts, isLoading: postsLoading } = useQuery<Post[]>({
    queryKey: ['posts', id],
    queryFn: async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${id}`);
      if (!response.ok) throw new Error('Failed to fetch posts');
      return response.json();
    }
  });

  const { data: todos, isLoading: todosLoading } = useQuery<Todo[]>({
    queryKey: ['todos', id],
    queryFn: async () => {
      const response = await fetch(`https://jsonplaceholder.typicode.com/todos?userId=${id}`);
      if (!response.ok) throw new Error('Failed to fetch todos');
      return response.json();
    }
  });

  const isLoading = userLoading || postsLoading || todosLoading;

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#666' }}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <nav style={{ backgroundColor: 'white', borderBottom: '1px solid #ddd', padding: '20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <button
            onClick={() => navigate('/dashboard/users')}
            style={{ padding: '8px 16px', backgroundColor: '#1890ff', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            Back
          </button>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        {user && (
          <div style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '20px', marginBottom: '30px' }}>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
              {user.name}
            </h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px' }}>
              <div><strong>Email:</strong> {user.email}</div>
              <div><strong>Phone:</strong> {user.phone}</div>
              <div><strong>Website:</strong> {user.website}</div>
              <div><strong>Company:</strong> {user.company.name}</div>
              <div style={{ gridColumn: '1 / -1' }}><strong>Address:</strong> {user.address.street}, {user.address.city} {user.address.zipcode}</div>
            </div>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>Posts</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', maxHeight: '600px', overflowY: 'auto' }}>
              {posts?.map((post) => (
                <div key={post.id} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '15px' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.4' }}>{post.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>Todos</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '600px', overflowY: 'auto' }}>
              {todos?.map((todo) => {
                const isCompleted = todoStates[todo.id] !== undefined
                  ? todoStates[todo.id]
                  : todo.completed;

                return (
                  <button
                    key={todo.id}
                    onClick={() => toggleTodo(todo.id, isCompleted)}
                    style={{
                      backgroundColor: isCompleted ? '#e6f7ff' : 'white',
                      border: `1px solid ${isCompleted ? '#91d5ff' : '#ddd'}`,
                      padding: '10px 15px',
                      textAlign: 'left',
                      cursor: 'pointer',
                      fontSize: '14px',
                      textDecoration: isCompleted ? 'line-through' : 'none',
                      color: isCompleted ? '#0050b3' : '#333'
                    }}
                  >
                    {isCompleted ? '✓ ' : '☐ '} {todo.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
