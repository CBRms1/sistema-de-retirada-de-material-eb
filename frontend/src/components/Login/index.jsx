import { useState } from "react"
import login from "../../services/login"

function Login({ onLogin }) {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleUsername = event => {
        return setUsername(event.target.value)
    }

    const handlePassword = event => {
        return setPassword(event.target.value)
    }

    const handleSubmit = async event => {
        event.preventDefault()

        const user = await login({ username, password })

        onLogin(user)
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
        </div>
    )
}

export default Login