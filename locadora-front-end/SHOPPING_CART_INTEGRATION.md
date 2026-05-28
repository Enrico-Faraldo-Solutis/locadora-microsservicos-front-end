# Shopping Cart Integration Guide

## Overview

This guide explains how to integrate the `ShoppingCart` component into your React application and connect it with the backend services.

## File Structure

```
locadora-front-end/
├── src/
│   ├── pages/
│   │   ├── ShoppingCart.jsx          (Main component)
│   │   └── SHOPPING_CART_README.md   (Component documentation)
│   ├── styles/
│   │   └── ShoppingCart.css          (Component styles)
│   ├── App.jsx
│   └── main.jsx
└── SHOPPING_CART_INTEGRATION.md      (This file)
```

## Step 1: Install Dependencies

Ensure you have React Router installed for navigation:

```bash
npm install react-router-dom
```

## Step 2: Update App.jsx

Add routing to your main App component:

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ShoppingCart from './pages/ShoppingCart'
import VehicleSelection from './pages/VehicleSelection'  // Your vehicle page
import Payment from './pages/Payment'  // Your payment page

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/carrinho" element={<ShoppingCart />} />
        <Route path="/vehicles" element={<VehicleSelection />} />
        <Route path="/payment" element={<Payment />} />
        {/* Other routes */}
      </Routes>
    </Router>
  )
}

export default App
```

## Step 3: Create Navigation Component

Create a navigation component to link to the shopping cart:

```jsx
// src/components/Navigation.jsx
import { Link } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          🚗 Locadora
        </Link>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/vehicles" className="nav-link">
              Veículos
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/carrinho" className="nav-link">
              🛒 Carrinho
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/profile" className="nav-link">
              Minha Conta
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navigation
```

## Step 4: Authentication Setup

Ensure your authentication flow stores the JWT token and user ID:

```jsx
// Example login handler
async function handleLogin(credentials) {
  const response = await fetch('http://localhost:8088/api/usuario-service/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  })

  const data = await response.json()
  
  // Store token and user ID
  localStorage.setItem('token', data.token)
  localStorage.setItem('userId', data.userId)
  
  // Redirect to vehicles page
  window.location.href = '/vehicles'
}
```

## Step 5: Vehicle Selection Integration

When adding items to cart from vehicle selection page:

```jsx
// src/pages/VehicleSelection.jsx
async function handleAddToCart(vehicleId, startDate, endDate) {
  const token = localStorage.getItem('token')
  const userId = localStorage.getItem('userId')

  const response = await fetch('http://localhost:8088/api/locacao-service/carrinho-item', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      carrinho_id: userId,  // Or get actual cart ID
      carro_id: vehicleId,
      data_inicio: startDate,
      data_fim: endDate,
      valor_estimado: calculateEstimatedCost(vehicleId, startDate, endDate)
    })
  })

  if (response.ok) {
    // Redirect to cart
    window.location.href = '/carrinho'
  }
}
```

## Step 6: Payment Page Integration

Create a payment page that receives data from the shopping cart:

```jsx
// src/pages/Payment.jsx
import { useLocation } from 'react-router-dom'

function Payment() {
  const location = useLocation()
  const { cartItems, totalCost } = location.state || {}

  return (
    <div className="payment-container">
      <h1>Pagamento</h1>
      {/* Payment form implementation */}
    </div>
  )
}

export default Payment
```

## Step 7: Environment Configuration

Create a `.env` file for API configuration:

```env
VITE_API_GATEWAY_URL=http://localhost:8088
VITE_API_TIMEOUT=5000
```

Update your API calls to use environment variables:

```jsx
const API_BASE = import.meta.env.VITE_API_GATEWAY_URL || 'http://localhost:8088'

fetch(`${API_BASE}/api/locacao-service/carrinho`, {
  // ... options
})
```

## Step 8: Error Handling Middleware

Create a custom hook for API calls with error handling:

```jsx
// src/hooks/useApi.js
import { useState, useCallback } from 'react'

export function useApi() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const request = useCallback(async (url, options = {}) => {
    setLoading(true)
    setError(null)

    try {
      const token = localStorage.getItem('token')
      const headers = {
        'Content-Type': 'application/json',
        ...options.headers
      }

      if (token) {
        headers['Authorization'] = `Bearer ${token}`
      }

      const response = await fetch(url, {
        ...options,
        headers
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }

      return await response.json()
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { request, loading, error }
}
```

## Step 9: State Management (Optional)

For larger applications, consider using Context API or Redux:

```jsx
// src/context/CartContext.jsx
import { createContext, useState, useCallback } from 'react'

export const CartContext = createContext()

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([])
  const [totalCost, setTotalCost] = useState(0)

  const addItem = useCallback((item) => {
    setCartItems(prev => [...prev, item])
  }, [])

  const removeItem = useCallback((itemId) => {
    setCartItems(prev => prev.filter(item => item.id !== itemId))
  }, [])

  return (
    <CartContext.Provider value={{ cartItems, totalCost, addItem, removeItem }}>
      {children}
    </CartContext.Provider>
  )
}
```

## Step 10: Testing

Create test files for the shopping cart component:

```jsx
// src/pages/__tests__/ShoppingCart.test.jsx
import { render, screen, fireEvent } from '@testing-library/react'
import ShoppingCart from '../ShoppingCart'

describe('ShoppingCart Component', () => {
  test('renders empty cart message when no items', () => {
    render(<ShoppingCart />)
    expect(screen.getByText(/carrinho está vazio/i)).toBeInTheDocument()
  })

  test('displays cart items when available', async () => {
    // Mock API response
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          items: [
            {
              id: 1,
              veiculo_nome: 'Toyota Corolla',
              data_inicio: '2024-01-15',
              data_fim: '2024-01-20',
              valor_estimado: 500
            }
          ]
        })
      })
    )

    render(<ShoppingCart />)
    // Add assertions
  })
})
```

## Backend Requirements

Ensure your backend services are running:

1. **API Gateway** (Port 8088)
   ```bash
   java -jar api-gateway.jar
   ```

2. **Cliente Service** (Port 8080)
   ```bash
   java -jar cliente-service.jar
   ```

3. **Veiculo Service** (Port 8081)
   ```bash
   java -jar veiculo-service.jar
   ```

4. **Locacao Service** (Port 8082)
   ```bash
   java -jar locacao-service.jar
   ```

5. **Usuario Service** (Port 8083)
   ```bash
   java -jar usuario-service.jar
   ```

## Database Setup

Ensure the database is initialized with the schema from `data.sql`:

```bash
mysql -u root -p < ai-context-main/data.sql
```

## Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Troubleshooting

### Issue: Cart items not loading
**Solution**: Check that:
- JWT token is stored in localStorage
- API Gateway is running on port 8088
- Backend services are accessible
- CORS is properly configured

### Issue: API calls failing with 401
**Solution**: 
- Verify token is valid and not expired
- Check token format in Authorization header
- Ensure user is authenticated before accessing cart

### Issue: Styling not applied
**Solution**:
- Verify CSS file is imported in component
- Check CSS file path is correct
- Clear browser cache and rebuild

### Issue: Dates not updating
**Solution**:
- Ensure date format matches backend expectations (YYYY-MM-DD)
- Check that date inputs are properly bound to state
- Verify PUT request is successful

## Performance Optimization

1. **Code Splitting**: Load ShoppingCart lazily
   ```jsx
   const ShoppingCart = lazy(() => import('./pages/ShoppingCart'))
   ```

2. **Memoization**: Prevent unnecessary re-renders
   ```jsx
   const CartItem = memo(({ item, onRemove }) => ...)
   ```

3. **Image Optimization**: Use responsive images
   ```jsx
   <img 
     src={item.veiculo_imagem} 
     alt={item.veiculo_nome}
     loading="lazy"
   />
   ```

## Security Considerations

1. **Token Storage**: Consider using httpOnly cookies instead of localStorage
2. **Input Validation**: Validate all user inputs before sending to API
3. **HTTPS**: Use HTTPS in production
4. **CORS**: Configure CORS properly on backend
5. **Rate Limiting**: Implement rate limiting for API calls

## Support

For issues or questions:
1. Check the SHOPPING_CART_README.md for component documentation
2. Review AGENTS.md for project overview
3. Check BACK-END.md for backend service details
4. Review ENDPOINTS.md for API documentation

## Next Steps

1. Implement VehicleSelection page
2. Implement Payment page
3. Add user profile/account page
4. Implement order history page
5. Add email notifications
6. Implement admin dashboard
