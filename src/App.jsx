import { useQuery } from '@tanstack/react-query';
import './App.css';


const fetchUsers = async () => {
  const response = await fetch('https://jsonplaceholder.typicode.com/users');
  if (!response.ok) {
    throw new Error('Ошибка сети при загрузке данных');
  }
  return response.json();
};

function App() {
  const {
    data: users,
    isLoading,
    isError,
    isFetching,
    refetch,
  } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  if (isLoading) {
    return <div>Загрузка пользователей...</div>;
  }

  if (isError) {
    return (
      <div>
        <p>Не удалось загрузить данные</p>
        <button onClick={() => refetch()}>Попробовать снова</button>
      </div>
    );
  }

  return (
    <div>
      <header>
        <h1>Список пользователей</h1>
        <button 
          onClick={() => refetch()} 
          disabled={isFetching}
          className="refresh-btn"
        >
          {isFetching ? 'Обновление...' : 'Обновить'}
        </button>
      </header>

      <div>
        {users?.map((user) => (
          <div key={user.id}>
            <h3>{user.name}</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>Город:</strong> {user.address.city}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
