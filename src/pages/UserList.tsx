import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { User } from '../types';

export default function UserList() {
  const navigate = useNavigate();

  const { data: users, isLoading, error } = useQuery<User[]>({
    queryKey: ['users'],
    queryFn: async () => {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      return response.json();
    }
  });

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
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '30px' }}>Users</h1>

        {isLoading && (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            Loading users...
          </div>
        )}

        {error && (
          <div style={{ backgroundColor: '#ffebee', border: '1px solid #f5222d', color: '#d32f2f', padding: '15px' }}>
            Error loading users: {(error as Error).message}
          </div>
        )}

        {users && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {users.map((user) => (
              <button
                key={user.id}
                onClick={() => navigate(`/users/${user.id}`)}
                style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '20px', textAlign: 'left', cursor: 'pointer' }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f9f9f9')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
              >
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
                  {user.name}
                </h3>
                <p style={{ fontSize: '14px', color: '#666', marginBottom: '4px' }}>@{user.username}</p>
                <p style={{ fontSize: '14px', color: '#999' }}>{user.email}</p>
              </button>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
