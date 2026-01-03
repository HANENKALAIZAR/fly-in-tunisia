/* ================================================
   FLY'IN TUNISIA - Authentication JavaScript
   ================================================ */

// ============================================
// Auth State
// ============================================
const Auth = {
    currentUser: null,

    // Initialize auth state
    init() {
        const userData = Storage.get('currentUser');
        if (userData) {
            Auth.currentUser = userData;
        }
        Auth.updateUI();
    },

    // Check if user is logged in
    isLoggedIn() {
        return Auth.currentUser !== null;
    },

    // Check if user is blacklisted
    isBlacklisted() {
        const blacklist = Storage.get('blacklist') || [];
        return Auth.currentUser && blacklist.some(item => item.email === Auth.currentUser.email);
    },

    // Update UI based on auth state
    updateUI() {
        const loginLinks = document.querySelectorAll('[data-auth="login"]');
        const logoutLinks = document.querySelectorAll('[data-auth="logout"]');
        const userInfo = document.querySelectorAll('[data-auth="user"]');

        if (Auth.isLoggedIn()) {
            loginLinks.forEach(el => el.style.display = 'none');
            logoutLinks.forEach(el => el.style.display = '');
            userInfo.forEach(el => {
                el.style.display = '';
                el.textContent = Auth.currentUser.name;
            });
        } else {
            loginLinks.forEach(el => el.style.display = '');
            logoutLinks.forEach(el => el.style.display = 'none');
            userInfo.forEach(el => el.style.display = 'none');
        }
    }
};

// ============================================
// Login Form Handler
// ============================================
function handleLogin(event) {
    if (event) event.preventDefault();

    const email = document.getElementById('email')?.value.trim();
    const password = document.getElementById('password')?.value.trim();

    // Clear previous errors
    hideError('emailError');
    hideError('passwordError');

    // Validation
    if (!email) {
        showError('emailError', 'Veuillez entrer votre email');
        return false;
    }

    if (!FormValidator.patterns.email.test(email)) {
        showError('emailError', 'Veuillez entrer une adresse email valide');
        return false;
    }

    if (!password) {
        showError('passwordError', 'Veuillez entrer votre mot de passe');
        return false;
    }

    // Check blacklist
    const blacklist = Storage.get('blacklist') || [];
    if (blacklist.some(item => item.email === email)) {
        Toast.error('Votre compte est sur liste noire. Veuillez contacter le support.');
        return false;
    }

    // Simulate login (replace with API call later)
    const users = Storage.get('users') || [];
    const user = users.find(u => u.email === email);

    if (user) {
        // Check password (in real app, this would be server-side)
        if (user.password !== password) {
            showError('passwordError', 'Mot de passe incorrect');
            return false;
        }

        // Login successful
        Auth.currentUser = {
            name: user.name,
            email: user.email,
            phone: user.phone
        };
        Storage.set('currentUser', Auth.currentUser);

        Toast.success('Connexion réussie !');

        // Redirect to dashboard
        setTimeout(() => {
            window.location.href = 'LAST.html';
        }, 1000);
    } else {
        // For demo: create user if not exists
        const newUser = {
            name: email.split('@')[0],
            email: email,
            phone: '',
            password: password
        };
        users.push(newUser);
        Storage.set('users', users);

        Auth.currentUser = {
            name: newUser.name,
            email: newUser.email,
            phone: newUser.phone
        };
        Storage.set('currentUser', Auth.currentUser);

        Toast.success('Compte créé et connexion réussie !');

        setTimeout(() => {
            window.location.href = 'LAST.html';
        }, 1000);
    }

    return false;
}

// ============================================
// Registration Form Handler
// ============================================
function handleRegister(event) {
    if (event) event.preventDefault();

    const name = document.getElementById('registerName')?.value.trim();
    const email = document.getElementById('registerEmail')?.value.trim();
    const password = document.getElementById('registerPassword')?.value.trim();

    // Validation
    if (!name || !email || !password) {
        Toast.error('Veuillez remplir tous les champs');
        return false;
    }

    if (!FormValidator.patterns.email.test(email)) {
        Toast.error('Veuillez entrer une adresse email valide');
        return false;
    }

    if (password.length < 6) {
        Toast.error('Le mot de passe doit contenir au moins 6 caractères');
        return false;
    }

    // Check if user exists
    const users = Storage.get('users') || [];
    if (users.some(u => u.email === email)) {
        Toast.error('Un compte avec cet email existe déjà');
        return false;
    }

    // Create user
    const newUser = {
        name: name,
        email: email,
        phone: '',
        password: password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    Storage.set('users', users);

    // Auto login
    Auth.currentUser = {
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone
    };
    Storage.set('currentUser', Auth.currentUser);

    Toast.success('Inscription réussie ! Bienvenue ' + name);

    setTimeout(() => {
        window.location.href = 'LAST.html';
    }, 1000);

    return false;
}

// ============================================
// Logout Handler
// ============================================
function logout() {
    Auth.currentUser = null;
    Storage.remove('currentUser');
    Storage.remove('authToken');

    Toast.info('Déconnexion réussie');

    setTimeout(() => {
        window.location.href = 'try login.html';
    }, 500);
}

// ============================================
// Password Reset
// ============================================
function handleForgotPassword() {
    const email = prompt('Entrez votre adresse email:');

    if (!email) return;

    if (!FormValidator.patterns.email.test(email)) {
        Toast.error('Veuillez entrer une adresse email valide');
        return;
    }

    // Simulate password reset (replace with API call)
    Toast.success('Un email de réinitialisation a été envoyé à ' + email);
}

// ============================================
// Social Login (Placeholders)
// ============================================
function loginWithGoogle() {
    Toast.info('Connexion Google en cours de développement...');
    // In production: window.location.href = '/api/auth/google';
}

function loginWithApple() {
    Toast.info('Connexion Apple en cours de développement...');
    // In production: window.location.href = '/api/auth/apple';
}

// ============================================
// Toggle Login/Register Forms
// ============================================
function showLoginForm() {
    document.getElementById('loginSection')?.classList.remove('hidden');
    document.getElementById('signupSection')?.classList.add('hidden');
}

function showRegisterForm() {
    document.getElementById('loginSection')?.classList.add('hidden');
    document.getElementById('signupSection')?.classList.remove('hidden');
}

// ============================================
// Helper Functions
// ============================================
function showError(elementId, message) {
    const element = document.getElementById(elementId);
    if (element) {
        element.textContent = message;
        element.classList.remove('hidden');
        element.style.display = 'block';
    }
}

function hideError(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.add('hidden');
        element.style.display = 'none';
    }
}

// ============================================
// Protected Route Check
// ============================================
function requireAuth() {
    if (!Auth.isLoggedIn()) {
        Toast.warning('Veuillez vous connecter');
        setTimeout(() => {
            window.location.href = 'try login.html';
        }, 1000);
        return false;
    }
    return true;
}

// ============================================
// Initialize on page load
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    Auth.init();

    // Check if on protected page
    const protectedPages = ['LAST.html', 'TRY CLIENT.html', 'TRY DASHBOARD CLIENT.html'];
    const currentPage = window.location.pathname.split('/').pop();

    if (protectedPages.includes(currentPage) && !Auth.isLoggedIn()) {
        window.location.href = 'try login.html';
    }
});

// Export
window.Auth = Auth;
