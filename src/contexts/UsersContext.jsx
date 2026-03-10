import { createContext, useContext, useEffect, useState } from 'react'

const UsersContext = createContext()

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const getUsers = async () => {
      setLoading(true)
      setError('')

      try {
        let url = 'https://dummyjson.com/users'

        if (search.trim() !== '') {
          url = `https://dummyjson.com/users/search?q=${search}`
        }

        const response = await fetch(url)

        if (!response.ok) {
          throw new Error('Ошибка при загрузке пользователей')
        }

        const data = await response.json()
        setUsers(data.users)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    getUsers()
  }, [search])

  return (
    <UsersContext.Provider
      value={{
        users,
        search,
        setSearch,
        loading,
        error,
      }}
    >
      {children}
    </UsersContext.Provider>
  )
}

export function useUsers() {
  return useContext(UsersContext)
}