import { useState } from "react"
import { create } from "../../services/removal"

function RemovalCreate({ onCreate }) {
    const [description, setDescription] = useState('')
    const [responsible, setResponsible] = useState('')
    const [destination, setDestination] = useState('')
    const [message, setMessage] = useState('')

    const handleDescription = event => {
        return setDescription(event.target.value)
    }

    const handleResponsible = event => {
        return setResponsible(event.target.value)
    }

    const handleDestination = event => {
        return setDestination(event.target.value)
    }

    const handleSubmit = async event => {
        event.preventDefault()

        const removal = await create({
            description,
            removal_responsible: responsible,
            destination
        })

        console.log(removal)

        if (!removal.description) {
            setMessage("não foi possível registrar a retirada")
        } else {
            setMessage("retirada registrada com sucesso")
        }

        setTimeout(() => {
            setMessage('')
        }, 5000)

        onCreate(removal)
        setDescription('')
        setDestination('')
        setResponsible('')
    }

    return (
        <div>
            <h2>REGISTRO DE RETIRADA</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>descrição do material: </label>
                    <textarea
                        rows={4}
                        cols={50}
                        placeholder="kit teclado e mouse, impressora epson ..."
                        value={description}
                        onChange={handleDescription}
                        required
                    />
                </div>
                <div>
                    <label>responsável pela retirada: </label>
                    <input
                        type="text"
                        placeholder="recrutador do RH"
                        value={responsible}
                        onChange={handleResponsible}
                        required
                    />
                </div>
                <div>
                    <label>destino do material: </label>
                    <input
                        type="text"
                        placeholder="setor de Recursos Humanos"
                        value={destination}
                        onChange={handleDestination}
                        required
                    />
                </div>
                <div>
                    <button type="submit">registrar retirada</button>
                </div>
            </form>
            <p>{message}</p>
        </div>
    )
}

export default RemovalCreate