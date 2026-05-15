const API_URL = 'http://localhost:3000';

const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
if (loginForm) {
    if (localStorage.getItem('jwt-token')) {
        window.location.href = 'index.html';
    }

    loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.auth) {
            localStorage.setItem('jwt-token', data.token);
            window.location.href = 'aluno.html';
        } else {
            loginMessage.textContent = data.message || 'Login falhou!';
        }
    } catch (error) {
        console.error('Erro no login:', error);
        loginMessage.textContent = 'Erro ao conectar ao servidor.';
    }
    });
}

if (window.location.pathname.endsWith('aluno.html') || window.location.pathname.endsWith('/aluno.html')) {
    const token = localStorage.getItem('jwt-token');
    if (!token) {
        location.href = 'index.html';
    } else {
        fetch(`${API_URL}/painel-secreto`, {
            headers: { 'Authorization': 'Bearer ' + token }
        })
        .then(res => {
            if (!res.ok) {
                localStorage.removeItem('jwt-token');
                location.href = 'index.html';
                throw new Error('Não autorizado');
            }
            return res.json();
        })
        .then(data => {
            const statusEl = document.getElementById('status');
            if (statusEl) statusEl.textContent = data.message;
        })
        .catch(() => {
            localStorage.removeItem('jwt-token');
            location.href = 'index.html';
        });
    }

    const logoutBtn = document.getElementById('logout') || document.getElementById('logout-button');
    if (logoutBtn) {
        logoutBtn.onclick = function () {
            localStorage.removeItem('jwt-token');
            location.href = 'index.html';
        };
    }
}