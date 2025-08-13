const db = require('./config/db');
const express = require('express');
const app = express();
const cors = require('cors');
const authRoutes = require('./routes/auth');

// Middleware para parse do JSON
app.use(express.json());

// CORS configurado para aceitar localhost e 127.0.0.1
app.use(cors({
    origin: ['http://127.0.0.1:5500', 'http://localhost:5500'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));

// Middleware para logar o corpo das requisições (debug)
app.use((req, res, next) => {
    if (req.method === 'POST') {
        console.log('Body recebido:', req.body);
    }
    next();
});

// Conectar ao banco
db.connect((err) => {
    if (err) throw err;
    console.log('Conectado ao banco com sucesso!');
    app.listen(3000, () => {
        console.log('Servidor rodando na porta 3000');
    });
});

// Rotas
app.use('/auth', authRoutes);
