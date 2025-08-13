export const login = async (email, senha) => {
    try {
        return await axios.post('http://localhost:3000/auth/login', { email, senha });
    } catch (err) {
        console.error('Erro ao fazer login:', err);
        throw err;
    }
}

export const register = async ({ nome, email, senha }) => {
    try {
        return await axios.post('http://localhost:3000/auth/register', { nome, email, senha });
    } catch (err) {
        console.error('Erro ao registrar usuário:', err);
        throw err;
    }
}