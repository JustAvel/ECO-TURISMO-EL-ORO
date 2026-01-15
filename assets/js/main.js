/**
 * ============================================
 * ECOTURISMO EL ORO - JavaScript Principal
 * Funcionalidad común para todas las páginas
 * ============================================
 */

document.addEventListener('DOMContentLoaded', async () => {
  // Inicializar datos si es primera visita
  await Storage.inicializarDatos();
  
  // Inicializar componentes comunes
  Header.init();
  MobileNav.init();
  BackToTop.init();
  
  // Inicializar contadores si existen
  if (document.querySelector('[data-counter]')) {
    AnimatedCounters.init();
  }
});

/**
 * Header con efecto scroll
 */
const Header = {
  header: null,
  scrollThreshold: 50,

  init() {
    this.header = document.querySelector('.header');
    if (!this.header) return;

    this.handleScroll();
    window.addEventListener('scroll', Utils.throttle(() => this.handleScroll(), 100));
  },

  handleScroll() {
    if (window.scrollY > this.scrollThreshold) {
      this.header.classList.add('header--scrolled');
    } else {
      this.header.classList.remove('header--scrolled');
    }
  }
};

/**
 * Navegación Móvil
 */
const MobileNav = {
  toggle: null,
  nav: null,
  backdrop: null,

  init() {
    this.toggle = document.querySelector('.menu-toggle');
    this.nav = document.querySelector('.mobile-nav');
    this.backdrop = document.querySelector('.mobile-nav__backdrop');

    if (!this.toggle || !this.nav) return;

    this.toggle.addEventListener('click', () => this.toggleMenu());
    
    if (this.backdrop) {
      this.backdrop.addEventListener('click', () => this.closeMenu());
    }

    // Cerrar con Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.nav.classList.contains('active')) {
        this.closeMenu();
      }
    });

    // Cerrar al hacer click en un enlace
    this.nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });
  },

  toggleMenu() {
    this.toggle.classList.toggle('active');
    this.nav.classList.toggle('active');
    if (this.backdrop) {
      this.backdrop.classList.toggle('active');
    }
    document.body.style.overflow = this.nav.classList.contains('active') ? 'hidden' : '';
  },

  closeMenu() {
    this.toggle.classList.remove('active');
    this.nav.classList.remove('active');
    if (this.backdrop) {
      this.backdrop.classList.remove('active');
    }
    document.body.style.overflow = '';
  }
};

/**
 * Botón volver arriba
 */
const BackToTop = {
  button: null,

  init() {
    this.button = document.querySelector('.back-to-top');
    if (!this.button) {
      this.crear();
    }

    window.addEventListener('scroll', Utils.throttle(() => this.handleScroll(), 100));
    this.button.addEventListener('click', () => this.scrollToTop());
  },

  crear() {
    this.button = document.createElement('button');
    this.button.className = 'back-to-top';
    this.button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    this.button.setAttribute('aria-label', 'Volver arriba');
    document.body.appendChild(this.button);

    // Agregar estilos inline si no están en CSS
    Object.assign(this.button.style, {
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      backgroundColor: 'var(--color-cta)',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      opacity: '0',
      visibility: 'hidden',
      transition: 'all 0.3s ease',
      zIndex: '999'
    });
  },

  handleScroll() {
    if (window.scrollY > 300) {
      this.button.style.opacity = '1';
      this.button.style.visibility = 'visible';
    } else {
      this.button.style.opacity = '0';
      this.button.style.visibility = 'hidden';
    }
  },

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

/**
 * Newsletter Form Handler
 */
const NewsletterHandler = {
  init(formSelector = '.newsletter-form') {
    const forms = document.querySelectorAll(formSelector);
    forms.forEach(form => {
      form.addEventListener('submit', (e) => this.handleSubmit(e, form));
    });
  },

  handleSubmit(e, form) {
    e.preventDefault();
    
    const emailInput = form.querySelector('input[type="email"]');
    if (!emailInput) return;

    const email = emailInput.value.trim();
    
    if (!Utils.validarEmail(email)) {
      this.showMessage(form, 'Por favor ingresa un email válido', 'error');
      return;
    }

    const resultado = Newsletter.suscribir(email);
    this.showMessage(form, resultado.mensaje, resultado.exito ? 'success' : 'error');

    if (resultado.exito) {
      emailInput.value = '';
    }
  },

  showMessage(form, mensaje, tipo) {
    // Remover mensaje anterior si existe
    const existente = form.querySelector('.newsletter-message');
    if (existente) existente.remove();

    const messageEl = document.createElement('div');
    messageEl.className = `newsletter-message newsletter-message--${tipo}`;
    messageEl.textContent = mensaje;
    messageEl.style.cssText = `
      margin-top: 10px;
      padding: 10px;
      border-radius: 5px;
      font-size: 14px;
      background-color: ${tipo === 'success' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(220, 38, 38, 0.1)'};
      color: ${tipo === 'success' ? '#065F46' : '#991B1B'};
    `;
    
    form.appendChild(messageEl);

    // Remover después de 5 segundos
    setTimeout(() => messageEl.remove(), 5000);
  }
};

/**
 * Toast Notifications
 */
const Toast = {
  container: null,

  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'toast-container';
      this.container.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
      `;
      document.body.appendChild(this.container);
    }
  },

  show(mensaje, tipo = 'info', duracion = 3000) {
    this.init();

    const toast = document.createElement('div');
    toast.className = `toast toast--${tipo}`;
    
    const iconos = {
      success: 'fa-check-circle',
      error: 'fa-exclamation-circle',
      warning: 'fa-exclamation-triangle',
      info: 'fa-info-circle'
    };

    const colores = {
      success: { bg: '#10B981', text: '#fff' },
      error: { bg: '#DC2626', text: '#fff' },
      warning: { bg: '#F59E0B', text: '#fff' },
      info: { bg: '#0077B6', text: '#fff' }
    };

    toast.innerHTML = `<i class="fas ${iconos[tipo]}"></i> ${mensaje}`;
    toast.style.cssText = `
      padding: 12px 20px;
      background-color: ${colores[tipo].bg};
      color: ${colores[tipo].text};
      border-radius: 8px;
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 14px;
      font-weight: 500;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      animation: slideInUp 0.3s ease;
    `;

    this.container.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duracion);
  },

  success(mensaje) { this.show(mensaje, 'success'); },
  error(mensaje) { this.show(mensaje, 'error'); },
  warning(mensaje) { this.show(mensaje, 'warning'); },
  info(mensaje) { this.show(mensaje, 'info'); }
};

/**
 * Tabs Component
 */
const TabsHandler = {
  init(containerSelector = '.tabs-container') {
    const containers = document.querySelectorAll(containerSelector);
    
    containers.forEach(container => {
      const tabs = container.querySelectorAll('.tabs__item');
      const contents = container.querySelectorAll('.tabs__content');

      tabs.forEach(tab => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.tab;

          // Actualizar tabs activos
          tabs.forEach(t => t.classList.remove('active'));
          tab.classList.add('active');

          // Actualizar contenido
          contents.forEach(content => {
            content.classList.remove('active');
            if (content.id === target) {
              content.classList.add('active');
            }
          });
        });
      });
    });
  }
};

/**
 * Accordion Component
 */
const AccordionHandler = {
  init(containerSelector = '.accordion') {
    const accordions = document.querySelectorAll(containerSelector);

    accordions.forEach(accordion => {
      const items = accordion.querySelectorAll('.accordion__item');

      items.forEach(item => {
        const header = item.querySelector('.accordion__header');
        
        header.addEventListener('click', () => {
          const isActive = item.classList.contains('active');

          // Cerrar todos los items (para acordeón único)
          // items.forEach(i => i.classList.remove('active'));

          // Toggle del item actual
          item.classList.toggle('active', !isActive);
        });
      });
    });
  }
};

/**
 * Galería Lightbox Simple
 */
const Lightbox = {
  container: null,
  currentIndex: 0,
  images: [],

  init(gallerySelector = '.gallery') {
    const galleries = document.querySelectorAll(gallerySelector);
    
    galleries.forEach(gallery => {
      const items = gallery.querySelectorAll('[data-lightbox]');
      
      items.forEach((item, index) => {
        item.addEventListener('click', () => {
          this.images = Array.from(items).map(img => ({
            src: img.dataset.lightbox || img.src,
            title: img.dataset.title || img.alt || ''
          }));
          this.open(index);
        });
      });
    });
  },

  createContainer() {
    this.container = document.createElement('div');
    this.container.className = 'lightbox';
    this.container.innerHTML = `
      <div class="lightbox__backdrop"></div>
      <div class="lightbox__content">
        <button class="lightbox__close" aria-label="Cerrar">
          <i class="fas fa-times"></i>
        </button>
        <button class="lightbox__prev" aria-label="Anterior">
          <i class="fas fa-chevron-left"></i>
        </button>
        <button class="lightbox__next" aria-label="Siguiente">
          <i class="fas fa-chevron-right"></i>
        </button>
        <img class="lightbox__image" src="" alt="">
        <div class="lightbox__caption"></div>
      </div>
    `;

    // Estilos
    this.container.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      visibility: hidden;
      transition: all 0.3s ease;
    `;

    const backdrop = this.container.querySelector('.lightbox__backdrop');
    backdrop.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.9);
    `;

    const content = this.container.querySelector('.lightbox__content');
    content.style.cssText = `
      position: relative;
      max-width: 90%;
      max-height: 90%;
      display: flex;
      flex-direction: column;
      align-items: center;
    `;

    const img = this.container.querySelector('.lightbox__image');
    img.style.cssText = `
      max-width: 100%;
      max-height: 80vh;
      object-fit: contain;
    `;

    const closeBtn = this.container.querySelector('.lightbox__close');
    closeBtn.style.cssText = `
      position: absolute;
      top: -40px;
      right: 0;
      background: none;
      border: none;
      color: white;
      font-size: 24px;
      cursor: pointer;
      padding: 10px;
    `;

    const btnStyle = `
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      background: rgba(255,255,255,0.1);
      border: none;
      color: white;
      font-size: 24px;
      cursor: pointer;
      padding: 15px;
      border-radius: 50%;
      transition: background 0.3s;
    `;

    this.container.querySelector('.lightbox__prev').style.cssText = btnStyle + 'left: -60px;';
    this.container.querySelector('.lightbox__next').style.cssText = btnStyle + 'right: -60px;';

    const caption = this.container.querySelector('.lightbox__caption');
    caption.style.cssText = `
      color: white;
      text-align: center;
      padding: 15px;
      font-size: 14px;
    `;

    // Event listeners
    backdrop.addEventListener('click', () => this.close());
    closeBtn.addEventListener('click', () => this.close());
    this.container.querySelector('.lightbox__prev').addEventListener('click', () => this.prev());
    this.container.querySelector('.lightbox__next').addEventListener('click', () => this.next());

    document.addEventListener('keydown', (e) => {
      if (this.container.style.visibility === 'visible') {
        if (e.key === 'Escape') this.close();
        if (e.key === 'ArrowLeft') this.prev();
        if (e.key === 'ArrowRight') this.next();
      }
    });

    document.body.appendChild(this.container);
  },

  open(index) {
    if (!this.container) this.createContainer();
    
    this.currentIndex = index;
    this.updateImage();
    this.container.style.opacity = '1';
    this.container.style.visibility = 'visible';
    document.body.style.overflow = 'hidden';
  },

  close() {
    this.container.style.opacity = '0';
    this.container.style.visibility = 'hidden';
    document.body.style.overflow = '';
  },

  updateImage() {
    const img = this.container.querySelector('.lightbox__image');
    const caption = this.container.querySelector('.lightbox__caption');
    const current = this.images[this.currentIndex];
    
    img.src = current.src;
    caption.textContent = current.title;
  },

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
    this.updateImage();
  },

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
    this.updateImage();
  }
};

/**
 * Reading Progress Bar
 */
const ReadingProgress = {
  bar: null,

  init() {
    this.bar = document.querySelector('.reading-progress');
    if (!this.bar) return;

    window.addEventListener('scroll', Utils.throttle(() => this.update(), 50));
  },

  update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    
    this.bar.style.width = `${Math.min(progress, 100)}%`;
  }
};

// Exportar para uso global
window.Header = Header;
window.MobileNav = MobileNav;
window.BackToTop = BackToTop;
window.NewsletterHandler = NewsletterHandler;
window.Toast = Toast;
window.TabsHandler = TabsHandler;
window.AccordionHandler = AccordionHandler;
window.Lightbox = Lightbox;
window.ReadingProgress = ReadingProgress;
