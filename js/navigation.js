/* ================================================
   FLY'IN TUNISIA - Unified Navigation Component
   ================================================ */

// Create Navigation HTML
function createNavigation() {
    const isLoggedIn = typeof AuthAPI !== 'undefined' && AuthAPI.isLoggedIn();
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    const navHTML = `
    <!-- Header -->
    <header class="header" id="mainHeader">
      <nav class="navbar">
        <a href="try dashbord.html" class="logo-link">
          <img src="logo-removebg-preview.png" class="logo" alt="Fly In Tunisia Logo">
        </a>
        <button class="menu-toggle" id="menuToggle" aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    </header>

    <!-- Navigation Overlay -->
    <div class="nav-overlay" id="navOverlay"></div>

    <!-- Mobile Menu -->
    <nav class="nav-menu" id="navMenu">
      <a href="try dashbord.html" class="${currentPage === 'try dashbord.html' ? 'active' : ''}">
        <i class="fas fa-home"></i> Accueil
      </a>
      <a href="try dashbord.html#flights" class="">
        <i class="fas fa-plane"></i> Nos Vols
      </a>
      <a href="ABOUT US.html" class="${currentPage === 'ABOUT US.html' ? 'active' : ''}">
        <i class="fas fa-info-circle"></i> À Propos
      </a>
      ${isLoggedIn ? `
        <a href="LAST.html" class="${currentPage === 'LAST.html' ? 'active' : ''}">
          <i class="fas fa-user"></i> Mon Compte
        </a>
        <a href="#" onclick="handleLogout(); return false;">
          <i class="fas fa-sign-out-alt"></i> Déconnexion
        </a>
      ` : `
        <a href="try login.html" class="${currentPage === 'try login.html' ? 'active' : ''}">
          <i class="fas fa-sign-in-alt"></i> Connexion
        </a>
      `}
    </nav>
  `;

    return navHTML;
}

// Initialize Navigation
function initNavigation() {
    // Insert navigation at the beginning of body if not already present
    if (!document.getElementById('mainHeader')) {
        document.body.insertAdjacentHTML('afterbegin', createNavigation());
    }

    // Setup event listeners
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');

    if (menuToggle) {
        menuToggle.addEventListener('click', toggleMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener('click', closeMenu);
    }

    // Close menu on nav link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            // Don't close if it's a hash link on same page
            if (!link.getAttribute('href').startsWith('#')) {
                closeMenu();
            }
        });
    });

    // Escape key to close menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // Scroll handling for header
    let lastScrollTop = 0;
    const header = document.getElementById('mainHeader');

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add scrolled class for background
        if (scrollTop > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }

        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }

        lastScrollTop = scrollTop;
    });
}

// Toggle Menu
function toggleMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');

    menuToggle?.classList.toggle('active');
    navMenu?.classList.toggle('open');
    navOverlay?.classList.toggle('visible');
    document.body.style.overflow = navMenu?.classList.contains('open') ? 'hidden' : '';
}

// Close Menu
function closeMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navOverlay = document.getElementById('navOverlay');

    menuToggle?.classList.remove('active');
    navMenu?.classList.remove('open');
    navOverlay?.classList.remove('visible');
    document.body.style.overflow = '';
}

// Handle Logout
function handleLogout() {
    if (typeof AuthAPI !== 'undefined') {
        AuthAPI.logout();
    } else {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('authToken');
    }
    window.location.href = 'try login.html';
}

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavigation);
} else {
    initNavigation();
}

// Export
window.initNavigation = initNavigation;
window.toggleMenu = toggleMenu;
window.closeMenu = closeMenu;
