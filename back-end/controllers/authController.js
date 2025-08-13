const db = require('../config/db');

exports.register = async (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ message: 'Todos os campos são obrigatorios' });
    }

    db.query('INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)', 
        [nome, email, senha],
        (err) => {
            if (err) return res.status(500).json({ message: 'Erro ao registrar usuário' });
            res.status(201).json({ message: 'Usuário registrado com sucesso' });
        }
    );
};

exports.login = async (req, res) => {
    const { email, senha } = req.body;

    db.query(
        'SELECT * FROM usuarios WHERE email = ?', [email], (err, results) => {
        if(err || results.lenght === 0) {
            return res.status(401).send({ message: 'Email ou senha inválidos' });
        }
        const usuario = results[0];

        if (usuario.senha !== senha) {
            return res.status(401).send({ message: 'Email ou senha inválidos' });
        }
        res.status(200).json({ 
            message: 'Login realizado com sucesso', 
            usuario: {id:usuario.id, nome: usuario.nome, email: usuario.email}
        });
    });
};