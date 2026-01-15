/**
 * ============================================
 * ECOTURISMO EL ORO - Utilidades JavaScript
 * Funciones helper y utilidades comunes
 * ============================================
 */

const Utils = {
  /**
   * Formatea una fecha a formato legible
   * @param {string} fecha - Fecha ISO string
   * @param {object} opciones - Opciones de formato
   */
  formatearFecha(fecha, opciones = {}) {
    const config = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      ...opciones
    };
    return new Date(fecha).toLocaleDateString('es-ES', config);
  },

  /**
   * Retorna fecha relativa (hace X tiempo)
   * @param {string} fecha - Fecha ISO string
   */
  fechaRelativa(fecha) {
    const ahora = new Date();
    const pasado = new Date(fecha);
    const diff = ahora - pasado;

    const segundos = Math.floor(diff / 1000);
    const minutos = Math.floor(segundos / 60);
    const horas = Math.floor(minutos / 60);
    const dias = Math.floor(horas / 24);
    const semanas = Math.floor(dias / 7);
    const meses = Math.floor(dias / 30);

    if (segundos < 60) return 'Hace un momento';
    if (minutos < 60) return `Hace ${minutos} ${minutos === 1 ? 'minuto' : 'minutos'}`;
    if (horas < 24) return `Hace ${horas} ${horas === 1 ? 'hora' : 'horas'}`;
    if (dias < 7) return `Hace ${dias} ${dias === 1 ? 'día' : 'días'}`;
    if (semanas < 4) return `Hace ${semanas} ${semanas === 1 ? 'semana' : 'semanas'}`;
    if (meses < 12) return `Hace ${meses} ${meses === 1 ? 'mes' : 'meses'}`;

    return this.formatearFecha(fecha);
  },

  /**
   * Formatea precio a moneda
   * @param {number} precio - Precio a formatear
   */
  formatearPrecio(precio) {
    return new Intl.NumberFormat('es-EC', {
      style: 'currency',
      currency: 'USD'
    }).format(precio);
  },

  /**
   * Trunca texto a cierta longitud
   * @param {string} texto - Texto a truncar
   * @param {number} longitud - Longitud máxima
   */
  truncarTexto(texto, longitud = 100) {
    if (texto.length <= longitud) return texto;
    return texto.substring(0, longitud).trim() + '...';
  },

  /**
   * Genera slug desde texto
   * @param {string} texto - Texto a convertir
   */
  generarSlug(texto) {
    return texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  },

  /**
   * Obtiene parámetro de URL
   * @param {string} nombre - Nombre del parámetro
   */
  obtenerParametroURL(nombre) {
    const params = new URLSearchParams(window.location.search);
    return params.get(nombre);
  },

  /**
   * Debounce para optimizar eventos
   * @param {function} func - Función a ejecutar
   * @param {number} wait - Tiempo de espera en ms
   */
  debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle para limitar ejecuciones
   * @param {function} func - Función a ejecutar
   * @param {number} limit - Límite de tiempo en ms
   */
  throttle(func, limit = 300) {
    let inThrottle;
    return function executedFunction(...args) {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  },

  /**
   * Sanitiza HTML para prevenir XSS
   * @param {string} html - HTML a sanitizar
   */
  sanitizarHTML(html) {
    const div = document.createElement('div');
    div.textContent = html;
    return div.innerHTML;
  },

  /**
   * Valida email
   * @param {string} email - Email a validar
   */
  validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },

  /**
   * Valida teléfono ecuatoriano
   * @param {string} telefono - Teléfono a validar
   */
  validarTelefono(telefono) {
    const regex = /^(\+593|0)?[9]\d{8}$/;
    return regex.test(telefono.replace(/\s/g, ''));
  },

  /**
   * Scroll suave a elemento
   * @param {string|Element} elemento - Selector o elemento
   * @param {number} offset - Offset adicional
   */
  scrollTo(elemento, offset = 80) {
    const el = typeof elemento === 'string' ? document.querySelector(elemento) : elemento;
    if (el) {
      const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  },

  /**
   * Calcula tiempo de lectura
   * @param {string} texto - Texto del artículo
   * @param {number} palabrasPorMinuto - Velocidad de lectura
   */
  tiempoLectura(texto, palabrasPorMinuto = 200) {
    const palabras = texto.trim().split(/\s+/).length;
    const minutos = Math.ceil(palabras / palabrasPorMinuto);
    return minutos;
  },

  /**
   * Genera ID único
   */
  generarId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  },

  /**
   * Mezcla array aleatoriamente (Fisher-Yates)
   * @param {array} array - Array a mezclar
   */
  mezclarArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  },

  /**
   * Agrupa array por propiedad
   * @param {array} array - Array a agrupar
   * @param {string} propiedad - Propiedad para agrupar
   */
  agruparPor(array, propiedad) {
    return array.reduce((grupos, item) => {
      const key = item[propiedad];
      if (!grupos[key]) grupos[key] = [];
      grupos[key].push(item);
      return grupos;
    }, {});
  }
};

/**
 * Animaciones con Intersection Observer
 */
const ScrollAnimations = {
  observer: null,

  /**
   * Inicializa el observer para animaciones al scroll
   */
  init() {
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Opcional: dejar de observar después de animar
          // this.observer.unobserve(entry.target);
        }
      });
    }, options);

    // Observar todos los elementos con clase scroll-animate
    document.querySelectorAll('.scroll-animate').forEach(el => {
      this.observer.observe(el);
    });
  },

  /**
   * Agrega elemento al observer
   * @param {Element} elemento - Elemento a observar
   */
  observar(elemento) {
    if (this.observer && elemento) {
      this.observer.observe(elemento);
    }
  }
};

/**
 * Sistema de Contadores Animados
 */
const AnimatedCounters = {
  /**
   * Anima un contador de número
   * @param {Element} elemento - Elemento del contador
   * @param {number} objetivo - Número objetivo
   * @param {number} duracion - Duración en ms
   */
  animar(elemento, objetivo, duracion = 2000) {
    const inicio = 0;
    const incremento = objetivo / (duracion / 16);
    let actual = inicio;

    const timer = setInterval(() => {
      actual += incremento;
      if (actual >= objetivo) {
        elemento.textContent = this.formatear(objetivo);
        clearInterval(timer);
      } else {
        elemento.textContent = this.formatear(Math.floor(actual));
      }
    }, 16);
  },

  /**
   * Formatea número con separadores
   * @param {number} numero - Número a formatear
   */
  formatear(numero) {
    return new Intl.NumberFormat('es-ES').format(numero);
  },

  /**
   * Inicializa contadores con Intersection Observer
   */
  init() {
    const contadores = document.querySelectorAll('[data-counter]');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const objetivo = parseInt(entry.target.dataset.counter);
          this.animar(entry.target, objetivo);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    contadores.forEach(contador => observer.observe(contador));
  }
};

/**
 * Modal Manager
 */
const ModalManager = {
  activeModal: null,

  /**
   * Abre un modal
   * @param {string} modalId - ID del modal
   */
  abrir(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    this.activeModal = modal;

    // Cerrar con Escape
    document.addEventListener('keydown', this.handleEscape);

    // Cerrar al hacer click en backdrop
    const backdrop = modal.querySelector('.modal__backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', () => this.cerrar());
    }

    // Focus trap
    this.trapFocus(modal);
  },

  /**
   * Cierra el modal activo
   */
  cerrar() {
    if (!this.activeModal) return;

    this.activeModal.classList.remove('active');
    document.body.style.overflow = '';
    this.activeModal = null;

    document.removeEventListener('keydown', this.handleEscape);
  },

  /**
   * Maneja tecla Escape
   */
  handleEscape(e) {
    if (e.key === 'Escape') {
      ModalManager.cerrar();
    }
  },

  /**
   * Atrapa el focus dentro del modal
   * @param {Element} modal - Elemento modal
   */
  trapFocus(modal) {
    const focusables = modal.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }
};

/**
 * Form Validator
 */
const FormValidator = {
  /**
   * Valida un formulario completo
   * @param {HTMLFormElement} form - Formulario a validar
   */
  validar(form) {
    const inputs = form.querySelectorAll('[required], [data-validate]');
    let esValido = true;

    inputs.forEach(input => {
      if (!this.validarCampo(input)) {
        esValido = false;
      }
    });

    return esValido;
  },

  /**
   * Valida un campo individual
   * @param {HTMLInputElement} input - Campo a validar
   */
  validarCampo(input) {
    const valor = input.value.trim();
    const tipo = input.type;
    const validacion = input.dataset.validate;
    let esValido = true;
    let mensaje = '';

    // Validar required
    if (input.required && !valor) {
      esValido = false;
      mensaje = 'Este campo es obligatorio';
    }

    // Validar email
    if (esValido && (tipo === 'email' || validacion === 'email')) {
      if (valor && !Utils.validarEmail(valor)) {
        esValido = false;
        mensaje = 'Ingresa un email válido';
      }
    }

    // Validar teléfono
    if (esValido && (tipo === 'tel' || validacion === 'telefono')) {
      if (valor && !Utils.validarTelefono(valor)) {
        esValido = false;
        mensaje = 'Ingresa un teléfono válido';
      }
    }

    // Validar longitud mínima
    if (esValido && input.minLength > 0 && valor.length < input.minLength) {
      esValido = false;
      mensaje = `Mínimo ${input.minLength} caracteres`;
    }

    // Mostrar/ocultar error
    this.mostrarError(input, esValido, mensaje);

    return esValido;
  },

  /**
   * Muestra u oculta mensaje de error
   * @param {HTMLInputElement} input - Campo
   * @param {boolean} esValido - Estado de validación
   * @param {string} mensaje - Mensaje de error
   */
  mostrarError(input, esValido, mensaje) {
    const grupo = input.closest('.form-group');
    if (!grupo) return;

    let errorEl = grupo.querySelector('.form-error');

    if (!esValido) {
      input.classList.add('form-input--error');
      input.classList.remove('form-input--success');

      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'form-error';
        errorEl.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${mensaje}`;
        input.parentNode.insertBefore(errorEl, input.nextSibling);
      } else {
        errorEl.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${mensaje}`;
      }
    } else {
      input.classList.remove('form-input--error');
      if (input.value.trim()) {
        input.classList.add('form-input--success');
      }
      if (errorEl) {
        errorEl.remove();
      }
    }
  },

  /**
   * Inicializa validación en tiempo real
   * @param {HTMLFormElement} form - Formulario
   */
  initRealTime(form) {
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
      input.addEventListener('blur', () => this.validarCampo(input));
      input.addEventListener('input', Utils.debounce(() => {
        if (input.classList.contains('form-input--error')) {
          this.validarCampo(input);
        }
      }, 500));
    });
  }
};

/**
 * Lazy Loading de Imágenes
 */
const LazyLoader = {
  observer: null,
  
  /**
   * Inicializa lazy loading
   */
  init() {
    // Usar Intersection Observer para lazy loading avanzado
    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            this.cargarImagen(img);
            this.observer.unobserve(img);
          }
        });
      }, {
        rootMargin: '50px 0px'
      });

      document.querySelectorAll('img[data-src]').forEach(img => {
        this.observer.observe(img);
      });
    } else {
      // Fallback para navegadores sin soporte
      document.querySelectorAll('img[data-src]').forEach(img => {
        this.cargarImagen(img);
      });
    }
  },

  /**
   * Observa nuevas imágenes añadidas dinámicamente
   * @param {HTMLElement} container - Contenedor donde buscar imágenes (opcional)
   */
  observeNew(container = document) {
    const images = container.querySelectorAll('img[data-src]');
    
    if (this.observer) {
      images.forEach(img => {
        this.observer.observe(img);
      });
    } else {
      // Fallback: cargar directamente
      images.forEach(img => {
        this.cargarImagen(img);
      });
    }
  },

  /**
   * Carga una imagen
   * @param {HTMLImageElement} img - Elemento imagen
   */
  cargarImagen(img) {
    const src = img.dataset.src;
    if (src) {
      img.src = src;
      img.removeAttribute('data-src');
      img.classList.add('loaded');
    }
  }
};

/**
 * Clipboard (copiar al portapapeles)
 */
const Clipboard = {
  /**
   * Copia texto al portapapeles
   * @param {string} texto - Texto a copiar
   */
  async copiar(texto) {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch (err) {
      // Fallback para navegadores antiguos
      const textarea = document.createElement('textarea');
      textarea.value = texto;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      return true;
    }
  }
};

/**
 * Share API
 */
const ShareManager = {
  /**
   * Comparte contenido usando Web Share API o fallback
   * @param {object} datos - Datos a compartir (title, text, url)
   */
  async compartir(datos) {
    if (navigator.share) {
      try {
        await navigator.share(datos);
        return true;
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error('Error al compartir:', err);
        }
        return false;
      }
    } else {
      // Fallback: copiar URL
      Clipboard.copiar(datos.url);
      return true;
    }
  },

  /**
   * Genera URL para compartir en redes específicas
   * @param {string} red - Red social (facebook, twitter, whatsapp, linkedin)
   * @param {object} datos - Datos a compartir
   */
  generarURL(red, datos) {
    const { url, title, text } = datos;
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    const encodedText = encodeURIComponent(text || title);

    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedText}`,
      whatsapp: `https://wa.me/?text=${encodedText}%20${encodedUrl}`,
      linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`
    };

    return urls[red] || null;
  }
};

// Exportar para uso global
window.Utils = Utils;
window.ScrollAnimations = ScrollAnimations;
window.AnimatedCounters = AnimatedCounters;
window.ModalManager = ModalManager;
window.FormValidator = FormValidator;
window.LazyLoader = LazyLoader;
window.Clipboard = Clipboard;
window.ShareManager = ShareManager;

// Inicializar al cargar el DOM
document.addEventListener('DOMContentLoaded', () => {
  ScrollAnimations.init();
  LazyLoader.init();
});
