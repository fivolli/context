import { Link } from 'react-router-dom'
import { useFavorites } from '../../contexts/FavoritesContext'
import './Header.css'

function Header() {
  const { favorites } = useFavorites()

  return (
    <header className="header">
      <div className="header__container container">
        <Link to="/" className="header__logo">
          Users App
        </Link>

        <nav className="header__nav">
          <Link to="/" className="header__link">
            Пользователи
          </Link>

          <Link to="/favorites" className="header__link">
            Избранные ({favorites.length})
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header