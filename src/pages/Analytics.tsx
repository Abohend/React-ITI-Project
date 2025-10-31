import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { User, Post, Todo } from '../types';

export default function Analytics() {
  const navigate = useNavigate();

  const { data: users } = useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      return response.json();
    }
  });

  const { data: posts } = useQuery<Post[]>({
    queryKey: ['posts'],
    queryFn: async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      return response.json();
    }
  });

  const { data: todos, isLoading } = useQuery<Todo[]>({
    queryKey: ['todos'],
    queryFn: async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos');
      return response.json();
    }
  });

  if (isLoading || !users || !posts || !todos) {
    return (
      <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#666' }}>Loading...</div>
      </div>
    );
  }

  const postsByUser = posts.reduce((acc, post) => {
    acc[post.userId] = (acc[post.userId] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  const completedTodosByUser = todos.reduce((acc, todo) => {
    if (todo.completed) {
      acc[todo.userId] = (acc[todo.userId] || 0) + 1;
    }
    return acc;
  }, {} as Record<number, number>);

  const todosByUser = todos.reduce((acc, todo) => {
    acc[todo.userId] = (acc[todo.userId] || 0) + 1;
    return acc;
  }, {} as Record<number, number>);

  const userWithMostPosts = users.reduce((prev, curr) =>
    (postsByUser[curr.id] || 0) > (postsByUser[prev.id] || 0) ? curr : prev
  );

  const userWithFewestPosts = users.reduce((prev, curr) =>
    (postsByUser[curr.id] || 0) < (postsByUser[prev.id] || 0) ? curr : prev
  );

  const userWithMostCompletedTodos = users.reduce((prev, curr) =>
    (completedTodosByUser[curr.id] || 0) > (completedTodosByUser[prev.id] || 0) ? curr : prev
  );

  const userWithFewestCompletedTodos = users.reduce((prev, curr) =>
    (completedTodosByUser[curr.id] || 0) < (completedTodosByUser[prev.id] || 0) ? curr : prev
  );

  const stats = [
    { label: 'Total Users', value: users.length },
    { label: 'Most Posts', value: postsByUser[userWithMostPosts.id] || 0, user: userWithMostPosts.username },
    { label: 'Fewest Posts', value: postsByUser[userWithFewestPosts.id] || 0, user: userWithFewestPosts.username },
    { label: 'Most Completed Todos', value: completedTodosByUser[userWithMostCompletedTodos.id] || 0, user: userWithMostCompletedTodos.username },
    { label: 'Fewest Completed Todos', value: completedTodosByUser[userWithFewestCompletedTodos.id] || 0, user: userWithFewestCompletedTodos.username }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <nav style={{ backgroundColor: 'white', borderBottom: '1px solid #ddd', padding: '20px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <button
            onClick={() => navigate('/dashboard')}
            style={{ padding: '8px 16px', backgroundColor: '#1890ff', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            Back
          </button>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px' }}>Analytics</h1>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          {stats.map((stat, index) => (
            <div key={index} style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '20px', textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#1890ff', marginBottom: '8px' }}>
                {stat.value}
              </div>
              <div style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>
                {stat.label}
              </div>
              {stat.user && (
                <div style={{ fontSize: '12px', color: '#999' }}>
                  by {stat.user}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '20px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>User Performance</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #ddd' }}>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Username</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Total Posts</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Total Todos</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Completed Todos</th>
                  <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#666', fontSize: '14px' }}>Completion %</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => {
                  const userPosts = postsByUser[user.id] || 0;
                  const userTodos = todosByUser[user.id] || 0;
                  const userCompletedTodos = completedTodosByUser[user.id] || 0;
                  const completionRate = userTodos > 0
                    ? Math.round((userCompletedTodos / userTodos) * 100)
                    : 0;

                  return (
                    <tr key={user.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#333', fontWeight: '500' }}>{user.username}</td>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#666' }}>{userPosts}</td>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#666' }}>{userTodos}</td>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#666' }}>{userCompletedTodos}</td>
                      <td style={{ padding: '12px', fontSize: '14px', color: '#666' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{ width: '100px', height: '4px', backgroundColor: '#e8e8e8', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ width: `${completionRate}%`, height: '100%', backgroundColor: '#52c41a', transition: 'width 0.3s' }} />
                          </div>
                          <span>{completionRate}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
