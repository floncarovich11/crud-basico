import { register } from '../api/authApi.js';

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('cadastroForm');
    const nomeInput = document.getElementById('nome');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const senha = senhaInput.value.trim();

        try {
            if (!nome || !email || !senha) {
                alert('Todos os campos são obrigatórios');
                return;
            }

            // Log para debug
            console.log('Enviando para registro:', { nome, email, senha });

            const response = await register({ nome, email, senha });

            if (response.data) {
                alert('Usuário registrado com sucesso');
                window.location.href = '../login/login.html'; // Caminho correto para login.html
            } else {
                alert('Erro ao registrar usuário', response.message);
            }
        } catch (error) {
            console.error('Erro ao registrar usuário:', error);
            alert('Erro ao registrar usuário. Tente novamente mais tarde.');
        }
    });
});
