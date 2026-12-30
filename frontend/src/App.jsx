import { useState, useEffect } from "react"
import api from "./services/api"
import Login from "./components/Login"
import Register from "./components/Register"
import RemovalCreate from "./components/RemovalCreate"
import RemovalList from "./components/RemovalList"
import { list } from "./services/removal"

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(() => !!localStorage.getItem('access_token'))
  const [removals, setRemovals] = useState([])

    useEffect(() => {
        list()
            .then(data => setRemovals(data))
            .catch(err => console.error(err))
    }, [])

    const addRemoval = removal => {
        setRemovals(prev => prev.concat(removal))
    }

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

          <RemovalCreate onCreate={addRemoval} />

          <RemovalList removals={removals} />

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