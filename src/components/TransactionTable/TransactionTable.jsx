import "./TransactionTable.css"

export const TransactionTable = () => {
  return (
     <table className="transactions">
        <thead className="transactions-header">
          <tr className="transactions-header-row">
            <th className="transactions-header-cell">Descrição</th>
            <th className="transactions-header-cell">Valor</th>
            <th className="transactions-header-cell">Tipo</th>
            <th className="transactions-header-cell">Ações</th>
          </tr>
        </thead>
        <tbody className="transactions-body">
          <tr className="transactions-body-row">
            <td className="transactions-body-cell">Salário</td>
            <td className="transactions-body-cell">600</td>
            <td className="transactions-body-cell">Entrada</td>
            <td className="transactions-body-cell">
              <button className="edit-button">Editar</button>
              <button className="delete-button">Excluir</button>
            </td>
          </tr>
          <tr className="transactions-body-row">
            <td className="transactions-body-cell">Conta de Luz</td>
            <td className="transactions-body-cell">220</td>
            <td className="transactions-body-cell">Saida</td>
            <td className="transactions-body-cell">
              <button className="edit-button">Editar</button>
              <button className="delete-button">Excluir</button>
            </td>
          </tr>
          <tr className="transactions-body-row">
            <td className="transactions-body-cell">Aluguel do seu madruga</td>
            <td className="transactions-body-cell">1000</td>
            <td className="transactions-body-cell">Entrada</td>
            <td className="transactions-body-cell">
              <button className="edit-button">Editar</button>
              <button className="delete-button">Excluir</button>
            </td>
          </tr>
        </tbody>
      </table>
  )
}



