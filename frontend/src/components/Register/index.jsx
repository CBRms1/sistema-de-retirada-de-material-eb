import { useState } from "react"
import register from "../../services/register"

function Register() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [retypePassword, setRetypePassword] = useState('')
    const [message, setMessage] = useState('')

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

        if (username.length < 3) {
            return setMessage("campo nome de usuário deve conter no mínimo 3 caracteres")
        } else if (password.length < 5) {
            return setMessage("campo senha deve conter no mínimo 5 caracteres")
        } else if (password != retypePassword) {
            return setMessage("as senhas devem ser equivalentes")
        } else {
            const user = register({
                username,
                password,
                retype_password: retypePassword
            })

            if (!user.username) {
                setMessage(`usuário com o nome ${username} já existe`)
            } else {
                setMessage(`usuário ${username} criado com sucesso`)
            }
        }

        setTimeout(() => {
            setMessage('')
        }, 5000)
    }

    return (
        <div>
            <div>
                <h2>CADASTRO</h2>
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
                    <label>confirme a senha: </label>
                    <input
                        type="password"
                        placeholder="repita a senha"
                        value={retypePassword}
                        onChange={handleRetypePassword}
                        required
                    />
                </div>
                <div>
                    <button type="submit">cadastrar</button>
                </div>
            </form>
            <p>{message}</p>
        </div>
    )
}

export default Register