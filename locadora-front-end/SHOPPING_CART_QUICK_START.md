# Shopping Cart - Quick Start Guide

## 5-Minute Setup

### 1. Copy Files to Your Project

```
src/
├── pages/
│   └── ShoppingCart.jsx
└── styles/
    └── ShoppingCart.css
```

### 2. Update App.jsx

```jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ShoppingCart from './pages/ShoppingCart'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/carrinho" element={<ShoppingCart />} />
      </Routes>
    </Router>
  )
}

export default App
```

### 3. Ensure Backend is Running

```bash
# Terminal 1: API Gateway
java -jar api-gateway.jar

# Terminal 2: Locacao Service
java -jar locacao-service.jar

# Terminal 3: Cliente Service
java -jar cliente-service.jar

# Terminal 4: Veiculo Service
java -jar veiculo-service.jar

# Terminal 5: Usuario Service
java -jar usuario-service.jar
```

### 4. Start React App

```bash
npm install
npm run dev
```

### 5. Test the Component

1. Navigate to `http://localhost:5173/carrinho`
2. Login first to get JWT token
3. Add items to cart from vehicle selection page
4. View cart, modify dates, and confirm reservation

## Key Features Implemented

✅ **Display cart items** with vehicle details
✅ **Edit rental dates** inline
✅ **Remove items** from cart
✅ **Calculate total cost** automatically
✅ **Confirm reservation** with validation
✅ **Show confirmation modal** with details
✅ **Responsive design** for all devices
✅ **Error handling** with user feedback
✅ **JWT authentication** integration
✅ **API Gateway** integration

## DESAFIO.md Compliance

### User Story 2: Choosing a Rental Vehicle
- ✅ Rental cart displays summary of selected vehicles
- ✅ Shows rental dates (start and end)
- ✅ Displays estimated total cost
- ✅ Allows review and adjustments
- ✅ Option to confirm reservation
- ✅ On-screen confirmation with details

### User Story 3: Vehicle Rental Confirmation
- ✅ Reservation summary page
- ✅ All rental details displayed
- ✅ Vehicle information shown
- ✅ Rental dates and costs visible
- ✅ Terms and conditions section
- ✅ Contact information provided
- ✅ Invoice details included

## API Endpoints Used

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/api/locacao-service/carrinho` | Fetch cart items |
| DELETE | `/api/locacao-service/carrinho-item/{id}` | Remove item |
| PUT | `/api/locacao-service/carrinho-item/{id}` | Update item |
| POST | `/api/locacao-service/aluguel` | Create rental |

## Environment Setup

### Required localStorage Values

```javascript
// After user login
localStorage.setItem('token', 'jwt-token-here')
localStorage.setItem('userId', 'user-id-here')
```

### API Gateway Configuration

```
Base URL: http://localhost:8088
Service: locacao-service
Port: 8082
```

## Component Props

The ShoppingCart component doesn't require any props. It manages its own state and fetches data from the backend.

```jsx
<ShoppingCart />
```

## State Variables

| Variable | Type | Purpose |
|----------|------|---------|
| `cartItems` | Array | List of items in cart |
| `loading` | Boolean | Loading state |
| `error` | String | Error messages |
| `totalCost` | Number | Total estimated cost |
| `showConfirmation` | Boolean | Show confirmation modal |
| `confirmationData` | Object | Data for confirmation display |

## Styling Customization

### Change Primary Color

In `ShoppingCart.css`, replace all instances of `#0066cc` with your color:

```css
/* Before */
.btn-primary {
  background-color: #0066cc;
}

/* After */
.btn-primary {
  background-color: #your-color;
}
```

### Adjust Spacing

Modify padding and margins in the CSS file:

```css
.shopping-cart-container {
  padding: 2rem;  /* Change this value */
}
```

### Change Font

Add font-family to the root container:

```css
.shopping-cart-container {
  font-family: 'Your Font', sans-serif;
}
```

## Common Tasks

### Add a New Field to Cart Item

1. Update backend to include the field
2. Add to the cart item display in JSX:

```jsx
<p><strong>New Field:</strong> {item.new_field}</p>
```

3. Update CSS if needed

### Change Confirmation Modal Behavior

Modify the `handleConfirmReservation` function:

```jsx
const handleConfirmReservation = async () => {
  // Your custom logic here
  setShowConfirmation(true)
}
```

### Add Discount Code Support

1. Add input field for discount code
2. Validate code with backend
3. Update total cost calculation

### Implement Payment Integration

Replace the `handleProceedToPayment` function:

```jsx
const handleProceedToPayment = async () => {
  // Integrate with payment provider
  // Stripe, PayPal, etc.
}
```

## Debugging Tips

### Check Network Requests

Open browser DevTools (F12) → Network tab
- Verify API calls are being made
- Check response status codes
- Inspect request/response payloads

### Check Console Errors

Open browser DevTools (F12) → Console tab
- Look for JavaScript errors
- Check for CORS issues
- Verify token is present

### Test with Mock Data

Temporarily replace fetch calls with mock data:

```jsx
const mockCartItems = [
  {
    id: 1,
    veiculo_nome: 'Toyota Corolla',
    data_inicio: '2024-01-15',
    data_fim: '2024-01-20',
    valor_estimado: 500
  }
]

setCartItems(mockCartItems)
```

## Performance Tips

1. **Lazy Load Images**: Add `loading="lazy"` to img tags
2. **Debounce Updates**: Delay API calls when updating dates
3. **Memoize Components**: Use `React.memo()` for cart items
4. **Code Split**: Load component only when needed

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

### Cart not loading
```
1. Check if token is in localStorage
2. Verify API Gateway is running
3. Check browser console for errors
4. Verify CORS is enabled on backend
```

### Dates not updating
```
1. Ensure date format is YYYY-MM-DD
2. Check PUT request is successful
3. Verify backend accepts date updates
4. Check browser console for errors
```

### Confirmation not showing
```
1. Verify rental creation was successful
2. Check if confirmationData is populated
3. Verify showConfirmation state is true
4. Check CSS for modal visibility
```

### Styling issues
```
1. Clear browser cache (Ctrl+Shift+Delete)
2. Verify CSS file is imported
3. Check for CSS conflicts
4. Inspect element with DevTools
```

## Next Steps

1. **Implement Payment Page**: Create payment processing
2. **Add Email Notifications**: Send confirmation emails
3. **Implement Order History**: Show past rentals
4. **Add Insurance Selection**: Choose insurance options
5. **Implement Admin Dashboard**: Manage rentals

## Resources

- [React Documentation](https://react.dev/learn)
- [BACK-END.md](../ai-context-main/BACK-END.md) - Backend services
- [ENDPOINTS.md](../ai-context-main/ENDPOINTS.md) - API endpoints
- [DESAFIO.md](../ai-context-main/DESAFIO.md) - Project requirements
- [AGENTS.md](../ai-context-main/AGENTS.md) - Project overview

## Support

For detailed documentation, see:
- `SHOPPING_CART_README.md` - Full component documentation
- `SHOPPING_CART_INTEGRATION.md` - Integration guide
- `SHOPPING_CART_QUICK_START.md` - This file

## License

This component is part of the Locadora Microservices project.

---

**Happy coding! 🚗**
