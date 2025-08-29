# Express CRUD with MongoDB (In-Memory)

## 🚀 Setup

```bash
npm install
npm run dev
```

## 📌 Endpoints

- `POST /api/items` (title, description, photo)
- `GET /api/items?page=1&limit=10&sort=title:asc&title=abc`
- `GET /api/items/:id`
- `PUT /api/items/:id`
- `DELETE /api/items/:id`

## 📷 Upload de Imagem
Fotos são salvas em `/uploads` e redimensionadas para 500x500 (proporção 1:1).

---
Banco de dados em memória com `mongodb-memory-server` (ideal para desenvolvimento e testes).
