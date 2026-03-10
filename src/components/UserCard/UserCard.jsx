import { useFavorites } from '../../contexts/FavoritesContext'
import './UserCard.css'

function UserCard({ user }) {
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites()

  const favorite = isFavorite(user.id)

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(user.id)
    } else {
      addToFavorites(user)
    }
  }

  return (
    <div className="user-card">
      <img
        src={user.image}
        alt={user.firstName}
        className="user-card__image"
      />

      <div className="user-card__body">
        <h3 className="user-card__title">
          {user.firstName} {user.lastName}
        </h3>

        <p className="user-card__text">
          <span className="user-card__label">Имя:</span> {user.firstName}
        </p>

        <p className="user-card__text">
          <span className="user-card__label">Фамилия:</span> {user.lastName}
        </p>

        <p className="user-card__text">
          <span className="user-card__label">Возраст:</span> {user.age}
        </p>

        <p className="user-card__text">
          <span className="user-card__label">Email:</span> {user.email}
        </p>

        <p className="user-card__text">
          <span className="user-card__label">Телефон:</span> {user.phone}
        </p>

        <button className="user-card__button" onClick={handleFavoriteClick}>
          {favorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </div>
  )
}

export default UserCard