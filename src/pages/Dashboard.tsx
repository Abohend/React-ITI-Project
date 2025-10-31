import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const cards = [
    {
      title: 'Users',
      description: 'View users, posts, and todos',
      path: '/dashboard/users'
    },
    {
      title: 'Notes',
      description: 'Create and manage notes',
      path: '/dashboard/notes'
    },
    {
      title: 'Analytics',
      description: 'View user statistics',
      path: '/dashboard/analytics'
    },
    {
      title: 'Weather',
      description: 'Check weather for any city',
      path: '/dashboard/weather'
    }
  ];

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <nav style={{ backgroundColor: 'white', borderBottom: '1px solid #ddd', padding: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Dashboard</h1>
          <button
            onClick={handleLogout}
            style={{ padding: '10px 20px', backgroundColor: '#1890ff', color: 'white', border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: 'bold' }}
          >
            Logout
          </button>
        </div>
      </nav>

      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '30px 20px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 'bold', marginBottom: '10px' }}>Welcome back!</h2>
        <p style={{ color: '#666', marginBottom: '30px' }}>Choose a feature to get started</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {cards.map((card) => (
            <button
              key={card.path}
              onClick={() => navigate(card.path)}
              style={{ backgroundColor: 'white', border: '1px solid #ddd', padding: '20px', textAlign: 'left', cursor: 'pointer', fontSize: '16px' }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f9f9f9')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'white')}
            >
              <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
                {card.title}
              </h3>
              <p style={{ color: '#666', fontSize: '14px' }}>
                {card.description}
              </p>
            </button>
          ))}
        </div>
      </main>
    </div>
  );
}
