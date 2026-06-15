# Barber Shop API

API REST para gerenciamento de clientes, servicos e agendamentos de uma barbearia.

## Tecnologias

- Java 17
- Spring Boot 3
- Gradle Kotlin DSL
- Spring Web
- Spring Data JPA
- PostgreSQL Driver
- Flyway
- Bean Validation
- Lombok
- MapStruct
- Springdoc OpenAPI / Swagger
- Docker Compose

## Funcionalidades

- CRUD de clientes.
- CRUD de servicos da barbearia.
- Ativacao e desativacao de servicos.
- Criacao e consulta de agendamentos.
- Consulta de agendamentos por cliente.
- Consulta de agendamentos por data.
- Conclusao e cancelamento de agendamentos.
- Validacoes de entrada com Bean Validation.
- Tratamento global de erros.
- Migrations de banco com Flyway.
- Documentacao Swagger/OpenAPI.

## Regras de negocio

- Nao permite agendamento em data ou hora passada.
- Nao permite dois agendamentos no mesmo horario.
- Todo agendamento novo inicia com status `SCHEDULED`.
- Cliente deve possuir email unico.
- Servico deve possuir preco maior que zero e duracao positiva.
- Agendamento cancelado nao pode ser concluido.
- Agendamento concluido nao pode ser cancelado.
- Servico inativo nao pode ser agendado.

## Endpoints

### Clientes

| Metodo | Endpoint | Descricao |
| --- | --- | --- |
| POST | `/clients` | Cadastra cliente |
| GET | `/clients` | Lista clientes |
| GET | `/clients/{id}` | Busca cliente por ID |
| PUT | `/clients/{id}` | Atualiza cliente |
| DELETE | `/clients/{id}` | Remove cliente |

### Servicos

| Metodo | Endpoint | Descricao |
| --- | --- | --- |
| POST | `/services` | Cadastra servico |
| GET | `/services` | Lista servicos |
| GET | `/services/{id}` | Busca servico por ID |
| PUT | `/services/{id}` | Atualiza servico |
| PATCH | `/services/{id}/activate` | Ativa servico |
| PATCH | `/services/{id}/deactivate` | Desativa servico |
| DELETE | `/services/{id}` | Remove servico |

### Agendamentos

| Metodo | Endpoint | Descricao |
| --- | --- | --- |
| POST | `/schedules` | Cria agendamento |
| GET | `/schedules` | Lista agendamentos |
| GET | `/schedules/{id}` | Busca agendamento por ID |
| GET | `/schedules/by-client/{clientId}` | Lista agendamentos por cliente |
| GET | `/schedules/by-date?date=YYYY-MM-DD` | Lista agendamentos por data |
| PATCH | `/schedules/{id}/complete` | Conclui agendamento |
| PATCH | `/schedules/{id}/cancel` | Cancela agendamento |
| DELETE | `/schedules/{id}` | Remove agendamento |

## Modelo de banco

### clients

- `id`: chave primaria
- `name`: nome do cliente
- `email`: email unico
- `phone`: telefone
- `created_at`: data de criacao

### barber_services

- `id`: chave primaria
- `name`: nome do servico
- `description`: descricao
- `price`: preco
- `duration_minutes`: duracao em minutos
- `active`: indica se o servico esta ativo

### schedules

- `id`: chave primaria
- `client_id`: chave estrangeira para `clients`
- `barber_service_id`: chave estrangeira para `barber_services`
- `scheduled_at`: data e hora do agendamento, com restricao unica
- `status`: `SCHEDULED`, `COMPLETED` ou `CANCELED`
- `notes`: observacoes
- `created_at`: data de criacao

## Como subir o PostgreSQL com Docker

Na raiz do projeto:

```bash
docker compose up -d
```

Configuracao criada pelo `docker-compose.yml`:

- Database: `barber_shop`
- User: `postgres`
- Password: `postgres`
- Porta: `5432`

## Como executar o backend

Use variaveis de ambiente para ambientes reais. Os valores abaixo sao apenas padroes locais de desenvolvimento.

Windows:

```powershell
.\gradlew.bat bootRun
```

Linux/macOS:

```bash
./gradlew bootRun
```

Variaveis suportadas:

```bash
PORT=8080
DATABASE_URL=jdbc:postgresql://localhost:5432/barber_shop
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
```

## Swagger

Com a aplicacao em execucao, acesse:

```text
http://localhost:8080/swagger-ui.html
```

## Exemplos para testar endpoints

Criar cliente:

```bash
curl -X POST http://localhost:8080/clients \
  -H "Content-Type: application/json" \
  -d '{"name":"Joao Silva","email":"joao@email.com","phone":"11999999999"}'
```

Criar servico:

```bash
curl -X POST http://localhost:8080/services \
  -H "Content-Type: application/json" \
  -d '{"name":"Corte masculino","description":"Corte tradicional","price":40.00,"durationMinutes":30,"active":true}'
```

Criar agendamento:

```bash
curl -X POST http://localhost:8080/schedules \
  -H "Content-Type: application/json" \
  -d '{"clientId":1,"barberServiceId":1,"scheduledAt":"2026-06-15T10:00:00","notes":"Cliente prefere maquina 2"}'
```

Buscar agendamentos por data:

```bash
curl "http://localhost:8080/schedules/by-date?date=2026-06-15"
```

Concluir agendamento:

```bash
curl -X PATCH http://localhost:8080/schedules/1/complete
```

Cancelar agendamento:

```bash
curl -X PATCH http://localhost:8080/schedules/1/cancel
```

## Melhorias implementadas

- Separacao em camadas: controller, service, repository, mapper, dto, entity e exception.
- Controllers sem regra de negocio.
- `ResponseEntity` em todos os endpoints.
- DTOs de entrada com `@Valid`.
- Mapeamento com MapStruct.
- Flyway com migrations versionadas.
- Constraints de banco para email unico, horario unico, status valido, preco positivo e duracao positiva.
- Tratamento padronizado para erros 400, 404 e 500.
- Configuracao por variaveis de ambiente para evitar senha fixa em producao.

## Estrutura de arquivos

```text
barber-shop-api/
  build.gradle.kts
  settings.gradle.kts
  gradlew
  gradlew.bat
  docker-compose.yml
  src/main/java/com/lailton/barbershop/
    config/
    controller/
    dto/
    entity/
    exception/
    mapper/
    repository/
    service/
  src/main/resources/
    application.properties
    db/migration/
```

## Autor

Lailton Junior
