import { useState, useEffect } from 'react'
import '../styles/ShoppingCart.css'

/**
 * ShoppingCart Component
 * 
 * Satisfies DESAFIO.md demands:
 * - Display summary of selected vehicles with rental dates and estimated total cost
 * - Allow customers to review cart and make adjustments
 * - Provide option to confirm reservation
 * - Show on-screen confirmation with reservation details
 */
function ShoppingCart() {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [totalCost, setTotalCost] = useState(0)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [confirmationData, setConfirmationData] = useState(null)

  // Fetch cart items from backend
  useEffect(() => {
    fetchCartItems()
  }, [])

  // Calculate total cost whenever cart items change
  useEffect(() => {
    calculateTotalCost()
  }, [cartItems])

  const fetchCartItems = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      
      const response = await fetch('http://localhost:8088/api/locacao-service/carrinho', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      })

      if (!response.ok) {
        throw new Error('Failed to fetch cart items')
      }

      const data = await response.json()
      setCartItems(data.items || [])
      setError(null)
    } catch (err) {
      setError(err.message)
      console.error('Error fetching cart:', err)
    } finally {
      setLoading(false)
    }
  }

  const calculateTotalCost = () => {
    const total = cartItems.reduce((sum, item) => {
      const startDate = new Date(item.data_inicio)
      const endDate = new Date(item.data_fim)
      const days = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24))
      return sum + (item.valor_estimado || 0)
    }, 0)
    setTotalCost(total)
  }

  const handleRemoveItem = async (itemId) => {
    try {
      const token = localStorage.getItem('token')
      
      const response = await fetch(
        `http://localhost:8088/api/locacao-service/carrinho-item/${itemId}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      if (!response.ok) {
        throw new Error('Failed to remove item')
      }

      setCartItems(cartItems.filter(item => item.id !== itemId))
    } catch (err) {
      setError(err.message)
      console.error('Error removing item:', err)
    }
  }

  const handleUpdateItem = async (itemId, updatedData) => {
    try {
      const token = localStorage.getItem('token')
      
      const response = await fetch(
        `http://localhost:8088/api/locacao-service/carrinho-item/${itemId}`,
        {
          method: 'PUT',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(updatedData)
        }
      )

      if (!response.ok) {
        throw new Error('Failed to update item')
      }

      const updatedItem = await response.json()
      setCartItems(cartItems.map(item => 
        item.id === itemId ? updatedItem : item
      ))
    } catch (err) {
      setError(err.message)
      console.error('Error updating item:', err)
    }
  }

  const handleConfirmReservation = async () => {
    try {
      const token = localStorage.getItem('token')
      const userId = localStorage.getItem('userId')

      // Create rental for each cart item
      for (const item of cartItems) {
        const rentalData = {
          pessoa_id: userId,
          carro_id: item.carro_id,
          data_pedido: new Date().toISOString(),
          status: 'CRIADO'
        }

        const response = await fetch(
          'http://localhost:8088/api/locacao-service/aluguel',
          {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(rentalData)
          }
        )

        if (!response.ok) {
          throw new Error('Failed to create rental')
        }
      }

      // Set confirmation data
      setConfirmationData({
        items: cartItems,
        totalCost: totalCost,
        timestamp: new Date().toLocaleString('pt-BR')
      })

      setShowConfirmation(true)
    } catch (err) {
      setError(err.message)
      console.error('Error confirming reservation:', err)
    }
  }

  const handleProceedToPayment = () => {
    // Navigate to payment page
    window.location.href = '/payment'
  }

  const handleContinueShopping = () => {
    window.location.href = '/vehicles'
  }

  if (loading) {
    return (
      <div className="shopping-cart-container">
        <div className="loading">Carregando carrinho...</div>
      </div>
    )
  }

  if (showConfirmation && confirmationData) {
    return (
      <div className="shopping-cart-container">
        <div className="confirmation-modal">
          <div className="confirmation-content">
            <h2>✓ Reserva Confirmada!</h2>
            <p className="confirmation-timestamp">
              Confirmada em: {confirmationData.timestamp}
            </p>

            <div className="confirmation-details">
              <h3>Detalhes da Reserva</h3>
              <div className="confirmation-items">
                {confirmationData.items.map((item) => (
                  <div key={item.id} className="confirmation-item">
                    <div className="item-info">
                      <p><strong>Veículo:</strong> {item.veiculo_nome}</p>
                      <p><strong>Período:</strong> {new Date(item.data_inicio).toLocaleDateString('pt-BR')} a {new Date(item.data_fim).toLocaleDateString('pt-BR')}</p>
                      <p><strong>Valor Estimado:</strong> R$ {item.valor_estimado?.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="confirmation-summary">
                <p className="total-cost">
                  <strong>Valor Total:</strong> R$ {confirmationData.totalCost.toFixed(2)}
                </p>
              </div>

              <div className="confirmation-contact">
                <h4>Informações de Contato</h4>
                <p>Você receberá um email de confirmação com todos os detalhes da sua reserva.</p>
                <p>Para dúvidas, entre em contato conosco através do email: contato@locadora.com.br</p>
              </div>
            </div>

            <div className="confirmation-actions">
              <button 
                className="btn btn-primary"
                onClick={handleProceedToPayment}
              >
                Prosseguir para Pagamento
              </button>
              <button 
                className="btn btn-secondary"
                onClick={handleContinueShopping}
              >
                Continuar Comprando
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="shopping-cart-container">
      <div className="cart-header">
        <h1>Carrinho de Aluguel</h1>
        <p className="cart-subtitle">Revise seus veículos selecionados e confirme sua reserva</p>
      </div>

      {error && (
        <div className="error-message">
          <p>⚠️ {error}</p>
        </div>
      )}

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h2>Seu carrinho está vazio</h2>
          <p>Selecione veículos para começar sua reserva</p>
          <button 
            className="btn btn-primary"
            onClick={handleContinueShopping}
          >
            Voltar para Seleção de Veículos
          </button>
        </div>
      ) : (
        <>
          <div className="cart-items">
            <div className="cart-items-header">
              <h2>Veículos Selecionados ({cartItems.length})</h2>
            </div>

            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img 
                    src={item.veiculo_imagem || '/placeholder-car.png'} 
                    alt={item.veiculo_nome}
                  />
                </div>

                <div className="item-details">
                  <h3>{item.veiculo_nome}</h3>
                  <p className="item-category">{item.categoria}</p>
                  
                  <div className="item-dates">
                    <div className="date-field">
                      <label>Data de Início:</label>
                      <input 
                        type="date"
                        value={item.data_inicio}
                        onChange={(e) => handleUpdateItem(item.id, {
                          ...item,
                          data_inicio: e.target.value
                        })}
                      />
                    </div>
                    <div className="date-field">
                      <label>Data de Término:</label>
                      <input 
                        type="date"
                        value={item.data_fim}
                        onChange={(e) => handleUpdateItem(item.id, {
                          ...item,
                          data_fim: e.target.value
                        })}
                      />
                    </div>
                  </div>

                  {item.acessorios && item.acessorios.length > 0 && (
                    <div className="item-accessories">
                      <p><strong>Acessórios:</strong></p>
                      <ul>
                        {item.acessorios.map((acessorio, idx) => (
                          <li key={idx}>{acessorio}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="item-pricing">
                  <div className="price-info">
                    <p className="daily-price">R$ {item.valor_diaria?.toFixed(2)}/dia</p>
                    <p className="estimated-total">
                      Total: <strong>R$ {item.valor_estimado?.toFixed(2)}</strong>
                    </p>
                  </div>
                  <button 
                    className="btn btn-remove"
                    onClick={() => handleRemoveItem(item.id)}
                  >
                    Remover
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-content">
              <h2>Resumo da Reserva</h2>
              
              <div className="summary-items">
                <div className="summary-row">
                  <span>Subtotal ({cartItems.length} veículo{cartItems.length > 1 ? 's' : ''}):</span>
                  <span>R$ {totalCost.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Taxas e Seguros:</span>
                  <span>A definir no pagamento</span>
                </div>
              </div>

              <div className="summary-total">
                <span>Total Estimado:</span>
                <span className="total-amount">R$ {totalCost.toFixed(2)}</span>
              </div>

              <div className="summary-note">
                <p>💡 O valor final pode variar de acordo com as opções de seguro e acessórios adicionais selecionados no próximo passo.</p>
              </div>
            </div>
          </div>

          <div className="cart-actions">
            <button 
              className="btn btn-secondary"
              onClick={handleContinueShopping}
            >
              Continuar Comprando
            </button>
            <button 
              className="btn btn-primary btn-large"
              onClick={handleConfirmReservation}
            >
              Confirmar Reserva
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default ShoppingCart
