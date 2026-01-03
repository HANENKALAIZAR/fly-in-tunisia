/* ================================================
   FLY'IN TUNISIA - Main JavaScript
   ================================================ */

// ============================================
// Navigation
// ============================================
class Navigation {
  constructor() {
    this.header = document.querySelector('.header');
    this.menuToggle = document.querySelector('.menu-toggle');
    this.navMenu = document.querySelector('.nav-menu');
    this.navOverlay = document.querySelector('.nav-overlay');
    this.lastScrollTop = 0;
    
    this.init();
  }
  
  init() {
    // Menu toggle
    if (this.menuToggle) {
      this.menuToggle.addEventListener('click', () => this.toggleMenu());
    }
    
    // Overlay click to close
    if (this.navOverlay) {
      this.navOverlay.addEventListener('click', () => this.closeMenu());
    }
    
    // Scroll handling
    window.addEventListener('scroll', () => this.handleScroll());
    
    // Close menu on nav link click
    document.querySelectorAll('.nav-menu a').forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
    
    // Escape key to close menu
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') this.closeMenu();
    });
  }
  
  toggleMenu() {
    this.menuToggle?.classList.toggle('active');
    this.navMenu?.classList.toggle('open');
    this.navOverlay?.classList.toggle('visible');
    document.body.style.overflow = this.navMenu?.classList.contains('open') ? 'hidden' : '';
  }
  
  closeMenu() {
    this.menuToggle?.classList.remove('active');
    this.navMenu?.classList.remove('open');
    this.navOverlay?.classList.remove('visible');
    document.body.style.overflow = '';
  }
  
  handleScroll() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class for styling
    if (scrollTop > 50) {
      this.header?.classList.add('scrolled');
    } else {
      this.header?.classList.remove('scrolled');
    }
    
    // Hide/show header on scroll
    if (scrollTop > this.lastScrollTop && scrollTop > 100) {
      this.header.style.transform = 'translateY(-100%)';
    } else {
      this.header.style.transform = 'translateY(0)';
    }
    
    this.lastScrollTop = scrollTop;
  }
}

// ============================================
// Toast Notifications
// ============================================
class Toast {
  static container = null;
  
  static init() {
    if (!Toast.container) {
      Toast.container = document.createElement('div');
      Toast.container.className = 'toast-container';
      document.body.appendChild(Toast.container);
    }
  }
  
  static show(message, type = 'info', duration = 3000) {
    Toast.init();
    
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icons = {
      success: 'fa-check-circle',
      error: 'fa-exclamation-circle',
      warning: 'fa-exclamation-triangle',
      info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
      <i class="fas ${icons[type]}"></i>
      <span>${message}</span>
    `;
    
    Toast.container.appendChild(toast);
    
    setTimeout(() => {
      toast.style.animation = 'slideIn 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  }
  
  static success(message) { Toast.show(message, 'success'); }
  static error(message) { Toast.show(message, 'error'); }
  static warning(message) { Toast.show(message, 'warning'); }
  static info(message) { Toast.show(message, 'info'); }
}

// ============================================
// Modal
// ============================================
class Modal {
  static open(modalId) {
    const overlay = document.getElementById('modalOverlay') || 
                    document.querySelector('.modal-overlay');
    const modal = document.getElementById(modalId);
    
    if (overlay) {
      overlay.classList.add('active');
    }
    if (modal) {
      modal.style.display = 'block';
      modal.classList.add('active');
    }
    
    document.body.style.overflow = 'hidden';
  }
  
  static close(modalId) {
    const overlay = document.getElementById('modalOverlay') || 
                    document.querySelector('.modal-overlay');
    const modal = document.getElementById(modalId);
    
    if (overlay) {
      overlay.classList.remove('active');
    }
    if (modal) {
      modal.classList.remove('active');
      setTimeout(() => modal.style.display = 'none', 200);
    }
    
    document.body.style.overflow = '';
  }
  
  static closeAll() {
    document.querySelectorAll('.modal').forEach(modal => {
      modal.classList.remove('active');
      modal.style.display = 'none';
    });
    
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
      overlay.classList.remove('active');
    }
    
    document.body.style.overflow = '';
  }
}

// ============================================
// Form Validation
// ============================================
class FormValidator {
  static patterns = {
    email: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
    phone: /^(\+216)?[0-9]{8}$/,
    name: /^[a-zA-ZÀ-ÿ\s]{2,50}$/
  };
  
  static validate(form) {
    const errors = [];
    
    form.querySelectorAll('[required]').forEach(field => {
      const value = field.value.trim();
      const fieldName = field.getAttribute('name') || field.getAttribute('id');
      
      // Required check
      if (!value) {
        errors.push({ field: fieldName, message: 'Ce champ est requis' });
        field.classList.add('error');
        return;
      }
      
      // Pattern check
      const type = field.getAttribute('type');
      if (type === 'email' && !FormValidator.patterns.email.test(value)) {
        errors.push({ field: fieldName, message: 'Email invalide' });
        field.classList.add('error');
      } else if (type === 'tel' && !FormValidator.patterns.phone.test(value.replace(/\s/g, ''))) {
        errors.push({ field: fieldName, message: 'Numéro de téléphone invalide' });
        field.classList.add('error');
      } else {
        field.classList.remove('error');
      }
    });
    
    return errors;
  }
  
  static clearErrors(form) {
    form.querySelectorAll('.error').forEach(field => {
      field.classList.remove('error');
    });
    form.querySelectorAll('.form-error').forEach(el => el.remove());
  }
}

// ============================================
// Storage Helpers
// ============================================
const Storage = {
  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  
  remove(key) {
    localStorage.removeItem(key);
  },
  
  clear() {
    localStorage.clear();
    sessionStorage.clear();
  }
};

// ============================================
// Date Helpers
// ============================================
const DateHelpers = {
  formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  },
  
  formatDateTime(dateString) {
    const options = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  },
  
  isToday(date) {
    const today = new Date();
    const compareDate = new Date(date);
    return today.toDateString() === compareDate.toDateString();
  },
  
  isPast(date) {
    return new Date(date) < new Date();
  }
};

// ============================================
// API Helper (for future backend integration)
// ============================================
const API = {
  baseURL: '/api',
  
  async request(endpoint, options = {}) {
    const url = `${API.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    };
    
    // Add auth token if exists
    const token = Storage.get('authToken');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Une erreur est survenue');
      }
      
      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },
  
  get(endpoint) {
    return API.request(endpoint, { method: 'GET' });
  },
  
  post(endpoint, body) {
    return API.request(endpoint, { 
      method: 'POST', 
      body: JSON.stringify(body) 
    });
  },
  
  put(endpoint, body) {
    return API.request(endpoint, { 
      method: 'PUT', 
      body: JSON.stringify(body) 
    });
  },
  
  delete(endpoint) {
    return API.request(endpoint, { method: 'DELETE' });
  }
};

// ============================================
// Swiper Initialization
// ============================================
function initSwiper() {
  if (typeof Swiper !== 'undefined' && document.querySelector('.swiper')) {
    new Swiper('.swiper', {
      loop: true,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      effect: 'slide',
      speed: 600,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        el: '.swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        768: {
          slidesPerView: 1,
          spaceBetween: 20
        }
      }
    });
  }
}

// ============================================
// Initialize on DOM Ready
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize navigation
  new Navigation();
  
  // Initialize Swiper if present
  initSwiper();
  
  // Close modals when clicking outside
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        Modal.closeAll();
      }
    });
  });
  
  // Close modal with close button
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => Modal.closeAll());
  });
});

// ============================================
// Export for use in other scripts
// ============================================
window.FlyInTunisia = {
  Navigation,
  Toast,
  Modal,
  FormValidator,
  Storage,
  DateHelpers,
  API
};
