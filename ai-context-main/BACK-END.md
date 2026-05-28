# Locadora Microservices - Project Guide

## Project Overview

**Locadora Microservices** is a distributed car rental system built with Spring Boot microservices architecture. It manages vehicles, clients, rentals, users, and notifications through independent services communicating via RabbitMQ and REST APIs.

### Core Services

| Service | Port | Purpose |
|---------|------|---------|
| **cliente-service** | 8080 | Client/customer management |
| **veiculo-service** | 8081 | Vehicle catalog & inventory |
| **locacao-service** | 8082 | Rental/lease operations |
| **usuario-service** | 8083 | Authentication & JWT tokens |
| **notificacao-service** | 8084 | Email notifications (SendGrid) |
| **api-gateway** | 8088 | API Gateway with JWT validation |

## Prerequisites

- **Java 21** or higher
- **Maven 3.8+**
- **MySQL 8.0+** (database: `locadora`)
- **RabbitMQ 3.12+** (localhost:5672, guest/guest)
- **Redis** (optional, for session management)

## API Documentation

Each service exposes Swagger/OpenAPI documentation:

- **Cliente Service**: http://localhost:8080/swagger-ui.html
- **Veiculo Service**: http://localhost:8081/swagger-ui.html
- **Locacao Service**: http://localhost:8082/swagger-ui.html
- **Usuario Service**: http://localhost:8083/swagger-ui.html
- **Notificacao Service**: http://localhost:8084/swagger-ui.html

## Architecture Details

### Communication Patterns

- **Synchronous**: REST APIs via API Gateway (port 8088)
- **Asynchronous**: RabbitMQ message queues for inter-service events
- **Authentication**: JWT tokens validated by API Gateway

### Key Dependencies

- Spring Boot 4.0.6 (services) / 3.2.5 (gateway)
- Spring Data JPA + Hibernate
- Spring AMQP (RabbitMQ)
- Spring Security + JWT (JJWT 0.11.5)
- SendGrid (email notifications)
- Lombok (code generation)
- MySQL Connector/J

## Development Notes

- **Java Version**: 21
- **Build Tool**: Maven
- **Package Structure**: `com.example.*` and `com.exemplo.*`
- **ORM**: Hibernate with MySQL dialect
- **Session Management**: Redis (optional)
- **API Documentation**: SpringDoc OpenAPI 3.0.2
