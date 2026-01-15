/* ============================================
   ECOTURISMO EL ORO - CONTACTO JAVASCRIPT
   Funcionalidades para la página de contacto
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  ContactoPage.init();
});


const ContactoPage = {
  map: null,
  
  init() {
    this.setupForm();
    this.initMap();
    this.setupAccordion();
    
    console.log('📞 Contacto page initialized');
  },
  
  setupForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleSubmit(form);
    });
    
    // Real-time validation
    form.querySelectorAll('input, textarea, select').forEach(field => {
      field.addEventListener('blur', () => {
        this.validateField(field);
      });
      
      field.addEventListener('input', () => {
        const formGroup = field.closest('.form-group');
        if (formGroup && formGroup.classList.contains('error')) {
          this.validateField(field);
        }
      });
    });
  },
  
  validateField(field) {
    const formGroup = field.closest('.form-group');
    if (!formGroup) return true;
    
    let isValid = true;
    
    // Required validation
    if (field.hasAttribute('required') && !field.value.trim()) {
      isValid = false;
    }
    
    // Email validation
    if (field.type === 'email' && field.value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(field.value);
    }
    
    // Checkbox validation
    if (field.type === 'checkbox' && field.hasAttribute('required')) {
      isValid = field.checked;
    }
    
    formGroup.classList.toggle('error', !isValid);
    formGroup.classList.toggle('success', isValid && field.value.trim());
    
    return isValid;
  },
  
  handleSubmit(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Validate all fields
    let isValid = true;
    form.querySelectorAll('input, textarea, select').forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    
    // Validate checkbox separately
    const checkbox = form.querySelector('input[name="privacidad"]');
    if (checkbox && !checkbox.checked) {
      checkbox.closest('.form-group').classList.add('error');
      isValid = false;
    }
    
    if (!isValid) {
      Toast.show('Por favor completa todos los campos requeridos', 'error');
      return;
    }
    
    // Guardar mensaje en localStorage
    const mensaje = {
      ...data,
      fecha: new Date().toISOString(),
      leido: false
    };
    
    Contacto.enviar(mensaje);
    
    // Mostrar mensaje de éxito
    this.showSuccess(form);
    
    // Resetear formulario
    form.reset();
    form.querySelectorAll('.form-group').forEach(group => {
      group.classList.remove('success', 'error');
    });
  },
  
  showSuccess(form) {
    const formCard = form.closest('.contact-form-card');
    if (!formCard) {
      Toast.show('¡Mensaje enviado correctamente!', 'success');
      return;
    }
    
    const originalContent = formCard.innerHTML;
    
    formCard.innerHTML = `
      <div class="contact-success">
        <div class="contact-success__icon">
          <i class="fas fa-check"></i>
        </div>
        <h3>¡Mensaje enviado!</h3>
        <p>Gracias por contactarnos. Te responderemos a la brevedad posible.</p>
        <button class="btn btn--primary" id="newMessageBtn">
          <i class="fas fa-envelope"></i> Enviar otro mensaje
        </button>
      </div>
    `;
    
    document.getElementById('newMessageBtn').addEventListener('click', () => {
      formCard.innerHTML = originalContent;
      this.setupForm();
    });
  },
  
  initMap() {
    const mapContainer = document.getElementById('contactMap');
    if (!mapContainer || typeof L === 'undefined') return;
    
    // Coordenadas de Machala
    const coords = [-3.2581, -79.9553];
    
    this.map = L.map('contactMap').setView(coords, 14);
    
    // Añadir tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);
    
    // Custom icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #2D5016 0%, #4a7c23 100%);
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        ">
          <i class="fas fa-leaf" style="
            color: white;
            font-size: 16px;
            transform: rotate(45deg);
          "></i>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -40]
    });
    
    // Añadir marcador
    L.marker(coords, { icon: customIcon })
      .addTo(this.map)
      .bindPopup(`
        <div style="text-align: center; padding: 10px;">
          <strong style="font-size: 14px;">🌿 Ecoturismo El Oro</strong>
          <p style="margin: 8px 0 0; font-size: 12px; color: #666;">
            Av. 25 de Junio y Rocafuerte<br>
            Machala, El Oro, Ecuador
          </p>
        </div>
      `)
      .openPopup();
  },
  
  setupAccordion() {
    const accordionItems = document.querySelectorAll('.accordion__item');
    
    accordionItems.forEach(item => {
      const header = item.querySelector('.accordion__header');
      
      header.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Cerrar todos los items
        accordionItems.forEach(i => {
          i.classList.remove('active');
          i.querySelector('.accordion__header').setAttribute('aria-expanded', 'false');
        });
        
        // Abrir el clickeado (si no estaba activo)
        if (!isActive) {
          item.classList.add('active');
          header.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
};


window.ContactoPage = ContactoPage;
