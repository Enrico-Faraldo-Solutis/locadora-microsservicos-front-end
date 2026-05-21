import { useLocation, useNavigate } from "react-router-dom";

export default function ConfirmacaoAluguel() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Captura os dados enviados pelo navigate da página anterior
  const recibo = location.state?.recibo;

  // Se tentarem acessar a URL /confirmacao direto sem ter feito checkout, barra e volta
  if (!recibo) {
    return (
      <div style={{ padding: "20px", textAlign: "center" }}>
        <p>Nenhum comprovante pendente encontrado.</p>
        <button onClick={() => navigate("/")}>Ir para Checkout</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <div style={{ textAlign: "center", color: "#28a745", marginBottom: "30px" }}>
        <span style={{ fontSize: "50px" }}>✅</span>
        <h2>Aluguel Confirmado!</h2>
        <p>A transação foi registrada no sistema com sucesso.</p>
      </div>

      <div style={{ border: "2px dashed #28a745", padding: "20px", borderRadius: "8px", background: "#fff" }} className="recibo-impressao">
        <h4 style={{ marginTop: 0, textAlign: "center", borderBottom: "1px solid #eee", paddingBottom: "10px" }}>
          COMPROVANTE DE LOCAÇÃO
        </h4>
        
        {/* Mostra o ID real gerado pela sua entidade do banco de dados */}
        <p><strong>Código do Aluguel (ID):</strong> # {recibo.id}</p>
        <p><strong>Status atual no Sistema:</strong> <span style={{ color: "green", fontWeight: "bold" }}>PAGO</span></p>
        
        <p style={{ fontSize: "14px", color: "#666", marginTop: "20px" }}>
          * Apresente este código na recepção ou utilize seu painel para acessar o conteúdo digital contratado.
        </p>
      </div>

      <div style={{ marginTop: "30px", display: "flex", gap: "10px" }} className="esconder-na-impressao">
        <button 
          onClick={() => window.print()}
          style={{ padding: "10px 20px", background: "#007bff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", flex: 1 }}
        >
          🖨️ Imprimir Recibo / Salvar PDF
        </button>
        <button 
          onClick={() => navigate("/")}
          style={{ padding: "10px 20px", background: "#6c757d", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          Voltar ao Início
        </button>
      </div>

      <style>{`
        @media print {
          .esconder-na-impressao { display: none !important; }
          body { background: white; color: black; }
        }
      `}</style>
    </div>
  );
}