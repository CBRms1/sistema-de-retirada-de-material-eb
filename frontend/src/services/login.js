import api from './api'

const login = async data => {
    try {
        const token = await api.post('/auth/login', data)

        localStorage.setItem('access_token', token.data.access_token)

        const user = await api.get('/users/me')

        return user.data
    }
    catch (error) {
        if (error.response) {
            const message = error.response.data?.detail || 'email e/ou senha inválidos'
            throw new Error(message, { cause: error })
        }

        if (error.request) {
            throw new Error('Não foi possível se conectar ao servidor. Tente novamente mais tarde.', { cause: error })
        }

        throw new Error('Erro inesperado.', { cause: error })
    }
}

export default login