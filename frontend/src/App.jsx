import { useState, useEffect } from "react"
import api from "./services/api"
import Login from "./components/Login"
import Register from "./components/Register"

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => !!localStorage.getItem('access_token'))

  useEffect(() => {
    if (!localStorage.getItem('access_token')) return

    api.get('/users/me')
      .then(response => setUser(response.data))
      .catch(error => {
        if (error.response?.status === 401) {
          localStorage.removeItem('access_token')
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    setUser(null)
  }

  if (loading) return <p>Carregando...</p>

  return (
    <>
      <h1>Controle de retirada de material</h1>

      {user ? (
        <div>
          <p>Bem vindo(a) {user.username}</p>
          <button onClick={handleLogout}>sair</button>
        </div>
      ) : (
        <>
          <Login onLogin={setUser} />
          <br />
          <h2>OU</h2>
          <br />
          <Register />
        </>
      )}
    </>
  )
}

export default App