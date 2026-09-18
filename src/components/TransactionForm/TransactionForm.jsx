import "./TransactionForm.css";

export const TransactionForm = () => {
  return (
    <>
      <form action="">
        <input type="text" placeholder="Descrição" required />
        <input type="number" placeholder="Valor" step="0.01" required />
        <select required>
          <option value="">Selecione</option>
          <option value="entrada">Entrada</option>
          <option value="saida">Saida</option>
        </select>

        <div className="form-actions">
          <button type="submit">Salvar</button>
        </div>
      </form>
    </>
  );
};
