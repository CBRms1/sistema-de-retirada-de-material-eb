import { useState } from "react"
import login from "../../services/login"

function Login({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    const handleUsername = event => {
        return setUsername(event.target.value)
    }

    const handlePassword = event => {
        return setPassword(event.target.value)
    }

    const handleSubmit = async event => {
        event.preventDefault()

        const user = await login({ username, password })

        if (!user.username) {
            setMessage('credenciais inválidas')
        }

        setTimeout(() => {
            setMessage('')
        }, 5000)

        return onLogin(user)
    }

    return (
        <div>
            <div>
                <h2>LOGIN</h2>
            </div>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>nome de usuário: </label>
                    <input
                        type="text"
                        placeholder="nome de usuário"
                        value={username}
                        onChange={handleUsername}
                        required
                    />
                </div>
                <div>
                    <label>senha: </label>
                    <input
                        type="password"
                        placeholder="senha forte"
                        value={password}
                        onChange={handlePassword}
                        required
                    />
                </div>
                <div>
                    <button type="submit">login</button>
                </div>
            </form>
            <p>{message}</p>
        </div>
    )
}

export default Login