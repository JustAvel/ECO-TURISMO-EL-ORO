/* ============================================
   ECOTURISMO EL ORO - RUTAS PAGE JAVASCRIPT
   Funcionalidades para la página de rutas
   ============================================ */

// ============================
// INICIALIZACIÓN
// ============================

document.addEventListener('DOMContentLoaded', () => {
  RutasPage.init();
});


// ============================
// MÓDULO PRINCIPAL DE RUTAS
// ============================

const RutasPage = {
  rutas: [],
  filteredRutas: [],
  map: null,
  markers: [],
  currentView: 'grid',
  
  // Elementos DOM
  elements: {
    grid: null,
    loading: null,
    empty: null,
    count: null,
    sidebar: null,
    filterToggle: null,
    routeModal: null,
    reservationModal: null
  },
  
  // Filtros activos
  filters: {
    search: '',
    tipos: [],
    dificultades: [],
    duraciones: [],
    precioMax: 100
  },
  
  init() {
    this.cacheElements();
    this.loadRutas();
    this.setupEventListeners();
    this.checkUrlParams();
    
    console.log('🗺️ Rutas page initialized');
  },
  
  cacheElements() {
    this.elements = {
      grid: document.getElementById('rutasGrid'),
      loading: document.getElementById('rutasLoading'),
      empty: document.getElementById('rutasEmpty'),
      count: document.getElementById('rutasCount'),
      sidebar: document.getElementById('rutasSidebar'),
      filterToggle: document.getElementById('filterToggle'),
      mapContainer: document.getElementById('rutasMap'),
      routeModal: document.getElementById('routeModal'),
      reservationModal: document.getElementById('reservationModal'),
      sortSelect: document.getElementById('sortSelect'),
      searchInput: document.getElementById('searchInput'),
      priceRange: document.getElementById('priceRange'),
      priceValue: document.getElementById('priceValue')
    };
  },
  
  // Rutas predeterminadas para fallback
  rutasDefault: [
    {
      id: 1,
      nombre: "Manglares de Jambelí",
      tipo: "playa",
      ubicacion: "Archipiélago de Jambelí",
      descripcionCorta: "Explora los majestuosos manglares y observa pelícanos en su hábitat natural.",
      dificultad: "facil",
      duracion: "6 horas",
      precio: 45,
      rating: 4.8,
      imagenPrincipal: "https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800",
      galeria: ["https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=800"],
      coordenadas: { lat: -3.2716, lng: -80.0167 }
    },
    {
      id: 2,
      nombre: "Reserva Buenaventura",
      tipo: "bosque",
      ubicacion: "Piñas, El Oro",
      descripcionCorta: "Santuario de aves endémicas en el bosque nublado del sur ecuatoriano.",
      dificultad: "moderado",
      duracion: "8 horas",
      precio: 75,
      rating: 4.9,
      imagenPrincipal: "https://images.unsplash.com/photo-1511497584788-876760111969?w=800",
      galeria: ["https://images.unsplash.com/photo-1511497584788-876760111969?w=800"],
      coordenadas: { lat: -3.6833, lng: -79.6833 }
    },
    {
      id: 3,
      nombre: "Humedales de Arenillas",
      tipo: "playa",
      ubicacion: "Arenillas, El Oro",
      descripcionCorta: "Reserva ecológica con aves migratorias y paisajes costeros únicos.",
      dificultad: "facil",
      duracion: "5 horas",
      precio: 35,
      rating: 4.6,
      imagenPrincipal: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
      galeria: ["https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"],
      coordenadas: { lat: -3.5667, lng: -80.0667 }
    },
    {
      id: 4,
      nombre: "Bosque Petrificado de Puyango",
      tipo: "bosque",
      ubicacion: "Las Lajas - Puyango",
      descripcionCorta: "Viaja millones de años atrás entre árboles petrificados gigantes.",
      dificultad: "facil",
      duracion: "7 horas",
      precio: 55,
      rating: 4.7,
      imagenPrincipal: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=800",
      galeria: ["https://images.unsplash.com/photo-1476231682828-37e571bc172f?w=800"],
      coordenadas: { lat: -3.8833, lng: -80.0833 }
    },
    {
      id: 5,
      nombre: "Zaruma: Pueblo Mágico",
      tipo: "montaña",
      ubicacion: "Zaruma, El Oro",
      descripcionCorta: "Arquitectura colonial, minas históricas y el mejor café de altura.",
      dificultad: "facil",
      duracion: "10 horas",
      precio: 65,
      rating: 4.9,
      imagenPrincipal: "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=800",
      galeria: ["https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=800"],
      coordenadas: { lat: -3.6931, lng: -79.6108 }
    },
    {
      id: 6,
      nombre: "Cascadas de Manuel",
      tipo: "montaña",
      ubicacion: "Atahualpa, El Oro",
      descripcionCorta: "Aventura entre cascadas cristalinas y bosque subtropical.",
      dificultad: "dificil",
      duracion: "8 horas",
      precio: 85,
      rating: 4.8,
      imagenPrincipal: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800",
      galeria: ["https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800"],
      coordenadas: { lat: -3.5833, lng: -79.7500 }
    },
    {
      id: 7,
      nombre: "Isla del Amor",
      tipo: "playa",
      ubicacion: "Puerto Bolívar, El Oro",
      descripcionCorta: "Playas vírgenes, deportes acuáticos y atardeceres inolvidables.",
      dificultad: "facil",
      duracion: "8 horas",
      precio: 55,
      rating: 4.7,
      imagenPrincipal: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
      galeria: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800"],
      coordenadas: { lat: -3.2667, lng: -80.0000 }
    },
    {
      id: 8,
      nombre: "Santa Rosa: Bosque Seco",
      tipo: "bosque",
      ubicacion: "Santa Rosa, El Oro",
      descripcionCorta: "Ecosistema único de bosque seco tropical con fauna silvestre.",
      dificultad: "moderado",
      duracion: "6 horas",
      precio: 50,
      rating: 4.5,
      imagenPrincipal: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
      galeria: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800"],
      coordenadas: { lat: -3.4500, lng: -79.9667 }
    }
  ],
  
  loadRutas() {
    // Mostrar loading
    this.showLoading(true);
    
    // Intentar obtener rutas del localStorage
    let rutas = null;
    
    try {
      rutas = Storage.obtener(Storage.KEYS.RUTAS);
    } catch (e) {
      console.warn('Error al obtener rutas del storage:', e);
    }
    
    if (rutas && Array.isArray(rutas) && rutas.length > 0) {
      this.rutas = rutas;
      this.filteredRutas = [...this.rutas];
      this.renderRutas();
      this.showLoading(false);
    } else {
      // Usar rutas predeterminadas inmediatamente
      console.log('Cargando rutas predeterminadas...');
      this.rutas = this.rutasDefault;
      this.filteredRutas = [...this.rutas];
      
      // Guardar en storage para futuras visitas
      try {
        Storage.guardar(Storage.KEYS.RUTAS, this.rutasDefault);
      } catch (e) {
        console.warn('No se pudo guardar en storage:', e);
      }
      
      this.renderRutas();
      this.showLoading(false);
    }
  },
  
  setupEventListeners() {
    // Búsqueda
    if (this.elements.searchInput) {
      this.elements.searchInput.addEventListener('input', 
        Utils.debounce((e) => this.handleSearch(e.target.value), 300)
      );
    }
    
    // Filtros de tipo
    document.querySelectorAll('input[name="tipo"]').forEach(input => {
      input.addEventListener('change', () => this.handleFilterChange());
    });
    
    // Filtros de dificultad
    document.querySelectorAll('input[name="dificultad"]').forEach(input => {
      input.addEventListener('change', () => this.handleFilterChange());
    });
    
    // Filtros de duración
    document.querySelectorAll('input[name="duracion"]').forEach(input => {
      input.addEventListener('change', () => this.handleFilterChange());
    });
    
    // Rango de precio
    if (this.elements.priceRange) {
      this.elements.priceRange.addEventListener('input', (e) => {
        this.filters.precioMax = parseInt(e.target.value);
        this.elements.priceValue.textContent = `$${e.target.value}`;
        this.applyFilters();
      });
    }
    
    // Ordenamiento
    if (this.elements.sortSelect) {
      this.elements.sortSelect.addEventListener('change', (e) => {
        this.sortRutas(e.target.value);
      });
    }
    
    // Toggle de filtros (mobile)
    if (this.elements.filterToggle) {
      this.elements.filterToggle.addEventListener('click', () => {
        this.toggleSidebar();
      });
    }
    
    // Aplicar filtros (mobile)
    const applyBtn = document.getElementById('applyFilters');
    if (applyBtn) {
      applyBtn.addEventListener('click', () => {
        this.toggleSidebar();
      });
    }
    
    // Limpiar filtros
    const clearBtn = document.getElementById('clearFilters');
    const resetBtn = document.getElementById('resetFilters');
    
    if (clearBtn) clearBtn.addEventListener('click', () => this.clearFilters());
    if (resetBtn) resetBtn.addEventListener('click', () => this.clearFilters());
    
    // Vista (grid/list/map)
    document.querySelectorAll('.rutas-controls__view-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const view = e.currentTarget.dataset.view;
        this.changeView(view);
      });
    });
    
    // Cerrar modales
    document.querySelectorAll('[data-close]').forEach(el => {
      el.addEventListener('click', () => {
        this.closeModals();
      });
    });
    
    // Formulario de reserva
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
      reservationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleReservation(e.target);
      });
      
      // Actualizar resumen al cambiar personas
      const peopleSelect = document.getElementById('reservationPeople');
      if (peopleSelect) {
        peopleSelect.addEventListener('change', () => this.updateReservationSummary());
      }
    }
    
    // Crear overlay para filtros mobile
    this.createFilterOverlay();
  },
  
  createFilterOverlay() {
    const overlay = document.createElement('div');
    overlay.className = 'filter-overlay';
    overlay.id = 'filterOverlay';
    document.body.appendChild(overlay);
    
    overlay.addEventListener('click', () => this.toggleSidebar());
  },
  
  toggleSidebar() {
    const sidebar = this.elements.sidebar;
    const overlay = document.getElementById('filterOverlay');
    
    if (sidebar) {
      sidebar.classList.toggle('active');
      overlay?.classList.toggle('active');
      document.body.classList.toggle('no-scroll');
    }
  },
  
  handleSearch(value) {
    this.filters.search = value.toLowerCase();
    this.applyFilters();
  },
  
  handleFilterChange() {
    // Obtener tipos seleccionados
    this.filters.tipos = Array.from(
      document.querySelectorAll('input[name="tipo"]:checked')
    ).map(input => input.value);
    
    // Obtener dificultades seleccionadas
    this.filters.dificultades = Array.from(
      document.querySelectorAll('input[name="dificultad"]:checked')
    ).map(input => input.value);
    
    // Obtener duraciones seleccionadas
    this.filters.duraciones = Array.from(
      document.querySelectorAll('input[name="duracion"]:checked')
    ).map(input => input.value);
    
    this.applyFilters();
  },
  
  applyFilters() {
    this.filteredRutas = this.rutas.filter(ruta => {
      // Filtro de búsqueda
      if (this.filters.search) {
        const searchMatch = ruta.nombre.toLowerCase().includes(this.filters.search) ||
          ruta.descripcionCorta.toLowerCase().includes(this.filters.search) ||
          ruta.ubicacion.toLowerCase().includes(this.filters.search);
        if (!searchMatch) return false;
      }
      
      // Filtro de tipos
      if (this.filters.tipos.length > 0) {
        if (!this.filters.tipos.includes(ruta.tipo)) return false;
      }
      
      // Filtro de dificultad
      if (this.filters.dificultades.length > 0) {
        if (!this.filters.dificultades.includes(ruta.dificultad)) return false;
      }
      
      // Filtro de duración
      if (this.filters.duraciones.length > 0) {
        const duracionHoras = this.parseDuracion(ruta.duracion);
        let match = false;
        
        this.filters.duraciones.forEach(d => {
          if (d === 'corta' && duracionHoras <= 5) match = true;
          if (d === 'media' && duracionHoras > 5 && duracionHoras <= 8) match = true;
          if (d === 'larga' && duracionHoras > 8) match = true;
        });
        
        if (!match) return false;
      }
      
      // Filtro de precio
      if (ruta.precio > this.filters.precioMax) return false;
      
      return true;
    });
    
    this.renderRutas();
    this.updateCount();
    
    // Actualizar mapa si está visible
    if (this.currentView === 'map' && this.map) {
      this.updateMapMarkers();
    }
  },
  
  parseDuracion(duracion) {
    // Parsear strings como "8 horas", "1 día", etc.
    const match = duracion.match(/(\d+)/);
    if (match) {
      const num = parseInt(match[1]);
      if (duracion.includes('día')) return num * 10;
      return num;
    }
    return 5; // Default
  },
  
  clearFilters() {
    // Limpiar checkboxes
    document.querySelectorAll('.filter-checkbox input').forEach(input => {
      input.checked = false;
    });
    
    // Limpiar búsqueda
    if (this.elements.searchInput) {
      this.elements.searchInput.value = '';
    }
    
    // Resetear precio
    if (this.elements.priceRange) {
      this.elements.priceRange.value = 100;
      this.elements.priceValue.textContent = '$100';
    }
    
    // Resetear filtros
    this.filters = {
      search: '',
      tipos: [],
      dificultades: [],
      duraciones: [],
      precioMax: 100
    };
    
    this.filteredRutas = [...this.rutas];
    this.renderRutas();
    this.updateCount();
  },
  
  sortRutas(criteria) {
    switch (criteria) {
      case 'precio-asc':
        this.filteredRutas.sort((a, b) => a.precio - b.precio);
        break;
      case 'precio-desc':
        this.filteredRutas.sort((a, b) => b.precio - a.precio);
        break;
      case 'duracion-asc':
        this.filteredRutas.sort((a, b) => 
          this.parseDuracion(a.duracion) - this.parseDuracion(b.duracion)
        );
        break;
      case 'nombre':
        this.filteredRutas.sort((a, b) => a.nombre.localeCompare(b.nombre));
        break;
      case 'popular':
      default:
        this.filteredRutas.sort((a, b) => (b.calificacion || 0) - (a.calificacion || 0));
    }
    
    this.renderRutas();
  },
  
  changeView(view) {
    this.currentView = view;
    
    // Actualizar botones
    document.querySelectorAll('.rutas-controls__view-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === view);
    });
    
    // Mostrar/ocultar contenedores
    const grid = this.elements.grid;
    const mapContainer = this.elements.mapContainer;
    
    if (view === 'map') {
      grid.style.display = 'none';
      mapContainer.style.display = 'block';
      this.initMap();
    } else {
      grid.style.display = 'grid';
      mapContainer.style.display = 'none';
      
      grid.classList.remove('view-list', 'view-grid');
      grid.classList.add(`view-${view}`);
    }
  },
  
  initMap() {
    if (this.map) {
      this.updateMapMarkers();
      return;
    }
    
    // Coordenadas centradas en El Oro
    const center = [-3.4, -79.9];
    
    this.map = L.map('map').setView(center, 9);
    
    // Añadir tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);
    
    this.updateMapMarkers();
  },
  
  updateMapMarkers() {
    // Limpiar markers existentes
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
    
    // Añadir markers para cada ruta
    this.filteredRutas.forEach(ruta => {
      if (ruta.coordenadas) {
        const marker = L.marker([ruta.coordenadas.lat, ruta.coordenadas.lng])
          .addTo(this.map)
          .bindPopup(this.createMapPopup(ruta));
        
        this.markers.push(marker);
      }
    });
    
    // Ajustar vista si hay markers
    if (this.markers.length > 0) {
      const group = L.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.1));
    }
  },
  
  createMapPopup(ruta) {
    const imagen = ruta.galeria?.[0] || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=300';
    
    return `
      <div class="map-popup">
        <img src="${imagen}" alt="${ruta.nombre}" class="map-popup__image">
        <div class="map-popup__content">
          <h4 class="map-popup__title">${ruta.nombre}</h4>
          <p class="map-popup__location">
            <i class="fas fa-map-marker-alt"></i> ${ruta.ubicacion}
          </p>
          <div class="map-popup__meta">
            <span><i class="fas fa-clock"></i> ${ruta.duracion}</span>
            <span><i class="fas fa-signal"></i> ${ruta.dificultad}</span>
          </div>
          <div class="map-popup__footer">
            <span class="map-popup__price">$${ruta.precio}</span>
            <button class="btn btn--sm btn--primary" onclick="RutasPage.openRouteModal(${ruta.id})">
              Ver más
            </button>
          </div>
        </div>
      </div>
    `;
  },
  
  renderRutas() {
    if (!this.elements.grid) {
      console.warn('Grid element not found');
      return;
    }
    
    if (this.filteredRutas.length === 0) {
      this.elements.grid.innerHTML = '';
      this.showEmpty(true);
      return;
    }
    
    this.showEmpty(false);
    
    // Obtener favoritos del usuario
    let favoritos = [];
    try {
      favoritos = Favoritos.obtenerTodos('rutas') || [];
    } catch (e) {
      console.warn('Error al obtener favoritos:', e);
    }
    
    this.elements.grid.innerHTML = this.filteredRutas.map(ruta => 
      this.createRouteCard(ruta, favoritos.includes(ruta.id))
    ).join('');
    
    // Setup eventos de cards
    this.setupCardEvents();
    
    // Lazy loading - observar las nuevas imágenes añadidas dinámicamente
    if (typeof LazyLoader !== 'undefined') {
      LazyLoader.observeNew(this.elements.grid);
    } else {
      // Fallback: cargar imágenes directamente
      this.elements.grid.querySelectorAll('img.lazy').forEach(img => {
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.classList.remove('lazy');
        }
      });
    }
    
    // Actualizar contador
    this.updateCount();
  },
  
  createRouteCard(ruta, isFavorite = false) {
    const imagen = ruta.galeria?.[0] || ruta.imagenPrincipal || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600';
    
    const tipoLabels = {
      'playa': 'Playa',
      'bosque': 'Bosque',
      'montaña': 'Montaña',
      'reserva': 'Reserva',
      'historico': 'Histórico',
      'arqueologico': 'Arqueológico',
      'mixto': 'Aventura'
    };
    
    const dificultadClass = {
      'facil': 'difficulty-badge--easy',
      'moderado': 'difficulty-badge--moderate',
      'dificil': 'difficulty-badge--hard'
    };
    
    const dificultadLabels = {
      'facil': 'Fácil',
      'moderado': 'Moderado',
      'dificil': 'Difícil'
    };
    
    const stars = '★'.repeat(Math.floor(ruta.rating || ruta.calificacion || 4)) + 
                  '☆'.repeat(5 - Math.floor(ruta.rating || ruta.calificacion || 4));
    
    return `
      <article class="route-card" data-id="${ruta.id}">
        <div class="route-card__image">
          <img data-src="${imagen}" alt="${ruta.nombre}" class="lazy">
          <div class="route-card__badges">
            <span class="route-card__type">${tipoLabels[ruta.tipo] || ruta.tipo}</span>
            <button class="route-card__favorite ${isFavorite ? 'active' : ''}" 
                    data-id="${ruta.id}" 
                    aria-label="${isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
              <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
            </button>
          </div>
        </div>
        <div class="route-card__content">
          <div class="route-card__header">
            <h3 class="route-card__title">
              <a href="#" data-action="view" data-id="${ruta.id}">${ruta.nombre}</a>
            </h3>
            <div class="route-card__rating">
              <span>${stars}</span>
              <span>${(ruta.rating || ruta.calificacion || 4.5).toFixed(1)}</span>
            </div>
          </div>
          <p class="route-card__location">
            <i class="fas fa-map-marker-alt"></i> ${ruta.ubicacion}
          </p>
          <p class="route-card__description">${ruta.descripcionCorta}</p>
          <div class="route-card__meta">
            <span class="route-card__meta-item">
              <i class="far fa-clock"></i> ${ruta.duracion}
            </span>
            <span class="route-card__meta-item">
              <span class="difficulty-badge ${dificultadClass[ruta.dificultad] || ''}">${dificultadLabels[ruta.dificultad] || ruta.dificultad}</span>
            </span>
            <span class="route-card__meta-item">
              <i class="fas fa-users"></i> Max ${ruta.capacidadMaxima || 15}
            </span>
          </div>
          <div class="route-card__footer">
            <div class="route-card__price">
              <span class="route-card__price-value">$${ruta.precio}</span>
              <span class="route-card__price-label">/persona</span>
            </div>
            <div class="route-card__actions">
              <button class="btn btn--sm btn--outline" data-action="view" data-id="${ruta.id}">
                <i class="fas fa-eye"></i>
              </button>
              <button class="btn btn--sm btn--primary" data-action="reserve" data-id="${ruta.id}">
                Reservar
              </button>
            </div>
          </div>
        </div>
      </article>
    `;
  },
  
  setupCardEvents() {
    // Favoritos
    document.querySelectorAll('.route-card__favorite').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = parseInt(btn.dataset.id);
        this.toggleFavorite(id, btn);
      });
    });
    
    // Ver detalles
    document.querySelectorAll('[data-action="view"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const id = parseInt(el.dataset.id);
        this.openRouteModal(id);
      });
    });
    
    // Reservar
    document.querySelectorAll('[data-action="reserve"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = parseInt(btn.dataset.id);
        this.openReservationModal(id);
      });
    });
  },
  
  toggleFavorite(id, btn) {
    const isFavorite = Favoritos.esFavorito(id);
    
    if (isFavorite) {
      Favoritos.eliminar(id);
      btn.classList.remove('active');
      btn.querySelector('i').className = 'far fa-heart';
      Toast.show('Eliminado de favoritos', 'info');
    } else {
      Favoritos.agregar(id);
      btn.classList.add('active');
      btn.querySelector('i').className = 'fas fa-heart';
      Toast.show('Agregado a favoritos', 'success');
    }
  },
  
  openRouteModal(id) {
    const ruta = this.rutas.find(r => r.id === id);
    if (!ruta) return;
    
    const modal = this.elements.routeModal;
    const content = document.getElementById('routeModalContent');
    
    if (!modal || !content) return;
    
    content.innerHTML = this.createRouteDetail(ruta);
    
    // Setup gallery
    this.setupRouteDetailGallery();
    
    // Setup botón de reserva dentro del modal
    const reserveBtn = content.querySelector('[data-action="reserve-modal"]');
    if (reserveBtn) {
      reserveBtn.addEventListener('click', () => {
        this.closeModals();
        setTimeout(() => this.openReservationModal(id), 300);
      });
    }
    
    // Registrar vista
    Vistas.registrar('ruta', id);
    
    // Mostrar modal
    modal.classList.add('active');
    document.body.classList.add('no-scroll');
  },
  
  createRouteDetail(ruta) {
    const imagen = ruta.galeria?.[0] || 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800';
    const stars = '★'.repeat(Math.floor(ruta.calificacion || 4.5));
    
    const thumbsHtml = (ruta.galeria || []).slice(0, 5).map((img, i) => `
      <img src="${img}" alt="Imagen ${i + 1}" class="route-detail__thumb ${i === 0 ? 'active' : ''}" data-index="${i}">
    `).join('');
    
    const includesHtml = (ruta.queIncluye || []).map(item => `
      <li><i class="fas fa-check"></i> ${item}</li>
    `).join('');
    
    return `
      <div class="route-detail">
        <div class="route-detail__gallery">
          <img src="${imagen}" alt="${ruta.nombre}" class="route-detail__main-image" id="mainImage">
          <div class="route-detail__thumbs">
            ${thumbsHtml}
          </div>
        </div>
        <div class="route-detail__info">
          <h2>${ruta.nombre}</h2>
          <p class="route-detail__location">
            <i class="fas fa-map-marker-alt"></i> ${ruta.ubicacion}
          </p>
          <div class="route-detail__rating">
            <span class="route-detail__stars">${stars}</span>
            <span class="route-detail__reviews">(${ruta.totalResenas || 24} reseñas)</span>
          </div>
          <p class="route-detail__description">${ruta.descripcion || ruta.descripcionCorta}</p>
          
          <div class="route-detail__meta">
            <div class="route-detail__meta-item">
              <i class="far fa-clock"></i>
              <span class="route-detail__meta-label">Duración</span>
              <span class="route-detail__meta-value">${ruta.duracion}</span>
            </div>
            <div class="route-detail__meta-item">
              <i class="fas fa-signal"></i>
              <span class="route-detail__meta-label">Dificultad</span>
              <span class="route-detail__meta-value">${ruta.dificultad}</span>
            </div>
            <div class="route-detail__meta-item">
              <i class="fas fa-users"></i>
              <span class="route-detail__meta-label">Grupo</span>
              <span class="route-detail__meta-value">Max ${ruta.capacidadMaxima || 15} personas</span>
            </div>
            <div class="route-detail__meta-item">
              <i class="fas fa-sun"></i>
              <span class="route-detail__meta-label">Mejor época</span>
              <span class="route-detail__meta-value">${ruta.mejorEpoca || 'Todo el año'}</span>
            </div>
          </div>
          
          ${includesHtml ? `
          <div class="route-detail__includes">
            <h4>¿Qué incluye?</h4>
            <ul>${includesHtml}</ul>
          </div>
          ` : ''}
          
          <div class="route-detail__footer">
            <div class="route-detail__price">
              <span class="route-detail__price-value">$${ruta.precio}</span>
              <span class="route-detail__price-label">/persona</span>
            </div>
            <button class="btn btn--primary btn--lg" data-action="reserve-modal">
              <i class="fas fa-calendar-check"></i> Reservar ahora
            </button>
          </div>
        </div>
      </div>
    `;
  },
  
  setupRouteDetailGallery() {
    const thumbs = document.querySelectorAll('.route-detail__thumb');
    const mainImage = document.getElementById('mainImage');
    
    thumbs.forEach(thumb => {
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        mainImage.src = thumb.src;
      });
    });
  },
  
  openReservationModal(id) {
    const ruta = this.rutas.find(r => r.id === id);
    if (!ruta) return;
    
    const modal = this.elements.reservationModal;
    if (!modal) return;
    
    // Actualizar información de la ruta
    document.getElementById('reservationRouteName').textContent = ruta.nombre;
    document.getElementById('reservationRouteId').value = id;
    
    // Actualizar resumen
    document.getElementById('summaryRoute').textContent = ruta.nombre;
    document.getElementById('summaryPrice').textContent = `$${ruta.precio}`;
    document.getElementById('summaryTotal').textContent = '$0';
    
    // Establecer fecha mínima (mañana)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('reservationDate').min = tomorrow.toISOString().split('T')[0];
    
    // Resetear formulario
    document.getElementById('reservationForm').reset();
    
    // Mostrar modal
    modal.classList.add('active');
    document.body.classList.add('no-scroll');
  },
  
  updateReservationSummary() {
    const rutaId = parseInt(document.getElementById('reservationRouteId').value);
    const ruta = this.rutas.find(r => r.id === rutaId);
    if (!ruta) return;
    
    const peopleSelect = document.getElementById('reservationPeople');
    const peopleValue = peopleSelect.value;
    
    let total = 0;
    if (peopleValue) {
      if (peopleValue.includes('+')) {
        total = ruta.precio * 10;
      } else if (peopleValue.includes('-')) {
        const [min, max] = peopleValue.split('-').map(Number);
        total = ruta.precio * min;
      } else {
        total = ruta.precio * parseInt(peopleValue);
      }
    }
    
    document.getElementById('summaryTotal').textContent = `$${total}`;
  },
  
  handleReservation(form) {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // Validar campos requeridos
    const requiredFields = ['nombre', 'email', 'telefono', 'fecha', 'personas'];
    let isValid = true;
    
    requiredFields.forEach(field => {
      const input = form.querySelector(`[name="${field}"]`);
      const formGroup = input.closest('.form-group');
      
      if (!data[field]) {
        formGroup.classList.add('error');
        isValid = false;
      } else {
        formGroup.classList.remove('error');
      }
    });
    
    // Validar email
    if (data.email && !Utils.validarEmail(data.email)) {
      form.querySelector('[name="email"]').closest('.form-group').classList.add('error');
      isValid = false;
    }
    
    if (!isValid) {
      Toast.show('Por favor completa todos los campos requeridos', 'error');
      return;
    }
    
    // Obtener nombre de la ruta
    const ruta = this.rutas.find(r => r.id === parseInt(data.rutaId));
    
    // Guardar reserva
    const reserva = {
      ...data,
      rutaNombre: ruta?.nombre,
      fechaCreacion: new Date().toISOString(),
      estado: 'pendiente'
    };
    
    Reservas.crear(reserva);
    
    // Cerrar modal y mostrar confirmación
    this.closeModals();
    Toast.show('¡Reserva recibida! Te contactaremos pronto.', 'success');
    
    // Resetear formulario
    form.reset();
  },
  
  closeModals() {
    document.querySelectorAll('.modal.active').forEach(modal => {
      modal.classList.remove('active');
    });
    document.body.classList.remove('no-scroll');
  },
  
  checkUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    
    if (id) {
      // Esperar a que se carguen las rutas
      setTimeout(() => {
        this.openRouteModal(parseInt(id));
      }, 500);
    }
  },
  
  showLoading(show) {
    if (this.elements.loading) {
      this.elements.loading.style.display = show ? 'block' : 'none';
    }
    if (this.elements.grid) {
      this.elements.grid.style.display = show ? 'none' : 'grid';
    }
  },
  
  showEmpty(show) {
    if (this.elements.empty) {
      this.elements.empty.style.display = show ? 'block' : 'none';
    }
  },
  
  updateCount() {
    if (this.elements.count) {
      const count = this.filteredRutas.length;
      this.elements.count.textContent = `${count} ruta${count !== 1 ? 's' : ''} encontrada${count !== 1 ? 's' : ''}`;
    }
  }
};


// Exportar globalmente para acceso desde popups del mapa
window.RutasPage = RutasPage;
