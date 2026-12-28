import { useState } from "react"
import register from "../../services/register"

function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [retypePassword, setRetypePassword] = useState('')

    const handleUsername = event => {
        return setUsername(event.target.value)
    }

    const handlePassword = event => {
        return setPassword(event.target.value)
    }

    const handleRetypePassword = event => {
        return setRetypePassword(event.target.value)
    }

    const handleSubmit = event => {
        event.preventDefault()

        const request = register({
            username,
            password,
            retype_password: retypePassword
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
                        placeholder="type a unique username"
                        value={username}
                        onChange={handleUsername}
                    />
                </div>
                <div>
                    <label>password: </label>
                    <input
                        type="password"
                        placeholder="type a strong password"
                        value={password}
                        onChange={handlePassword}
                    />
                </div>
                <div>
                    <label>confirm password: </label>
                    <input
                        type="password"
                        placeholder="retype your password"
                        value={retypePassword}
                        onChange={handleRetypePassword}
                    />
                </div>
                <div>
                    <button type="submit">register</button>
                </div>
            </form>
        </div>
    )
}

export default Register