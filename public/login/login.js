import { login } from '../api/authApi.js';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');

    form.addEventListener('submit', async function (event) {
        event.preventDefault();

        const email = emailInput.value.trim();
        const senha = senhaInput.value.trim();

        try {
            if (!email || !senha) {
                alert('Todos os campos são obrigatórios');
                return;
            }

            const response = await login(email, senha);
            const data = response.data;

            if (!data || !data.usuario || !data.usuario.id) {
                alert('Erro ao fazer login. Usuário não encontrado.');
                return;
            }

            localStorage.setItem('usuarioId', data.usuario.id);

            alert(data.message);
            window.location.href = './home.html';
        } catch (error) {
            console.error('Erro ao fazer login:', error);
            // Mostra mensagem do backend, se existir
            if (error.response && error.response.data && error.response.data.message) {
                alert('Erro ao fazer login: ' + error.response.data.message);
            } else {
                alert('Erro ao fazer login. Tente novamente mais tarde.');
            }
        }
    });
});