/* ============================================
   ECOTURISMO EL ORO - HOME PAGE JAVASCRIPT
   Funcionalidades específicas para la página de inicio
   ============================================ */

// Importar módulos necesarios
// (Storage, Utils, etc. ya cargados globalmente desde main.js)

// ============================
// INICIALIZACIÓN DE LA PÁGINA
// ============================

document.addEventListener('DOMContentLoaded', () => {
  // Inicializar todos los componentes del home
  HeroSlider.init();
  DestinationsGrid.init();
  ImpactCounters.init();
  TestimonialsSlider.init();
  BlogPreview.init();
  EventsPreview.init();
  
  console.log('🏠 Home page initialized');
});


// ============================
// HERO SLIDER
// ============================

const HeroSlider = {
  swiper: null,
  
  init() {
    // Imágenes del hero slider
    const heroImages = [
      {
        url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1920',
        alt: 'Paisaje de bosque tropical'
      },
      {
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920',
        alt: 'Playa paradisíaca'
      },
      {
        url: 'https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1920',
        alt: 'Manglar y biodiversidad'
      },
      {
        url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920',
        alt: 'Montañas verdes'
      }
    ];
    
    // Crear slides dinámicamente
    const swiperWrapper = document.querySelector('.hero__slider .swiper-wrapper');
    if (swiperWrapper) {
      heroImages.forEach(image => {
        const slide = document.createElement('div');
        slide.className = 'swiper-slide hero__slide';
        slide.style.backgroundImage = `url(${image.url})`;
        swiperWrapper.appendChild(slide);
      });
    }
    
    // Inicializar Swiper
    if (typeof Swiper !== 'undefined') {
      this.swiper = new Swiper('.hero__slider', {
        loop: true,
        effect: 'fade',
        fadeEffect: {
          crossFade: true
        },
        autoplay: {
          delay: 5000,
          disableOnInteraction: false
        },
        speed: 1000
      });
    }
    
    // Scroll indicator
    this.setupScrollIndicator();
  },
  
  setupScrollIndicator() {
    const indicator = document.querySelector('.hero__scroll-indicator');
    if (indicator) {
      indicator.addEventListener('click', () => {
        const nextSection = document.querySelector('.destinations');
        if (nextSection) {
          nextSection.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }
};


// ============================
// DESTINATIONS GRID
// ============================

const DestinationsGrid = {
  container: null,
  
  init() {
    this.container = document.getElementById('destinationsGrid');
    if (!this.container) return;
    
    this.loadDestinations();
  },
  
  loadDestinations() {
    // Obtener rutas de localStorage
    let rutas = Storage.obtener('rutas');
    
    // Si no hay datos, mostrar skeleton y luego cargar
    if (!rutas || rutas.length === 0) {
      this.showSkeletons(6);
      // Intentar recargar datos
      Storage.inicializarDatos().then(() => {
        rutas = Storage.obtener('rutas');
        if (rutas && rutas.length > 0) {
          this.renderDestinations(rutas.slice(0, 6));
        }
      });
      return;
    }
    
    // Mostrar solo las primeras 6 rutas
    this.renderDestinations(rutas.slice(0, 6));
  },
  
  renderDestinations(rutas) {
    if (!this.container) return;
    
    this.container.innerHTML = rutas.map(ruta => this.createDestinationCard(ruta)).join('');
    
    // Aplicar lazy loading a las imágenes nuevas
    if (typeof LazyLoader !== 'undefined') {
      LazyLoader.observeNew(this.container);
    }
  },
  
  createDestinationCard(ruta) {
    // Obtener imagen principal
    const imagen = ruta.galeria && ruta.galeria.length > 0 
      ? ruta.galeria[0] 
      : 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600';
    
    // Traducir tipo a español
    const tipoLabels = {
      'playa': 'Playa',
      'bosque': 'Bosque',
      'reserva': 'Reserva',
      'historico': 'Histórico',
      'arqueologico': 'Arqueológico',
      'mixto': 'Aventura'
    };
    
    const tipoLabel = tipoLabels[ruta.tipo] || ruta.tipo;
    
    return `
      <article class="destination-card" data-id="${ruta.id}">
        <div class="destination-card__image">
          <img data-src="${imagen}" alt="${ruta.nombre}" class="lazy">
        </div>
        <div class="destination-card__overlay"></div>
        <div class="destination-card__content">
          <span class="destination-card__badge">${tipoLabel}</span>
          <h3 class="destination-card__title">${ruta.nombre}</h3>
          <p class="destination-card__description">${ruta.descripcionCorta}</p>
          <div class="destination-card__meta">
            <span><i class="fas fa-clock"></i> ${ruta.duracion}</span>
            <span><i class="fas fa-signal"></i> ${ruta.dificultad}</span>
          </div>
          <a href="rutas.html?id=${ruta.id}" class="destination-card__link">
            Explorar <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </article>
    `;
  },
  
  showSkeletons(count) {
    if (!this.container) return;
    
    const skeletons = Array(count).fill(`
      <article class="destination-card skeleton">
        <div class="skeleton__image"></div>
        <div class="skeleton__content">
          <div class="skeleton__badge"></div>
          <div class="skeleton__title"></div>
          <div class="skeleton__text"></div>
        </div>
      </article>
    `).join('');
    
    this.container.innerHTML = skeletons;
  }
};


// ============================
// IMPACT COUNTERS
// ============================

const ImpactCounters = {
  counters: [],
  animated: false,
  
  init() {
    this.counters = document.querySelectorAll('.impact__number');
    if (this.counters.length === 0) return;
    
    // Usar IntersectionObserver para animar cuando sea visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animated) {
          this.animateCounters();
          this.animated = true;
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });
    
    const impactSection = document.querySelector('.impact');
    if (impactSection) {
      observer.observe(impactSection);
    }
  },
  
  animateCounters() {
    this.counters.forEach(counter => {
      const target = parseInt(counter.dataset.target) || 0;
      const duration = 2000;
      const start = 0;
      const startTime = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        const current = Math.floor(start + (target - start) * easeOut);
        counter.textContent = current.toLocaleString('es-EC');
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };
      
      requestAnimationFrame(updateCounter);
    });
  }
};


// ============================
// TESTIMONIALS SLIDER
// ============================

const TestimonialsSlider = {
  swiper: null,
  container: null,
  
  init() {
    this.container = document.querySelector('.testimonials__slider .swiper-wrapper');
    if (!this.container) return;
    
    this.loadTestimonials();
  },
  
  loadTestimonials() {
    let testimonios = Storage.obtener('testimonios');
    
    if (!testimonios || testimonios.length === 0) {
      // Datos de respaldo si no hay en localStorage
      testimonios = [
        {
          nombre: "María García",
          ubicacion: "Quito, Ecuador",
          foto: "https://i.pravatar.cc/150?img=1",
          comentario: "Una experiencia inolvidable. Los manglares de Jambelí son un tesoro natural que todos deberían conocer. El guía fue excepcional.",
          calificacion: 5,
          rutaVisitada: "Isla Jambelí"
        },
        {
          nombre: "Carlos Mendoza",
          ubicacion: "Guayaquil, Ecuador",
          foto: "https://i.pravatar.cc/150?img=3",
          comentario: "El Bosque Petrificado de Puyango superó todas mis expectativas. Ver fósiles de millones de años es realmente impresionante.",
          calificacion: 5,
          rutaVisitada: "Bosque Puyango"
        },
        {
          nombre: "Ana Lucía Torres",
          ubicacion: "Cuenca, Ecuador",
          foto: "https://i.pravatar.cc/150?img=5",
          comentario: "Zaruma es un pueblo mágico. La arquitectura colonial, el café y la hospitalidad de su gente hacen de este destino algo único.",
          calificacion: 5,
          rutaVisitada: "Zaruma Colonial"
        }
      ];
    }
    
    this.renderTestimonials(testimonios);
    this.initSwiper();
  },
  
  renderTestimonials(testimonios) {
    if (!this.container) return;
    
    this.container.innerHTML = testimonios.map(testimonio => this.createTestimonialCard(testimonio)).join('');
  },
  
  createTestimonialCard(testimonio) {
    const stars = '★'.repeat(testimonio.calificacion) + '☆'.repeat(5 - testimonio.calificacion);
    
    return `
      <div class="swiper-slide">
        <article class="testimonial-card">
          <div class="testimonial-card__quote">"</div>
          <p class="testimonial-card__text">${testimonio.comentario}</p>
          <footer class="testimonial-card__footer">
            <img src="${testimonio.foto}" alt="${testimonio.nombre}" class="testimonial-card__avatar">
            <div class="testimonial-card__info">
              <h4>${testimonio.nombre}</h4>
              <p>${testimonio.ubicacion} · ${testimonio.rutaVisitada}</p>
            </div>
            <div class="testimonial-card__rating">${stars}</div>
          </footer>
        </article>
      </div>
    `;
  },
  
  initSwiper() {
    if (typeof Swiper !== 'undefined') {
      this.swiper = new Swiper('.testimonials__slider', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 6000,
          disableOnInteraction: false
        },
        navigation: {
          nextEl: '.testimonials__next',
          prevEl: '.testimonials__prev'
        },
        breakpoints: {
          768: {
            slidesPerView: 2
          },
          1024: {
            slidesPerView: 3
          }
        }
      });
    }
  }
};


// ============================
// BLOG PREVIEW
// ============================

const BlogPreview = {
  container: null,
  
  init() {
    this.container = document.getElementById('blogPreviewGrid');
    if (!this.container) return;
    
    this.loadPosts();
  },
  
  loadPosts() {
    let posts = Storage.obtener('blog_posts');
    
    if (!posts || posts.length === 0) {
      // Datos de respaldo
      posts = [
        {
          id: 1,
          titulo: "Guía completa para observación de aves en El Oro",
          slug: "guia-observacion-aves",
          categoria: "Aviturismo",
          fechaPublicacion: "2025-01-15",
          imagenPortada: "https://images.unsplash.com/photo-1579380656108-f98e4df8ea62?w=600",
          extracto: "Descubre los mejores lugares para avistar las más de 300 especies de aves que habitan en la provincia.",
          autor: {
            nombre: "Dra. Patricia Vásquez",
            foto: "https://i.pravatar.cc/150?img=49"
          },
          tiempoLectura: 8
        },
        {
          id: 2,
          titulo: "Los secretos del Bosque Petrificado de Puyango",
          slug: "secretos-puyango",
          categoria: "Naturaleza",
          fechaPublicacion: "2025-01-10",
          imagenPortada: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=600",
          extracto: "Un viaje de millones de años atrás para conocer la historia geológica más fascinante del Ecuador.",
          autor: {
            nombre: "Geól. Roberto Campoverde",
            foto: "https://i.pravatar.cc/150?img=68"
          },
          tiempoLectura: 6
        },
        {
          id: 3,
          titulo: "Zaruma: patrimonio y tradición cafetera",
          slug: "zaruma-patrimonio-cafe",
          categoria: "Cultura",
          fechaPublicacion: "2025-01-05",
          imagenPortada: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
          extracto: "Recorre las calles coloniales de Zaruma y descubre por qué es considerada una de las ciudades más hermosas del Ecuador.",
          autor: {
            nombre: "Hist. Carmen Espinoza",
            foto: "https://i.pravatar.cc/150?img=47"
          },
          tiempoLectura: 5
        }
      ];
    }
    
    // Mostrar solo los primeros 3 posts
    this.renderPosts(posts.slice(0, 3));
  },
  
  renderPosts(posts) {
    if (!this.container) return;
    
    this.container.innerHTML = posts.map(post => this.createBlogCard(post)).join('');
    
    // Aplicar lazy loading a las imágenes nuevas
    if (typeof LazyLoader !== 'undefined') {
      LazyLoader.observeNew(this.container);
    }
  },
  
  createBlogCard(post) {
    // Formatear fecha
    const fecha = new Date(post.fechaPublicacion);
    const fechaFormateada = fecha.toLocaleDateString('es-EC', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    
    return `
      <article class="blog-card">
        <div class="blog-card__image">
          <img data-src="${post.imagenPortada}" alt="${post.titulo}" class="lazy">
          <span class="blog-card__category">${post.categoria}</span>
        </div>
        <div class="blog-card__content">
          <div class="blog-card__meta">
            <span><i class="far fa-calendar"></i> ${fechaFormateada}</span>
            <span><i class="far fa-clock"></i> ${post.tiempoLectura} min</span>
          </div>
          <h3 class="blog-card__title">
            <a href="blog-post.html?slug=${post.slug}">${post.titulo}</a>
          </h3>
          <p class="blog-card__excerpt">${post.extracto}</p>
        </div>
        <footer class="blog-card__footer">
          <div class="blog-card__author">
            <img src="${post.autor.foto}" alt="${post.autor.nombre}">
            <span>${post.autor.nombre}</span>
          </div>
          <a href="blog-post.html?slug=${post.slug}" class="blog-card__link">
            Leer más <i class="fas fa-arrow-right"></i>
          </a>
        </footer>
      </article>
    `;
  }
};


// ============================
// EVENTS PREVIEW
// ============================

const EventsPreview = {
  container: null,
  
  init() {
    this.container = document.getElementById('eventsPreviewGrid');
    if (!this.container) return;
    
    this.loadEvents();
  },
  
  loadEvents() {
    let eventos = Storage.obtener('eventos');
    let rutas = Storage.obtener('rutas');
    
    if (!eventos || eventos.length === 0) {
      // Datos de respaldo
      eventos = [
        {
          id: 1,
          rutaId: 1,
          fecha: "2026-01-25",
          horaInicio: "07:00",
          horaFin: "17:00",
          cuposTotales: 15,
          cuposDisponibles: 8,
          precio: 45,
          guia: {
            nombre: "Carlos Medina"
          }
        },
        {
          id: 2,
          rutaId: 4,
          fecha: "2026-01-28",
          horaInicio: "06:30",
          horaFin: "15:00",
          cuposTotales: 20,
          cuposDisponibles: 12,
          precio: 35,
          guia: {
            nombre: "María Suárez"
          }
        },
        {
          id: 3,
          rutaId: 5,
          fecha: "2026-02-01",
          horaInicio: "08:00",
          horaFin: "18:00",
          cuposTotales: 12,
          cuposDisponibles: 3,
          precio: 55,
          guia: {
            nombre: "Pedro Aguilar"
          }
        }
      ];
      
      rutas = [
        { id: 1, nombre: "Isla Jambelí y Manglares" },
        { id: 4, nombre: "Bosque Petrificado de Puyango" },
        { id: 5, nombre: "Zaruma Colonial" }
      ];
    }
    
    // Ordenar eventos por fecha y mostrar los próximos 3
    const eventosOrdenados = eventos
      .filter(e => new Date(e.fecha) >= new Date())
      .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
      .slice(0, 3);
    
    this.renderEvents(eventosOrdenados, rutas);
  },
  
  renderEvents(eventos, rutas) {
    if (!this.container) return;
    
    this.container.innerHTML = eventos.map(evento => {
      const ruta = rutas.find(r => r.id === evento.rutaId) || { nombre: 'Tour Especial' };
      return this.createEventCard(evento, ruta);
    }).join('');
  },
  
  createEventCard(evento, ruta) {
    const fecha = new Date(evento.fecha);
    const dia = fecha.getDate();
    const mes = fecha.toLocaleDateString('es-EC', { month: 'short' }).toUpperCase();
    
    // Determinar estado de cupos
    const porcentajeCupos = (evento.cuposDisponibles / evento.cuposTotales) * 100;
    let cuposClass = '';
    let cuposTexto = 'Disponibles';
    
    if (porcentajeCupos <= 20) {
      cuposClass = 'event-card__cupos-badge--danger';
      cuposTexto = 'Últimos cupos';
    } else if (porcentajeCupos <= 50) {
      cuposClass = 'event-card__cupos-badge--warning';
      cuposTexto = 'Cupos limitados';
    }
    
    return `
      <article class="event-card">
        <header class="event-card__header">
          <div class="event-card__date">
            <span class="event-card__day">${dia}</span>
            <span class="event-card__month">${mes}</span>
          </div>
          <div class="event-card__info">
            <h3>${ruta.nombre}</h3>
            <span class="event-card__route">
              <i class="fas fa-map-marker-alt"></i> El Oro, Ecuador
            </span>
          </div>
        </header>
        <div class="event-card__content">
          <div class="event-card__details">
            <span class="event-card__detail">
              <i class="far fa-clock"></i> ${evento.horaInicio} - ${evento.horaFin}
            </span>
            <span class="event-card__detail">
              <i class="fas fa-user-tie"></i> ${evento.guia.nombre}
            </span>
          </div>
          <div class="event-card__cupos">
            <span>${evento.cuposDisponibles} de ${evento.cuposTotales} cupos</span>
            <span class="event-card__cupos-badge ${cuposClass}">${cuposTexto}</span>
          </div>
        </div>
        <footer class="event-card__footer">
          <span class="event-card__price">$${evento.precio} <span>/persona</span></span>
          <a href="calendario.html?evento=${evento.id}" class="btn btn--sm btn--primary">Reservar</a>
        </footer>
      </article>
    `;
  }
};


// ============================
// EXPORTAR MÓDULOS
// ============================

// Los módulos están disponibles globalmente
window.HeroSlider = HeroSlider;
window.DestinationsGrid = DestinationsGrid;
window.ImpactCounters = ImpactCounters;
window.TestimonialsSlider = TestimonialsSlider;
window.BlogPreview = BlogPreview;
window.EventsPreview = EventsPreview;
