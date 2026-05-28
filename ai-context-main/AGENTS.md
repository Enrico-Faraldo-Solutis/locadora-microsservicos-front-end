# AGENTS.md - React Locadora Project Guide

## Project Overview

This is a **React frontend project** that serves as the user interface for the Locadora Microservices car rental system. The project implements a distributed architecture where the React frontend communicates with multiple Spring Boot microservices through an API Gateway.

For React development best practices and documentation, refer to: **https://react.dev/learn**

## Project Demands (DESAFIO.md)

The project must satisfy three core user stories:

1. **Customer Registration**: Users must register with basic information (name, birth date, CPF, driver's license) with email validation and duplicate prevention.

2. **Vehicle Selection & Browsing**: Customers browse available vehicles with filters (category, accessories), view detailed specifications, select rental dates, and add vehicles to a rental cart with estimated cost calculations.

3. **Rental Confirmation & Payment**: Users review rental details, agree to terms and conditions, enter payment information (simulated), and receive confirmation with invoice details.

## Backend Architecture (BACK-END.md)

The React application interacts with six backend services:

- **cliente-service** (Port 8080): Customer and employee management
- **veiculo-service** (Port 8081): Vehicle catalog, models, manufacturers, accessories
- **locacao-service** (Port 8082): Rentals, shopping carts, payments, insurance policies
- **usuario-service** (Port 8083): User authentication and JWT token generation
- **notificacao-service** (Port 8084): Email notifications via RabbitMQ
- **api-gateway** (Port 8088): Routes requests to microservices with JWT validation

Complete endpoint documentation available in **ENDPOINTS.md**.

## AI Agent Responsibilities

When ordered, the AI agent must:

1. **Implement React Components**: Create pages and components that satisfy DESAFIO.md requirements
2. **API Integration**: Connect React components to backend endpoints via the API Gateway (port 8088)
3. **State Management**: Handle user data, cart state, and rental information
4. **Form Validation**: Implement registration and payment forms with proper validation
5. **Authentication**: Manage JWT tokens from usuario-service for protected routes
6. **Task Execution**: Perform any tasks specified in the specs folder when requested

## Key Integration Points

- **Authentication**: POST `/api/usuario-service/auth/login` and `/api/usuario-service/auth/register`
- **Vehicle Listing**: GET `/api/veiculo-service/carros`
- **Cart Management**: POST/GET `/api/locacao-service/carrinho`
- **Rental Creation**: POST `/api/locacao-service/aluguel`
- **Payment Processing**: POST `/api/locacao-service/pagamento`

All requests route through the API Gateway at `http://localhost:8088/api/{service}/{endpoint}`.

## Development Standards

- Use React functional components with hooks
- Follow React best practices from https://react.dev/learn
- Implement proper error handling and loading states
- Maintain clean component structure and reusability
- Ensure responsive design for all user stories
