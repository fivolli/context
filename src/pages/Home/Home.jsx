import { useMemo, useState } from 'react'
import { useUsers } from '../../contexts/UsersContext'
import UserCard from '../../components/UserCard/UserCard'
import './Home.css'

function Home() {
  const { users, search, setSearch, loading, error } = useUsers()
  const [maxAge, setMaxAge] = useState('')

  const filteredUsers = useMemo(() => {
    if (maxAge === '') {
      return users
    }

    return users.filter((user) => user.age <= Number(maxAge))
  }, [users, maxAge])

  return (
    <div className="home">
      <div className="home__controls">
        <input
          type="text"
          placeholder="Поиск пользователей"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="home__input"
        />

        <input
          type="number"
          placeholder="Максимальный возраст"
          value={maxAge}
          onChange={(e) => setMaxAge(e.target.value)}
          className="home__input"
        />
      </div>

      {loading && <p className="home__message">Загрузка...</p>}
      {error && <p className="home__message">{error}</p>}

      {!loading && !error && filteredUsers.length === 0 && (
        <p className="home__message">Пользователи не найдены</p>
      )}

      <div className="home__list">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  )
}

export default Home