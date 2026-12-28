import api from './api'

const login = async data => {
    try {
        const response = await api.post('/auth/login', data)

        localStorage.setItem('access_token', response.data.access_token)

        return response.data
    }
    catch (error) {
        if (error.response) {
            const message = error.response.data?.detail || 'Invalid email or password'
            throw new Error(message, { cause: error })
        }

        if (error.request) {
            throw new Error('Cannot connect to the server. Please try again.', { cause: error })
        }

        throw new Error('An unexpected error occurred.', { cause: error })
    }
}

export default login