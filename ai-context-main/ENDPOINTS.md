# Complete API Endpoints - Locadora Microservices

## API Gateway (Port 8088)
Gateway that routes requests to all microservices.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/teste` | Health check endpoint to verify gateway is running |
| ANY | `/api/{service}/{path}/**` | Dynamic proxy route that forwards requests to specified microservice (cliente-service, veiculo-service, locacao-service, usuario-service, notificacao-service) |

---

## Authentication Service (Port 8083) - usuario-service
Handles user authentication and JWT token generation.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/auth/register` | Register a new user account and receive JWT token |
| POST | `/auth/login` | Authenticate user with credentials and receive JWT token |

---

## Client Service (Port 8080) - cliente-service
Manages customers and employees.

### Customers/Drivers (Motoristas)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/clientes` | Register a new customer/driver |
| GET | `/clientes/{id}` | Retrieve customer/driver details by ID |

### Employees (Funcionários)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/funcionarios` | Register a new employee |
| GET | `/funcionarios` | List all employees |
| DELETE | `/funcionarios/{id}` | Delete an employee by ID |

---

## Vehicle Service (Port 8081) - veiculo-service
Manages vehicle catalog, models, manufacturers, and accessories.

### Vehicles (Carros)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/carros` | Create/register a new vehicle |
| GET | `/carros` | List all vehicles |
| GET | `/carros/{id}` | Get vehicle details by ID |
| GET | `/caegory}` | Search vehicles by category |
| PUT | `/carros/{id}/reservar` | Reserve a vehicle |
| PUT rros/categoria?categoria={cat| `/carros/{id}/alugar` | Mark vehicle as rented |
| PUT | `/carros/{id}/devolver` | Mark vehicle as returned |

### Vehicle Models (Modelos)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/modelos` | Create a new vehicle model |
| GET | `/modelos` | List all vehicle models |
| GET | `/modelos/{id}` | Get model details by ID |

### Manufacturers (Fabricantes)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/fabricantes` | Register a new manufacturer |
| GET | `/fabricantes` | List all manufacturers |
| GET | `/fabricantes/{id}` | Get manufacturer details by ID |

### Accessories (Acessórios)
| Me` | Athod | Endpoint | Descrdd a new accessory |
| GET | `/acessorios` | List alliption |
|--------|----------|-------------|
| POST | `/acessoriosl)
| Methodaccessory details by ID |

---

## Rental Service (Port 8082) - locacao-service
Handles rental o accessories |
| GET | `/acessorios/{id}` | Get  | Endpoint | Description |
|--------|----------|-------------|
| POST | `/aluguel` | Create a new rental/lease |
| GET |perations, shopping carts, payments, and insurance policies.

### Rentals (Alugue `/aluguel` | List all rentals |
| GET | `/aluguel/{id}` | Get rental details by ID |
| PUT | `/aluguel/{id}/pago` | Mark rental as paid |
| PUT | `/aluguel/{id}/entregue` | Mark rental as delivered to customer |
| PUT | `/aluguel/{id}/devolvido` | Mark rental as returned by customer |

### Shopping Cart (Carrinho)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/carrinho` | Create a new shopping cart |
| GET | `/carrinho` | List all shopping carts |
| GET | `/carrinho/{id}` | Get shopping cart details by ID |

### Cart Items (Carrinho Item)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/carrinho-item` | Add item to cart |
| GET | `/carrinho-item` | List all cart items |
| GET | `/carrinho-item/{id}` | Get cart item details by ID |
| PUT | `/carrinho-item/{id}` | Finalize/complete cart item |

### Payments (Pagamento)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/pagamento` | Create a new payment |
| GET | `/pagamento` | List all payments |
| GET | `/pagamento/{id}` | Get payment details by ID |

### Insurance Policies (Apólice Seguro)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/apolice` | Create a new insurance policy |
| GET | `/apolice` | List all insurance policies |
| GET | `/apolice/{id}` | Get insurance policy details by ID |

---

## Notification Service (Port 8084) - notificacao-service
Handles email notifications (no direct HTTP endpoints exposed; operates via RabbitMQ message queue).

---

## Summary Statistics

- **Total Services**: 6 (5 microservices + 1 API Gateway)
- **Total HTTP Endpoints**: 50+
- **Authentication**: JWT-based via usuario-service
- **Communication**: REST APIs + RabbitMQ for async messaging
- **Primary Operations**: CRUD operations with state management for rentals and vehicles
