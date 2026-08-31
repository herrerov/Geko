const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Base de datos en memoria
let products = [
    { id: '1', name: 'Laptop', price: 999.99, stock: 10 },
    { id: '2', name: 'Mouse', price: 29.99, stock: 50 },
    { id: '3', name: 'Teclado', price: 79.99, stock: 30 },
    { id: '4', name: 'Monitor', price: 299.99, stock: 15 },
    { id: '5', name: 'Auriculares', price: 59.99, stock: 40 }
];

let orders = [];

// Obtener todos los productos
app.get('/api/products', (req, res) => {
    res.json(products);
});

// Obtener un producto por ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    res.json(product);
});

// Crear un nuevo producto
app.post('/api/products', (req, res) => {
    const { name, price, stock } = req.body;
    
    if (!name || !price || stock === undefined) {
        return res.status(400).json({ error: 'Nombre, precio y stock son requeridos' });
    }
    
    const newProduct = {
        id: uuidv4(),
        name,
        price: parseFloat(price),
        stock: parseInt(stock)
    };
    
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// Actualizar un producto
app.put('/api/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id === req.params.id);
    
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    const { name, price, stock } = req.body;
    
    if (name) products[productIndex].name = name;
    if (price !== undefined) products[productIndex].price = parseFloat(price);
    if (stock !== undefined) products[productIndex].stock = parseInt(stock);
    
    res.json(products[productIndex]);
});

// Eliminar un producto
app.delete('/api/products/:id', (req, res) => {
    const productIndex = products.findIndex(p => p.id === req.params.id);
    
    if (productIndex === -1) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    products.splice(productIndex, 1);
    res.json({ message: 'Producto eliminado correctamente' });
});

// Crear una orden de compra
app.post('/api/orders', (req, res) => {
    const { customerId, items } = req.body;
    
    if (!customerId || !items || !Array.isArray(items)) {
        return res.status(400).json({ error: 'ID de cliente y lista de items son requeridos' });
    }
    
    let total = 0;
    const orderItems = [];
    
    for (const item of items) {
        const product = products.find(p => p.id === item.productId);
        
        if (!product) {
            return res.status(404).json({ error: `Producto ${item.productId} no encontrado` });
        }
        
        if (product.stock < item.quantity) {
            return res.status(400).json({ error: `Stock insuficiente para ${product.name}` });
        }
        
        // Reducir el stock
        product.stock -= item.quantity;
        
        const itemTotal = product.price * item.quantity;
        total += itemTotal;
        
        orderItems.push({
            productId: product.id,
            productName: product.name,
            quantity: item.quantity,
            unitPrice: product.price,
            total: itemTotal
        });
    }
    
    const newOrder = {
        id: uuidv4(),
        customerId,
        items: orderItems,
        total,
        status: 'completed',
        createdAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    res.status(201).json(newOrder);
});

// Obtener todas las órdenes
app.get('/api/orders', (req, res) => {
    res.json(orders);
});

// Obtener una orden por ID
app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === req.params.id);
    
    if (!order) {
        return res.status(404).json({ error: 'Orden no encontrada' });
    }
    
    res.json(order);
});

// Obtener órdenes por cliente
app.get('/api/customers/:customerId/orders', (req, res) => {
    const customerOrders = orders.filter(o => o.customerId === req.params.customerId);
    res.json(customerOrders);
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor de compras corriendo en http://localhost:${PORT}`);
    console.log('\nEndpoints disponibles:');
    console.log('GET    /api/products           - Listar todos los productos');
    console.log('GET    /api/products/:id       - Obtener producto por ID');
    console.log('POST   /api/products           - Crear nuevo producto');
    console.log('PUT    /api/products/:id       - Actualizar producto');
    console.log('DELETE /api/products/:id       - Eliminar producto');
    console.log('POST   /api/orders             - Crear orden de compra');
    console.log('GET    /api/orders             - Listar todas las órdenes');
    console.log('GET    /api/orders/:id         - Obtener orden por ID');
    console.log('GET    /api/customers/:id/orders - Órdenes por cliente');
});
