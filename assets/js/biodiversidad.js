/* ============================================
   ECOTURISMO EL ORO - BIODIVERSIDAD JAVASCRIPT
   Funcionalidades para la página de biodiversidad
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  BiodiversidadPage.init();
});


const BiodiversidadPage = {
  especies: [],
  currentCategory: 'aves',
  
  init() {
    this.loadEspecies();
    this.setupTabs();
    this.setupStats();
    
    console.log('🦜 Biodiversidad page initialized');
  },
  
  loadEspecies() {
    // Obtener especies del localStorage
    this.especies = Storage.obtener('especies') || [];
    
    if (this.especies.length === 0) {
      // Datos de respaldo
      this.especies = this.getDefaultSpecies();
    }
    
    // Renderizar la categoría inicial
    this.renderCategory('aves');
  },
  
  getDefaultSpecies() {
    return [
      // Aves
      {
        id: 1,
        nombreComun: "Tucán del Chocó",
        nombreCientifico: "Ramphastos brevis",
        categoria: "aves",
        imagen: "https://images.unsplash.com/photo-1544923246-77307dd628b0?w=600",
        estadoConservacion: "NT",
        estadoNombre: "Casi Amenazada",
        descripcion: "Ave emblemática de los bosques húmedos del Chocó biogeográfico. Su colorido pico puede medir hasta 15 cm.",
        dondeAvistar: "Reserva Buenaventura",
        likes: 245
      },
      {
        id: 2,
        nombreComun: "Colibrí Estrella del Oro",
        nombreCientifico: "Boissonneaua jardini",
        categoria: "aves",
        imagen: "https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Colibrí de plumaje brillante, endémico de los bosques nublados de la región.",
        dondeAvistar: "Bosque Nublado Zaruma",
        likes: 189
      },
      {
        id: 3,
        nombreComun: "Fragata Real",
        nombreCientifico: "Fregata magnificens",
        categoria: "aves",
        imagen: "https://images.unsplash.com/photo-1480044965905-02098d419e96?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Majestuosa ave marina conocida por el saco gular rojo de los machos durante el cortejo.",
        dondeAvistar: "Isla Jambelí",
        likes: 156
      },
      {
        id: 4,
        nombreComun: "Perico Cachetigris",
        nombreCientifico: "Brotogeris pyrrhoptera",
        categoria: "aves",
        imagen: "https://images.unsplash.com/photo-1559564484-e48b3e040ff4?w=600",
        estadoConservacion: "EN",
        estadoNombre: "En Peligro",
        descripcion: "Pequeño loro endémico del suroeste de Ecuador, actualmente en peligro de extinción.",
        dondeAvistar: "Bosque Seco Arenillas",
        likes: 312
      },
      
      // Flora
      {
        id: 5,
        nombreComun: "Ceibo",
        nombreCientifico: "Ceiba trichistandra",
        categoria: "flora",
        imagen: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Árbol emblemático del bosque seco, puede alcanzar más de 30 metros de altura.",
        dondeAvistar: "Bosque Petrificado Puyango",
        likes: 98
      },
      {
        id: 6,
        nombreComun: "Orquídea Vampiro",
        nombreCientifico: "Dracula vampira",
        categoria: "flora",
        imagen: "https://images.unsplash.com/photo-1566907234692-3c287fb9de92?w=600",
        estadoConservacion: "VU",
        estadoNombre: "Vulnerable",
        descripcion: "Orquídea única con forma que recuerda a un murciélago, propia de bosques nublados.",
        dondeAvistar: "Reserva Buenaventura",
        likes: 267
      },
      {
        id: 7,
        nombreComun: "Mangle Rojo",
        nombreCientifico: "Rhizophora mangle",
        categoria: "flora",
        imagen: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Especie fundacional de los ecosistemas de manglar, vital para la vida costera.",
        dondeAvistar: "Manglares de Jambelí",
        likes: 145
      },
      {
        id: 8,
        nombreComun: "Guayacán",
        nombreCientifico: "Tabebuia chrysantha",
        categoria: "flora",
        imagen: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600",
        estadoConservacion: "NT",
        estadoNombre: "Casi Amenazada",
        descripcion: "Árbol de flores amarillas brillantes que florecen espectacularmente en temporada seca.",
        dondeAvistar: "Toda la provincia",
        likes: 203
      },
      
      // Reptiles
      {
        id: 9,
        nombreComun: "Iguana Verde",
        nombreCientifico: "Iguana iguana",
        categoria: "reptiles",
        imagen: "https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Gran lagarto herbívoro común en zonas costeras y manglares de la región.",
        dondeAvistar: "Isla Jambelí, Manglares",
        likes: 178
      },
      {
        id: 10,
        nombreComun: "Tortuga Verde del Pacífico",
        nombreCientifico: "Chelonia mydas",
        categoria: "reptiles",
        imagen: "https://images.unsplash.com/photo-1591025207163-942350e47db2?w=600",
        estadoConservacion: "EN",
        estadoNombre: "En Peligro",
        descripcion: "Tortuga marina que anida en las playas de El Oro, especie protegida internacionalmente.",
        dondeAvistar: "Playas de Santa Rosa",
        likes: 345
      },
      {
        id: 11,
        nombreComun: "Cocodrilo Americano",
        nombreCientifico: "Crocodylus acutus",
        categoria: "reptiles",
        imagen: "https://images.unsplash.com/photo-1564395344584-96d5f8d52b0b?w=600",
        estadoConservacion: "VU",
        estadoNombre: "Vulnerable",
        descripcion: "Gran reptil que habita en estuarios y manglares, puede alcanzar hasta 6 metros.",
        dondeAvistar: "Esteros de Arenillas",
        likes: 234
      },
      
      // Fauna
      {
        id: 12,
        nombreComun: "Mono Capuchino",
        nombreCientifico: "Cebus aequatorialis",
        categoria: "fauna",
        imagen: "https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?w=600",
        estadoConservacion: "EN",
        estadoNombre: "En Peligro",
        descripcion: "Primate endémico del Ecuador occidental, muy inteligente y social.",
        dondeAvistar: "Reserva Buenaventura",
        likes: 289
      },
      {
        id: 13,
        nombreComun: "Delfín Nariz de Botella",
        nombreCientifico: "Tursiops truncatus",
        categoria: "fauna",
        imagen: "https://images.unsplash.com/photo-1564731071754-001b53a902fb?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Cetáceo carismático que frecuenta las aguas costeras de El Oro.",
        dondeAvistar: "Canal de Jambelí",
        likes: 412
      },
      {
        id: 14,
        nombreComun: "Cangrejo Rojo del Manglar",
        nombreCientifico: "Ucides occidentalis",
        categoria: "fauna",
        imagen: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=600",
        estadoConservacion: "VU",
        estadoNombre: "Vulnerable",
        descripcion: "Crustáceo emblemático de los manglares, importante recurso para las comunidades locales.",
        dondeAvistar: "Manglares de Jambelí",
        likes: 167
      },
      {
        id: 15,
        nombreComun: "Perezoso de Dos Dedos",
        nombreCientifico: "Choloepus hoffmanni",
        categoria: "fauna",
        imagen: "https://images.unsplash.com/photo-1577936716176-1dcb9e4c4d74?w=600",
        estadoConservacion: "LC",
        estadoNombre: "Preocupación Menor",
        descripcion: "Mamífero arborícola nocturno que habita en los bosques húmedos de la región.",
        dondeAvistar: "Reserva Buenaventura",
        likes: 356
      }
    ];
  },
  
  setupTabs() {
    const tabs = document.querySelectorAll('.tabs__btn');
    
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const category = tab.dataset.tab;
        
        // Actualizar estado activo
        tabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        
        // Mostrar panel correspondiente
        document.querySelectorAll('.tabs__panel').forEach(panel => {
          panel.classList.remove('active');
        });
        document.getElementById(`panel-${category}`).classList.add('active');
        
        // Renderizar especies
        this.renderCategory(category);
        this.currentCategory = category;
      });
    });
  },
  
  renderCategory(category) {
    const grid = document.getElementById(`${category}Grid`);
    if (!grid) return;
    
    const speciesList = this.especies.filter(e => e.categoria === category);
    
    // Obtener likes del usuario
    const userLikes = this.getUserLikes();
    
    grid.innerHTML = speciesList.map(species => 
      this.createSpeciesCard(species, userLikes.includes(species.id))
    ).join('');
    
    // Setup eventos
    this.setupCardEvents(grid);
  },
  
  createSpeciesCard(species, isLiked = false) {
    const statusClass = {
      'LC': 'species-card__status--lc',
      'NT': 'species-card__status--nt',
      'VU': 'species-card__status--vu',
      'EN': 'species-card__status--en'
    };
    
    return `
      <article class="species-card" data-id="${species.id}">
        <div class="species-card__image">
          <img src="${species.imagen}" alt="${species.nombreComun}" loading="lazy">
          <span class="species-card__status ${statusClass[species.estadoConservacion] || ''}">
            ${species.estadoConservacion}
          </span>
        </div>
        <div class="species-card__content">
          <h3 class="species-card__name">${species.nombreComun}</h3>
          <p class="species-card__scientific">${species.nombreCientifico}</p>
          <p class="species-card__location">
            <i class="fas fa-map-marker-alt"></i> ${species.dondeAvistar}
          </p>
          <div class="species-card__footer">
            <button class="species-card__likes ${isLiked ? 'liked' : ''}" data-id="${species.id}">
              <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
              <span>${species.likes}</span>
            </button>
            <a href="#" class="species-card__learn" data-action="view" data-id="${species.id}">
              Ver más <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  },
  
  setupCardEvents(container) {
    // Likes
    container.querySelectorAll('.species-card__likes').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.toggleLike(parseInt(btn.dataset.id), btn);
      });
    });
    
    // Ver detalles
    container.querySelectorAll('[data-action="view"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.openSpeciesModal(parseInt(link.dataset.id));
      });
    });
    
    // Click en card
    container.querySelectorAll('.species-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (!e.target.closest('button') && !e.target.closest('a')) {
          this.openSpeciesModal(parseInt(card.dataset.id));
        }
      });
    });
  },
  
  toggleLike(id, btn) {
    const userLikes = this.getUserLikes();
    const species = this.especies.find(s => s.id === id);
    
    if (!species) return;
    
    if (userLikes.includes(id)) {
      // Quitar like
      const index = userLikes.indexOf(id);
      userLikes.splice(index, 1);
      species.likes--;
      btn.classList.remove('liked');
      btn.querySelector('i').className = 'far fa-heart';
    } else {
      // Agregar like
      userLikes.push(id);
      species.likes++;
      btn.classList.add('liked');
      btn.querySelector('i').className = 'fas fa-heart';
    }
    
    // Actualizar contador
    btn.querySelector('span').textContent = species.likes;
    
    // Guardar en localStorage
    localStorage.setItem('ecoturismo_species_likes', JSON.stringify(userLikes));
  },
  
  getUserLikes() {
    try {
      return JSON.parse(localStorage.getItem('ecoturismo_species_likes')) || [];
    } catch {
      return [];
    }
  },
  
  openSpeciesModal(id) {
    const species = this.especies.find(s => s.id === id);
    if (!species) return;
    
    const modal = document.getElementById('speciesModal');
    const content = document.getElementById('speciesModalContent');
    
    if (!modal || !content) return;
    
    const statusClass = {
      'LC': 'species-card__status--lc',
      'NT': 'species-card__status--nt',
      'VU': 'species-card__status--vu',
      'EN': 'species-card__status--en'
    };
    
    content.innerHTML = `
      <div class="species-detail">
        <img src="${species.imagen}" alt="${species.nombreComun}" class="species-detail__image">
        <h2 class="species-detail__name">${species.nombreComun}</h2>
        <p class="species-detail__scientific">${species.nombreCientifico}</p>
        <span class="species-detail__status ${statusClass[species.estadoConservacion] || ''}">
          ${species.estadoNombre}
        </span>
        <p class="species-detail__description">${species.descripcion}</p>
        
        <div class="species-detail__info">
          <div class="species-detail__info-item">
            <span>Categoría</span>
            <span>${this.getCategoryName(species.categoria)}</span>
          </div>
          <div class="species-detail__info-item">
            <span>Estado UICN</span>
            <span>${species.estadoConservacion} - ${species.estadoNombre}</span>
          </div>
          <div class="species-detail__info-item">
            <span>Dónde avistar</span>
            <span>${species.dondeAvistar}</span>
          </div>
          <div class="species-detail__info-item">
            <span>Popularidad</span>
            <span><i class="fas fa-heart" style="color: var(--color-error);"></i> ${species.likes} likes</span>
          </div>
        </div>
        
        <div class="species-detail__actions">
          <a href="rutas.html" class="btn btn--primary">
            <i class="fas fa-route"></i> Ver Rutas
          </a>
          <button class="btn btn--outline" data-close>
            Cerrar
          </button>
        </div>
      </div>
    `;
    
    // Setup close button
    content.querySelector('[data-close]').addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
    
    // Mostrar modal
    modal.classList.add('active');
    document.body.classList.add('no-scroll');
    
    // Registrar vista
    if (typeof Vistas !== 'undefined') {
      Vistas.registrar('especie', id);
    }
  },
  
  getCategoryName(category) {
    const names = {
      'aves': 'Aves',
      'flora': 'Flora',
      'reptiles': 'Reptiles y Anfibios',
      'fauna': 'Mamíferos y Otros'
    };
    return names[category] || category;
  },
  
  setupStats() {
    const stats = document.querySelectorAll('.bio-stat__number');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
  },
  
  animateCounter(element) {
    const target = parseInt(element.dataset.target) || 0;
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    const updateCounter = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * easeOut);
      
      element.textContent = current.toLocaleString('es-EC');
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    };
    
    requestAnimationFrame(updateCounter);
  }
};


window.BiodiversidadPage = BiodiversidadPage;
