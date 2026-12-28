import { useState } from "react"
import login from "../../services/login"

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const handleUsername = event => {
        return setUsername(event.target.value)
    }

    const handlePassword = event => {
        return setPassword(event.target.value)
    }

    const handleSubmit = event => {
        event.preventDefault()

        const request = login({
            username,
            password
        })

        return console.log(request)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>username: </label>
                    <input
                        type="text"
                        placeholder="type your username"
                        value={username}
                        onChange={handleUsername}
                    />
                </div>
                <div>
                    <label>password: </label>
                    <input
                        type="password"
                        placeholder="type your password"
                        value={password}
                        onChange={handlePassword}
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