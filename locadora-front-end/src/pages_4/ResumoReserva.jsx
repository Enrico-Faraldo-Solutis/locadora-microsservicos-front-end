import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function ResumoReserva() {
  const navigate = useNavigate();
  const [termosAceitos, setTermosAceitos] = useState(false);
  const [carregando, setCarregando] = useState(false);

  // Ajustado para refletir os dados que o AluguelRequestDto realmente precisa
  const dadosReserva = {
    pessoaId: 7,       // Equivalente ao id do Cliente
    carroId: 1,       // ID do veículo que está sendo alugado
    apoliceId: 1,      // ID da apólice de seguro selecionada
    filmeTitulo: "Inception (A Origem)", // Mantido apenas para exibição no HTML
    clienteNome: "João Silva",           // Mantido apenas para exibição no HTML
    valorTotal: 45.90
  };

  const handleFinalizarAluguel = async () => {
    if (!termosAceitos) {
      alert("Você precisa aceitar os termos e condições para prosseguir.");
      return;
    }

    setCarregando(true);

    try {
      // 1. Envia a requisição exatamente no formato do seu AluguelRequestDto
      const responseAluguel = await fetch("http://localhost:8082/aluguel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pessoaId: dadosReserva.pessoaId,   // 🌟 Enviando campos corretos conforme o Java
          carroId: dadosReserva.carroId,     // 🌟 Enviando campos corretos conforme o Java
          apoliceId: dadosReserva.apoliceId   // 🌟 Enviando campos corretos conforme o Java
        })
      });

      if (!responseAluguel.ok) throw new Error("Erro ao criar aluguel no servidor");
      const aluguelCriado = await responseAluguel.json(); 

      // 2. Executa a rota de pagamento simulada (/aluguel/{id}/pago)
      const responsePagamento = await fetch(`http://localhost:8082/aluguel/${aluguelCriado.id}/pago`, {
        method: "PUT"
      });

      if (!responsePagamento.ok) throw new Error("Erro ao processar pagamento");
      const aluguelPago = await responsePagamento.json(); 

      // 3. Redireciona com os dados reais mapeados pelo AluguelResponseDto
      navigate("/confirmacao", { state: { recibo: aluguelPago } });

    } catch (error) {
      console.error(error);
      alert("Ocorreu um erro interno no servidor ao processar o aluguel.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h2>📋 Resumo da sua Reserva</h2>
      
      <div style={{ border: "1px solid #ddd", padding: "15px", borderRadius: "8px", background: "#f9f9f9" }}>
        <p><strong>Cliente:</strong> {dadosReserva.clienteNome}</p>
        <p><strong>Filme/Item selecionado:</strong> {dadosReserva.filmeTitulo}</p>
        <p><strong>Valor do Aluguel + Seguro:</strong> R$ {dadosReserva.valorTotal.toFixed(2)}</p>
      </div>

      <div style={{ margin: "20px 0" }}>
        <h3>📜 Termos e Condições</h3>
        <div style={{ height: "100px", overflowY: "scroll", border: "1px solid #ccc", padding: "10px", fontSize: "14px" }}>
          Ao alugar este item, você se compromete a devolvê-lo dentro do prazo estipulado sob pena de multa diária. O seguro contratado cobre danos físicos parciais conforme a apólice vigente.
        </div>
        <label style={{ display: "block", marginTop: "10px", cursor: "pointer" }}>
          <input 
            type="checkbox" 
            checked={termosAceitos} 
            onChange={(e) => setTermosAceitos(e.target.checked)} 
          /> Li e aceito os termos de locação.
        </label>
      </div>

      <button 
        onClick={handleFinalizarAluguel}
        disabled={carregando}
        style={{
          width: "100%",
          padding: "12px",
          background: termosAceitos ? "#28a745" : "#6c757d",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: termosAceitos ? "pointer" : "not-allowed",
          fontSize: "16px"
        }}
      >
        {carregando ? "Processando Aluguel..." : "Confirmar e Pagar (Simulado)"}
      </button>
    </div>
  );
}