# Sistema de Compras con Node.js

Un sistema de compras (e-commerce) básico desarrollado con Node.js y Express.

## Características

- **Gestión de Productos**: CRUD completo para productos
- **Gestión de Órdenes**: Crear y consultar órdenes de compra
- **Control de Stock**: Validación automática de stock disponible
- **API RESTful**: Endpoints claros y organizados

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

El servidor se ejecutará en `http://localhost:3000`

## Endpoints Disponibles

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/products` | Listar todos los productos |
| GET | `/api/products/:id` | Obtener producto por ID |
| POST | `/api/products` | Crear nuevo producto |
| PUT | `/api/products/:id` | Actualizar producto |
| DELETE | `/api/products/:id` | Eliminar producto |

### Órdenes

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/orders` | Crear orden de compra |
| GET | `/api/orders` | Listar todas las órdenes |
| GET | `/api/orders/:id` | Obtener orden por ID |
| GET | `/api/customers/:customerId/orders` | Órdenes por cliente |

## Ejemplos de Uso

### Listar productos
```bash
curl http://localhost:3000/api/products
```

### Crear una orden de compra
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "cliente123",
    "items": [
      {"productId": "1", "quantity": 2},
      {"productId": "2", "quantity": 1}
    ]
  }'
```

### Crear un nuevo producto
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Webcam HD",
    "price": 89.99,
    "stock": 25
  }'
```

### Actualizar un producto
```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{
    "price": 949.99,
    "stock": 15
  }'
```

### Eliminar un producto
```bash
curl -X DELETE http://localhost:3000/api/products/:id
```

## Estructura de Datos

### Producto
```json
{
  "id": "uuid",
  "name": "Nombre del producto",
  "price": 99.99,
  "stock": 10
}
```

### Orden
```json
{
  "id": "uuid",
  "customerId": "cliente123",
  "items": [
    {
      "productId": "1",
      "productName": "Laptop",
      "quantity": 2,
      "unitPrice": 999.99,
      "total": 1999.98
    }
  ],
  "total": 1999.98,
  "status": "completed",
  "createdAt": "2026-08-31T17:29:55.772Z"
}
```

## Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **body-parser** - Parseo de JSON
- **cors** - Soporte CORS
- **uuid** - Generación de IDs únicos

## Notas

- Este sistema utiliza una base de datos en memoria (arrays)
- Los datos se pierden al reiniciar el servidor
- Para producción, se recomienda usar una base de datos real (MongoDB, PostgreSQL, etc.)
