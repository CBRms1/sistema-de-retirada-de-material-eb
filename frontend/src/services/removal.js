import api from "./api"

export const create = async data => {
    try {
        const response = await api.post("/removals/create", data)

        return response.data
    } catch (error) {
        if (error.response) {
            const detail = error.response.data?.detail

            const message = Array.isArray(detail)
                ? detail.map(item => `${item.loc.at(-1)}: ${item.msg}`).join(' | ')
                : detail || 'Erro ao registrar retirada'

            throw new Error(message, { cause: error })
        }

        if (error.request) {
            throw new Error('Não foi possível se conectar ao servidor. Tente novamente mais tarde.', { cause: error })
        }

        throw new Error('Erro inesperado.', { cause: error })
    }
}

export const list = async () => {
    try {
        const response = await api.get("/removals/list")

        return response.data
    } catch (error) {
        if (error.response) {
            const detail = error.response.data?.detail

            const message = Array.isArray(detail)
                ? detail.map(item => `${item.loc.at(-1)}: ${item.msg}`).join(' | ')
                : detail || 'Erro ao listar retiradas'

            throw new Error(message, { cause: error })
        }

        if (error.request) {
            throw new Error('Não foi possível se conectar ao servidor. Tente novamente mais tarde.', { cause: error })
        }

        throw new Error('Erro inesperado.', { cause: error })
    }
}