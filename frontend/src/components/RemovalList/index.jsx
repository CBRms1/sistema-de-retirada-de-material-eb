function RemovalList({ removals }) {
    return (
        <div>
            <div>
                <h2>RETIRADAS</h2>
            </div>
            {removals.length > 0 ? (
            <table style={{ borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>Responsável</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>Destino</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>Descrição</th>
                        <th style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>Data Criação</th>
                    </tr>
                </thead>
                <tbody>
                    {removals.map(r => (
                        <tr key={r.id}>
                            <td style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>{r.removal_responsible}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>{r.destination}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>{r.description}</td>
                            <td style={{ border: '1px solid #ccc', padding: '8px 12px', textAlign: 'left' }}>{new Date(r.created_at).toLocaleString('pt-BR', {
                                dateStyle: 'short',
                                timeStyle: 'short',
                            })}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            ) : (<p>Nenhuma retirada registrada</p>)}
        </div>
    )
}

export default RemovalList