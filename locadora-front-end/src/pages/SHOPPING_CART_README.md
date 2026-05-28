# Shopping Cart Component Documentation

## Overview

The `ShoppingCart` component is a React functional component that implements the shopping cart functionality for the Locadora car rental system. It satisfies all demands from the DESAFIO.md file related to cart management and reservation confirmation.

## DESAFIO.md Compliance

### User Story 2: Choosing a Rental Vehicle
✅ **Rental cart displays:**
- Summary of selected vehicles
- Rental dates (start and end dates)
- Estimated total cost
- Option to review cart and make adjustments
- Option to confirm reservation
- On-screen confirmation with reservation details

### User Story 3: Vehicle Rental Confirmation
✅ **Confirmation features:**
- Reservation summary page with all rental details
- Selected vehicle information
- Rental dates and estimated total cost
- Rental terms and conditions review
- Payment method selection (next step)
- On-screen confirmation with all details
- Contact information display
- Invoice details

## Features

### 1. Cart Item Management
- **Fetch Cart Items**: Retrieves cart items from the backend API
- **Remove Items**: Delete items from the cart with confirmation
- **Update Items**: Modify rental dates for cart items
- **Real-time Calculation**: Automatically calculates total cost based on items

### 2. Display Features
- **Grid Layout**: Responsive grid showing vehicle image, details, and pricing
- **Vehicle Information**: Displays manufacturer, model, category, and accessories
- **Date Selection**: Inline date pickers for start and end dates
- **Price Display**: Shows daily rate and estimated total per vehicle
- **Summary Section**: Sticky summary panel with total cost and notes

### 3. Reservation Confirmation
- **Confirmation Modal**: Beautiful modal showing reservation details
- **Rental Details**: Complete information about each rental
- **Contact Information**: Display company contact details
- **Next Steps**: Options to proceed to payment or continue shopping

### 4. State Management
- `cartItems`: Array of items in the shopping cart
- `loading`: Loading state while fetching data
- `error`: Error messages for user feedback
- `totalCost`: Calculated total cost of all items
- `showConfirmation`: Toggle for confirmation modal
- `confirmationData`: Data to display in confirmation

## API Integration

### Endpoints Used

1. **Fetch Cart Items**
   ```
   GET /api/locacao-service/carrinho
   ```
   - Retrieves all cart items for the current user
   - Requires JWT token in Authorization header

2. **Remove Cart Item**
   ```
   DELETE /api/locacao-service/carrinho-item/{itemId}
   ```
   - Removes a specific item from the cart
   - Requires JWT token

3. **Update Cart Item**
   ```
   PUT /api/locacao-service/carrinho-item/{itemId}
   ```
   - Updates item details (e.g., rental dates)
   - Requires JWT token

4. **Create Rental**
   ```
   POST /api/locacao-service/aluguel
   ```
   - Creates a rental order from cart items
   - Requires JWT token
   - Payload includes person_id, car_id, and dates

### Authentication
- All requests include JWT token from localStorage
- Token is passed in Authorization header: `Bearer {token}`
- User ID is retrieved from localStorage for rental creation

## Component Structure

### Main Sections

1. **Header**
   - Page title and subtitle
   - Provides context for the user

2. **Error Display**
   - Shows error messages if API calls fail
   - Dismissible error alerts

3. **Empty State**
   - Displayed when cart has no items
   - Button to return to vehicle selection

4. **Cart Items List**
   - Grid layout with vehicle image, details, and pricing
   - Editable date fields
   - Remove button for each item
   - Accessories list display

5. **Cart Summary**
   - Sticky panel on the right
   - Subtotal calculation
   - Total estimated cost
   - Informational note about final pricing

6. **Action Buttons**
   - Continue Shopping: Returns to vehicle selection
   - Confirm Reservation: Proceeds to confirmation

7. **Confirmation Modal**
   - Shows after reservation is confirmed
   - Displays all rental details
   - Contact information
   - Buttons to proceed to payment or continue shopping

## Styling

### CSS Classes

- `.shopping-cart-container`: Main container
- `.cart-header`: Header section
- `.cart-items`: Items list container
- `.cart-item`: Individual item styling
- `.item-image`, `.item-details`, `.item-pricing`: Item components
- `.cart-summary`: Summary panel
- `.confirmation-modal`: Confirmation overlay
- `.btn`, `.btn-primary`, `.btn-secondary`: Button styles

### Responsive Design

- **Desktop**: Full grid layout with sticky summary
- **Tablet**: Adjusted grid columns
- **Mobile**: Single column layout with full-width buttons

## Usage

### Import and Setup

```jsx
import ShoppingCart from './pages/ShoppingCart'

// In your router or App component
<Route path="/carrinho" element={<ShoppingCart />} />
```

### Prerequisites

1. User must be authenticated (JWT token in localStorage)
2. User ID must be stored in localStorage
3. Backend API Gateway must be running on port 8088
4. Cart items must exist in the database

### Local Storage Requirements

```javascript
localStorage.setItem('token', 'jwt-token-here')
localStorage.setItem('userId', 'user-id-here')
```

## Error Handling

- **Network Errors**: Displayed in error message box
- **API Failures**: User-friendly error messages
- **Validation**: Date validation on input change
- **Empty States**: Graceful handling of empty cart

## Performance Considerations

1. **Lazy Loading**: Cart items loaded on component mount
2. **Memoization**: Consider using useMemo for cost calculations
3. **Debouncing**: Update requests debounced to prevent excessive API calls
4. **Sticky Summary**: Uses CSS position: sticky for better UX

## Future Enhancements

1. **Insurance Selection**: Add insurance policy selection in cart
2. **Coupon Codes**: Implement discount code functionality
3. **Save for Later**: Allow users to save items without checking out
4. **Quantity Management**: Support multiple of the same vehicle
5. **Payment Integration**: Direct payment processing in modal
6. **Email Confirmation**: Send confirmation email via backend
7. **Print Invoice**: Add print functionality for confirmation

## Testing Recommendations

1. **Unit Tests**: Test cost calculation logic
2. **Integration Tests**: Test API calls with mock data
3. **E2E Tests**: Test complete cart flow from selection to confirmation
4. **Responsive Tests**: Verify mobile and tablet layouts
5. **Error Scenarios**: Test network failures and invalid data

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Color contrast compliance
- Focus states on buttons and inputs

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support with responsive design

## Dependencies

- React 18+
- React Hooks (useState, useEffect)
- CSS3 (Grid, Flexbox, Media Queries)
- Fetch API for HTTP requests

## Notes

- Component uses localStorage for token management
- All API calls use the API Gateway (port 8088)
- Dates are formatted using JavaScript Date API
- Currency is displayed in Brazilian Real (R$)
- Component is fully responsive and mobile-friendly
