import { useFavorites } from '../../contexts/FavoritesContext'
import UserCard from '../../components/UserCard/UserCard'
import './Favorites.css'

function Favorites() {
  const { favorites } = useFavorites()

  return (
    <div className="favorites">
      <h1 className="favorites__title">Избранные пользователи</h1>

      {favorites.length === 0 ? (
        <p className="favorites__empty">Список избранных пуст</p>
      ) : (
        <div className="favorites__list">
          {favorites.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Favorites