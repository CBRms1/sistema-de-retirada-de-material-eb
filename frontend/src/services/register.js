import api from "./api"

const register = async data => {
    try {
        const response = await api.post('/auth/register', data)

        return response.data
    } catch (error) {
        if (error.response) {
            const message = error.response.data?.detail
            throw new Error(message, { cause: error })
        }

        if (error.request) {
            throw new Error('Cannot connect to the server. Please try again.', { cause: error })
        }

        throw new Error('An unexpected error occurred.', { cause: error })
    }
}

export default register