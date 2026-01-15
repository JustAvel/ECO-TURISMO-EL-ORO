/* ============================================
   ECOTURISMO EL ORO - PATRIMONIO JAVASCRIPT
   Funcionalidades para la página de patrimonio
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  PatrimonioPage.init();
});


const PatrimonioPage = {
  
  init() {
    this.loadHeritageCities();
    this.loadTimeline();
    this.loadGastronomy();
    this.loadFestivities();
    
    // Inicializar Swiper después de un breve delay para asegurar que el DOM esté listo
    setTimeout(() => {
      this.initFestivitiesSwiper();
    }, 100);
    
    console.log('🏛️ Patrimonio page initialized');
  },
  
  loadHeritageCities() {
    const container = document.getElementById('heritageCitiesGrid');
    if (!container) return;
    
    const cities = [
      {
        id: 1,
        nombre: "Zaruma",
        subtitulo: "Patrimonio Cultural del Ecuador",
        descripcion: "Ciudad colonial fundada en 1549, famosa por su arquitectura de madera, sus calles empedradas y el exquisito café de altura.",
        imagenUrl: "https://images.unsplash.com/photo-1569996080485-88ea34ef6755?w=800",
        badge: "Patrimonio Nacional",
        highlights: ["Arquitectura colonial", "Café de altura", "Miradores"],
        link: "rutas.html?destino=zaruma"
      },
      {
        id: 2,
        nombre: "Portovelo",
        subtitulo: "La Cuna del Oro Ecuatoriano",
        descripcion: "Centro histórico minero que guarda la memoria de la época dorada de la minería en Ecuador. Túneles, museos y paisajes únicos.",
        imagenUrl: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800",
        badge: "Historia Minera",
        highlights: ["Túneles históricos", "Museo minero", "Río Amarillo"],
        link: "rutas.html?destino=portovelo"
      },
      {
        id: 3,
        nombre: "Piñas",
        subtitulo: "Orquideario de los Andes",
        descripcion: "Conocida como la 'Ciudad Orquídea', alberga una increíble diversidad de especies y es puerta de entrada al bosque nublado.",
        imagenUrl: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?w=800",
        badge: "Biodiversidad",
        highlights: ["Orquídeas nativas", "Cascadas", "Artesanías"],
        link: "rutas.html?destino=pinas"
      }
    ];
    
    container.innerHTML = cities.map(city => `
      <article class="heritage-card">
        <div class="heritage-card__image">
          <img src="${city.imagenUrl}" alt="${city.nombre}" loading="lazy">
          <span class="heritage-card__badge">${city.badge}</span>
        </div>
        <div class="heritage-card__content">
          <h3 class="heritage-card__title">${city.nombre}</h3>
          <p class="heritage-card__subtitle">${city.subtitulo}</p>
          <p class="heritage-card__description">${city.descripcion}</p>
          <div class="heritage-card__highlights">
            ${city.highlights.map(h => `
              <span class="heritage-card__highlight">
                <i class="fas fa-check"></i> ${h}
              </span>
            `).join('')}
          </div>
          <a href="${city.link}" class="heritage-card__link">
            Explorar <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </article>
    `).join('');
  },
  
  loadTimeline() {
    const container = document.getElementById('historyTimeline');
    if (!container) return;
    
    const events = [
      {
        year: "1549",
        title: "Fundación de Zaruma",
        description: "Los españoles fundan Zaruma como centro minero, iniciando la extracción de oro que daría nombre a la provincia."
      },
      {
        year: "1824",
        title: "Creación de la Provincia",
        description: "El Oro se establece como provincia independiente, con Machala como su capital."
      },
      {
        year: "1880",
        title: "Fiebre del Oro",
        description: "Llegan compañías mineras extranjeras. Portovelo se convierte en el centro minero más importante del país."
      },
      {
        year: "1950",
        title: "Auge Bananero",
        description: "El Oro se transforma en la capital bananera del mundo, diversificando su economía."
      },
      {
        year: "1990",
        title: "Declaratoria Patrimonial",
        description: "Zaruma es declarada Patrimonio Cultural del Ecuador por su valor arquitectónico e histórico."
      }
    ];
    
    container.innerHTML = events.map(event => `
      <div class="timeline-item">
        <div class="timeline-item__dot"></div>
        <div class="timeline-item__content">
          <span class="timeline-item__year">${event.year}</span>
          <h3 class="timeline-item__title">${event.title}</h3>
          <p class="timeline-item__description">${event.description}</p>
        </div>
      </div>
    `).join('');
  },
  
  loadGastronomy() {
    const container = document.getElementById('gastronomyGrid');
    if (!container) return;
    
    const dishes = [
      {
        nombre: "Tigrillo",
        origen: "Zaruma",
        descripcion: "Plátano verde majado con queso, huevo y chicharrón. El desayuno tradicional orense.",
        imagenUrl: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600"
      },
      {
        nombre: "Ceviche de Concha",
        origen: "Machala",
        descripcion: "Conchas negras marinadas en limón con cebolla, tomate y cilantro. Manjar del Pacífico.",
        imagenUrl: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=600"
      },
      {
        nombre: "Café de Zaruma",
        origen: "Zona Alta",
        descripcion: "Café arábigo de altura, cultivado a más de 1200 msnm. Reconocido internacionalmente.",
        imagenUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600"
      },
      {
        nombre: "Repe Lojano-Orense",
        origen: "Región Fronteriza",
        descripcion: "Sopa cremosa de guineo verde con quesillo. Alimento reconfortante de la sierra sur.",
        imagenUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600"
      }
    ];
    
    container.innerHTML = dishes.map(dish => `
      <article class="gastronomy-card">
        <div class="gastronomy-card__image">
          <img src="${dish.imagenUrl}" alt="${dish.nombre}" loading="lazy">
        </div>
        <div class="gastronomy-card__content">
          <h3 class="gastronomy-card__title">${dish.nombre}</h3>
          <p class="gastronomy-card__origin"><i class="fas fa-map-marker-alt"></i> ${dish.origen}</p>
          <p class="gastronomy-card__description">${dish.descripcion}</p>
        </div>
      </article>
    `).join('');
  },
  
  loadFestivities() {
    const container = document.getElementById('festivitiesWrapper');
    if (!container) return;
    
    const festivities = [
      {
        nombre: "Feria Mundial del Banano",
        mes: "Septiembre",
        ubicacion: "Machala",
        descripcion: "La celebración más grande de El Oro. Desfiles, concursos, elección de reina y muestras culturales durante una semana.",
        imagenUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800"
      },
      {
        nombre: "Fiestas de la Virgen del Carmen",
        mes: "Julio",
        ubicacion: "Zaruma",
        descripcion: "Procesiones religiosas, bandas de pueblo, juegos pirotécnicos y gastronomía tradicional.",
        imagenUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800"
      },
      {
        nombre: "Festival del Cacao",
        mes: "Octubre",
        ubicacion: "Varios cantones",
        descripcion: "Celebración del cacao fino de aroma. Degustaciones, talleres de chocolate y feria de productores.",
        imagenUrl: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=800"
      },
      {
        nombre: "Carnaval Orense",
        mes: "Febrero",
        ubicacion: "Toda la provincia",
        descripcion: "Comparsas, música, baile y la tradicional guerra de agua que une a todas las comunidades.",
        imagenUrl: "https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?w=800"
      },
      {
        nombre: "Festival de las Orquídeas",
        mes: "Noviembre",
        ubicacion: "Piñas",
        descripcion: "Exposición de más de 300 especies de orquídeas, tours botánicos y concursos de fotografía.",
        imagenUrl: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?w=800"
      }
    ];
    
    container.innerHTML = festivities.map(festivity => `
      <div class="swiper-slide">
        <article class="festivity-card">
          <div class="festivity-card__image">
            <img src="${festivity.imagenUrl}" alt="${festivity.nombre}" loading="lazy">
            <span class="festivity-card__month">${festivity.mes}</span>
          </div>
          <div class="festivity-card__content">
            <span class="festivity-card__location">
              <i class="fas fa-map-marker-alt"></i> ${festivity.ubicacion}
            </span>
            <h3 class="festivity-card__title">${festivity.nombre}</h3>
            <p class="festivity-card__description">${festivity.descripcion}</p>
            <a href="calendario.html?tipo=festival" class="festivity-card__link">
              Ver en calendario <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </article>
      </div>
    `).join('');
  },
  
  initFestivitiesSwiper() {
    if (typeof Swiper === 'undefined') {
      console.warn('Swiper not loaded');
      return;
    }
    
    new Swiper('.festivities-swiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      pagination: {
        el: '.swiper-pagination',
        clickable: true
      },
      navigation: {
        prevEl: '.festivities__nav--prev',
        nextEl: '.festivities__nav--next'
      },
      breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20
        },
        1024: {
          slidesPerView: 3,
          spaceBetween: 30
        }
      }
    });
  }
};


window.PatrimonioPage = PatrimonioPage;
