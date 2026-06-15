# Barber Shop UI

Frontend Angular para consumir a Barber Shop API. A aplicação permite cadastro, listagem, edição e exclusão de clientes, cadastro e gerenciamento de serviços, além de criação e controle de agendamentos.

## Tecnologias

- Angular
- TypeScript
- Angular Router
- Angular HttpClient
- Reactive Forms
- Angular Material
- SCSS

## Funcionalidades

- Dashboard com totais de clientes, serviços e agendamentos.
- Listagem dos próximos agendamentos.
- CRUD de clientes com validação de campos obrigatórios e email.
- CRUD de serviços com preço em reais, duração em minutos e ativação/desativação.
- Criação, listagem, filtro por data, cancelamento e conclusão de agendamentos.
- Mensagens de sucesso e erro com `MatSnackBar`.
- Confirmação antes de excluir registros com `MatDialog`.
- Layout responsivo com navegação principal.

## Estrutura de pastas

```text
src/app
├── core
│   ├── models
│   │   ├── barber-service.model.ts
│   │   ├── client.model.ts
│   │   └── schedule.model.ts
│   └── services
│       ├── barber-service.service.ts
│       ├── client.service.ts
│       └── schedule.service.ts
├── pages
│   ├── clients
│   ├── home
│   ├── schedules
│   └── services
├── shared
│   └── components
│       ├── confirm-dialog
│       ├── footer
│       └── header
├── app-routing.module.ts
└── app.module.ts
```

## Como instalar dependências

```bash
npm install
```

## Como rodar o frontend

```bash
ng serve -o
```

A aplicação será aberta em `http://localhost:4200`.

## Como gerar build

```bash
ng build
```

## Como configurar URL da API

A URL base da API fica em `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080',
};
```

Altere `apiUrl` caso o backend esteja rodando em outra porta ou host.

## Endpoints consumidos

Clientes:

- `GET /clients`
- `POST /clients`
- `GET /clients/{id}`
- `PUT /clients/{id}`
- `DELETE /clients/{id}`

Serviços:

- `GET /services`
- `POST /services`
- `PUT /services/{id}`
- `PATCH /services/{id}/activate`
- `PATCH /services/{id}/deactivate`
- `DELETE /services/{id}`

Agendamentos:

- `GET /schedules`
- `POST /schedules`
- `GET /schedules/{id}`
- `GET /schedules/by-date?date=YYYY-MM-DD`
- `PATCH /schedules/{id}/complete`
- `PATCH /schedules/{id}/cancel`
- `DELETE /schedules/{id}`

## Prints

Adicione aqui imagens da aplicação:

- Dashboard
- Clientes
- Serviços
- Agendamentos

## Backend

Link do backend: informe aqui o repositório ou URL da Barber Shop API.

## Autor

Lailton Junior
