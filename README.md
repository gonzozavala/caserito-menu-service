# Caserito Menu Service

REST API service responsible for serving the menu data for CaseritoApp.

## Technologies
- Node.js
- Express.js
- Helmet (Security)
- Morgan and Chalk (Logging)

## Available Endpoints

| Method | Endpoint                  | Description                    |
|--------|---------------------------|--------------------------------|
| GET    | `/`                       | Service status                 |
| GET    | `/health`                 | Health check                   |
| GET    | `/menu`                   | Get full menu                  |
| GET    | `/menu?type=EMPANADA`     | Filter by type                 |


### Development
```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Production mode
npm start
```
