# Barber Shop API

Repositorio com um backend completo para gerenciamento de agendamentos de barbearia.

O projeto principal esta no diretorio [`barber-shop-api`](./barber-shop-api).

## Sobre o projeto

A Barber Shop API e uma API REST desenvolvida com Java 17 e Spring Boot 3 para controlar:

- Clientes da barbearia.
- Servicos oferecidos.
- Agendamentos de clientes.
- Status de agendamentos.
- Ativacao e desativacao de servicos.

## Tecnologias

- Java 17
- Spring Boot 3
- Gradle Kotlin DSL
- Spring Web
- Spring Data JPA
- PostgreSQL
- Flyway
- Bean Validation
- Lombok
- MapStruct
- Springdoc OpenAPI / Swagger
- Docker Compose

## Estrutura

```text
.
├── README.md
└── barber-shop-api/
    ├── build.gradle.kts
    ├── docker-compose.yml
    ├── README.md
    ├── src/main/java/com/lailton/barbershop/
    │   ├── config/
    │   ├── controller/
    │   ├── dto/
    │   ├── entity/
    │   ├── exception/
    │   ├── mapper/
    │   ├── repository/
    │   └── service/
    └── src/main/resources/db/migration/
```

## Como executar

Entre no diretorio da API:

```bash
cd barber-shop-api
```

Suba o PostgreSQL:

```bash
docker compose up -d
```

Execute a aplicacao:

```bash
./gradlew bootRun
```

No Windows:

```powershell
.\gradlew.bat bootRun
```

## Swagger

Com a aplicacao em execucao:

```text
http://localhost:8080/swagger-ui.html
```

## Endpoints principais

- `POST /clients`
- `GET /clients`
- `GET /clients/{id}`
- `PUT /clients/{id}`
- `DELETE /clients/{id}`
- `POST /services`
- `GET /services`
- `PATCH /services/{id}/activate`
- `PATCH /services/{id}/deactivate`
- `POST /schedules`
- `GET /schedules`
- `GET /schedules/by-client/{clientId}`
- `GET /schedules/by-date?date=YYYY-MM-DD`
- `PATCH /schedules/{id}/complete`
- `PATCH /schedules/{id}/cancel`

## Documentacao detalhada

A documentacao completa, incluindo modelo de banco, migrations, exemplos `curl` e regras de negocio, esta em:

[`barber-shop-api/README.md`](./barber-shop-api/README.md)

## Autor

Lailton Junior
