import { createContext, useContext, useState } from 'react'

const FavoritesContext = createContext()

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([])

  const addToFavorites = (user) => {
    const exists = favorites.find((item) => item.id === user.id)

    if (exists) {
      return
    }

    setFavorites([...favorites, user])
  }

  const removeFromFavorites = (id) => {
    const newFavorites = favorites.filter((item) => item.id !== id)
    setFavorites(newFavorites)
  }

  const isFavorite = (id) => {
    return favorites.some((item) => item.id === id)
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  return useContext(FavoritesContext)
}