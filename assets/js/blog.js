/* ============================================
   ECOTURISMO EL ORO - BLOG JAVASCRIPT
   Funcionalidades para la página de blog
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  BlogPage.init();
});


const BlogPage = {
  posts: [],
  filteredPosts: [],
  currentCategory: 'all',
  postsPerPage: 6,
  currentPage: 1,
  
  init() {
    this.loadPosts();
    this.setupFilters();
    this.setupSearch();
    this.setupLoadMore();
    this.setupSidebarNewsletter();
    
    console.log('📝 Blog page initialized');
  },
  
  loadPosts() {
    // Obtener posts del localStorage
    this.posts = Storage.obtener('blog_posts') || this.getDefaultPosts();
    this.filteredPosts = [...this.posts];
    
    this.renderFeaturedPost();
    this.renderPosts();
    this.renderSidebar();
  },
  
  getDefaultPosts() {
    return [
      {
        id: 1,
        titulo: "Guía completa para observación de aves en El Oro",
        slug: "guia-observacion-aves",
        categoria: "aviturismo",
        fechaPublicacion: "2025-01-15",
        imagenPortada: "https://images.unsplash.com/photo-1579380656108-f98e4df8ea62?w=800",
        extracto: "Descubre los mejores lugares para avistar las más de 300 especies de aves que habitan en la provincia de El Oro, desde colibríes hasta fragatas.",
        contenido: "...",
        autor: {
          nombre: "Dra. Patricia Vásquez",
          foto: "https://i.pravatar.cc/150?img=49",
          bio: "Ornitóloga especialista"
        },
        tags: ["aves", "biodiversidad", "naturaleza", "guía"],
        tiempoLectura: 8,
        vistas: 1250,
        likes: 89
      },
      {
        id: 2,
        titulo: "Los secretos del Bosque Petrificado de Puyango",
        slug: "secretos-puyango",
        categoria: "naturaleza",
        fechaPublicacion: "2025-01-10",
        imagenPortada: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=800",
        extracto: "Un viaje de millones de años atrás para conocer la historia geológica más fascinante del Ecuador y los fósiles que aún se preservan.",
        contenido: "...",
        autor: {
          nombre: "Geól. Roberto Campoverde",
          foto: "https://i.pravatar.cc/150?img=68"
        },
        tags: ["puyango", "fósiles", "geología", "historia"],
        tiempoLectura: 6,
        vistas: 890,
        likes: 67
      },
      {
        id: 3,
        titulo: "Zaruma: patrimonio y tradición cafetera",
        slug: "zaruma-patrimonio-cafe",
        categoria: "cultura",
        fechaPublicacion: "2025-01-05",
        imagenPortada: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
        extracto: "Recorre las calles coloniales de Zaruma y descubre por qué es considerada una de las ciudades más hermosas del Ecuador.",
        contenido: "...",
        autor: {
          nombre: "Hist. Carmen Espinoza",
          foto: "https://i.pravatar.cc/150?img=47"
        },
        tags: ["zaruma", "patrimonio", "café", "arquitectura"],
        tiempoLectura: 5,
        vistas: 756,
        likes: 54
      },
      {
        id: 4,
        titulo: "10 consejos para un turismo más responsable",
        slug: "consejos-turismo-responsable",
        categoria: "sostenibilidad",
        fechaPublicacion: "2024-12-28",
        imagenPortada: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800",
        extracto: "Pequeñas acciones que hacen una gran diferencia. Aprende cómo viajar de manera sostenible y contribuir a la conservación.",
        contenido: "...",
        autor: {
          nombre: "María Elena Torres",
          foto: "https://i.pravatar.cc/150?img=45"
        },
        tags: ["sostenibilidad", "tips", "responsable", "ecología"],
        tiempoLectura: 4,
        vistas: 623,
        likes: 78
      },
      {
        id: 5,
        titulo: "Manglares de Jambelí: un ecosistema único",
        slug: "manglares-jambeli",
        categoria: "naturaleza",
        fechaPublicacion: "2024-12-20",
        imagenPortada: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800",
        extracto: "Explora la importancia ecológica de los manglares y su papel vital en la protección de la costa y la vida marina.",
        contenido: "...",
        autor: {
          nombre: "Biol. Andrea Mora",
          foto: "https://i.pravatar.cc/150?img=32"
        },
        tags: ["manglares", "ecosistema", "costa", "biodiversidad"],
        tiempoLectura: 7,
        vistas: 534,
        likes: 45
      },
      {
        id: 6,
        titulo: "Guía práctica: Qué llevar a tu primera caminata ecológica",
        slug: "que-llevar-caminata",
        categoria: "guias",
        fechaPublicacion: "2024-12-15",
        imagenPortada: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800",
        extracto: "Todo lo que necesitas saber para prepararte para tu primera aventura de senderismo en los bosques de El Oro.",
        contenido: "...",
        autor: {
          nombre: "Carlos Medina",
          foto: "https://i.pravatar.cc/150?img=12"
        },
        tags: ["guía", "equipamiento", "senderismo", "principiantes"],
        tiempoLectura: 5,
        vistas: 445,
        likes: 34
      },
      {
        id: 7,
        titulo: "El Tucán del Chocó: ave emblemática de la región",
        slug: "tucan-choco",
        categoria: "aviturismo",
        fechaPublicacion: "2024-12-10",
        imagenPortada: "https://images.unsplash.com/photo-1544923246-77307dd628b0?w=800",
        extracto: "Conoce todo sobre esta colorida especie y los mejores lugares para observarla en su hábitat natural.",
        contenido: "...",
        autor: {
          nombre: "Dra. Patricia Vásquez",
          foto: "https://i.pravatar.cc/150?img=49"
        },
        tags: ["tucán", "aves", "chocó", "observación"],
        tiempoLectura: 6,
        vistas: 678,
        likes: 56
      },
      {
        id: 8,
        titulo: "Festividades tradicionales de El Oro",
        slug: "festividades-el-oro",
        categoria: "cultura",
        fechaPublicacion: "2024-12-05",
        imagenPortada: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
        extracto: "Un recorrido por las celebraciones más importantes de la provincia y su riqueza cultural.",
        contenido: "...",
        autor: {
          nombre: "Hist. Carmen Espinoza",
          foto: "https://i.pravatar.cc/150?img=47"
        },
        tags: ["festividades", "cultura", "tradiciones", "celebraciones"],
        tiempoLectura: 5,
        vistas: 412,
        likes: 38
      }
    ];
  },
  
  renderFeaturedPost() {
    const container = document.getElementById('featuredPost');
    if (!container) return;
    
    // El post destacado es el más reciente
    const featured = this.posts[0];
    if (!featured) return;
    
    const fecha = new Date(featured.fechaPublicacion);
    const fechaFormateada = fecha.toLocaleDateString('es-EC', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    container.innerHTML = `
      <div class="featured-post__image">
        <img src="${featured.imagenPortada}" alt="${featured.titulo}" loading="lazy">
        <span class="featured-post__badge">Destacado</span>
      </div>
      <div class="featured-post__content">
        <span class="featured-post__category">${featured.categoria}</span>
        <h2 class="featured-post__title">
          <a href="blog-post.html?slug=${featured.slug}">${featured.titulo}</a>
        </h2>
        <p class="featured-post__excerpt">${featured.extracto}</p>
        <div class="featured-post__meta">
          <div class="featured-post__author">
            <img src="${featured.autor.foto}" alt="${featured.autor.nombre}">
            <div class="featured-post__author-info">
              <span>${featured.autor.nombre}</span>
              <span>${fechaFormateada}</span>
            </div>
          </div>
          <div class="featured-post__stats">
            <span class="featured-post__stat">
              <i class="far fa-eye"></i> ${featured.vistas}
            </span>
            <span class="featured-post__stat">
              <i class="far fa-heart"></i> ${featured.likes}
            </span>
            <span class="featured-post__stat">
              <i class="far fa-clock"></i> ${featured.tiempoLectura} min
            </span>
          </div>
        </div>
      </div>
    `;
  },
  
  renderPosts() {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;
    
    // Excluir el post destacado (el primero)
    const postsToShow = this.filteredPosts.slice(1, this.currentPage * this.postsPerPage + 1);
    
    grid.innerHTML = postsToShow.map(post => this.createPostCard(post)).join('');
    
    // Mostrar/ocultar botón de cargar más
    const loadMore = document.getElementById('loadMore');
    if (loadMore) {
      const hasMore = this.filteredPosts.length > postsToShow.length + 1;
      loadMore.style.display = hasMore ? 'block' : 'none';
    }
  },
  
  createPostCard(post) {
    const fecha = new Date(post.fechaPublicacion);
    const fechaFormateada = fecha.toLocaleDateString('es-EC', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
    
    return `
      <article class="blog-card">
        <div class="blog-card__image">
          <img src="${post.imagenPortada}" alt="${post.titulo}" loading="lazy">
          <span class="blog-card__category">${post.categoria}</span>
        </div>
        <div class="blog-card__content">
          <span class="blog-card__date">${fechaFormateada}</span>
          <h3 class="blog-card__title">
            <a href="blog-post.html?slug=${post.slug}">${post.titulo}</a>
          </h3>
          <p class="blog-card__excerpt">${post.extracto}</p>
        </div>
        <footer class="blog-card__footer">
          <span class="blog-card__read-time">
            <i class="far fa-clock"></i> ${post.tiempoLectura} min
          </span>
          <a href="blog-post.html?slug=${post.slug}" class="blog-card__link">
            Leer más <i class="fas fa-arrow-right"></i>
          </a>
        </footer>
      </article>
    `;
  },
  
  renderSidebar() {
    this.renderCategories();
    this.renderPopularPosts();
    this.renderTags();
  },
  
  renderCategories() {
    const container = document.getElementById('sidebarCategories');
    if (!container) return;
    
    // Contar posts por categoría
    const categoryCounts = {};
    this.posts.forEach(post => {
      categoryCounts[post.categoria] = (categoryCounts[post.categoria] || 0) + 1;
    });
    
    const categoryNames = {
      'naturaleza': 'Naturaleza',
      'aviturismo': 'Aviturismo',
      'cultura': 'Cultura',
      'guias': 'Guías',
      'sostenibilidad': 'Sostenibilidad'
    };
    
    container.innerHTML = Object.entries(categoryCounts).map(([cat, count]) => `
      <li>
        <a href="#" data-category="${cat}">${categoryNames[cat] || cat}</a>
        <span>${count}</span>
      </li>
    `).join('');
    
    // Eventos
    container.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.filterByCategory(link.dataset.category);
      });
    });
  },
  
  renderPopularPosts() {
    const container = document.getElementById('sidebarPopular');
    if (!container) return;
    
    // Ordenar por vistas
    const popular = [...this.posts].sort((a, b) => b.vistas - a.vistas).slice(0, 4);
    
    container.innerHTML = popular.map(post => {
      const fecha = new Date(post.fechaPublicacion);
      const fechaFormateada = fecha.toLocaleDateString('es-EC', {
        day: 'numeric',
        month: 'short'
      });
      
      return `
        <article class="sidebar-popular__item">
          <img src="${post.imagenPortada}" alt="${post.titulo}" class="sidebar-popular__image">
          <div class="sidebar-popular__content">
            <h4 class="sidebar-popular__title">
              <a href="blog-post.html?slug=${post.slug}">${post.titulo}</a>
            </h4>
            <span class="sidebar-popular__date">${fechaFormateada}</span>
          </div>
        </article>
      `;
    }).join('');
  },
  
  renderTags() {
    const container = document.getElementById('sidebarTags');
    if (!container) return;
    
    // Recopilar todos los tags
    const allTags = new Set();
    this.posts.forEach(post => {
      (post.tags || []).forEach(tag => allTags.add(tag));
    });
    
    container.innerHTML = Array.from(allTags).slice(0, 12).map(tag => `
      <a href="#" data-tag="${tag}">${tag}</a>
    `).join('');
    
    // Eventos
    container.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        this.filterByTag(link.dataset.tag);
      });
    });
  },
  
  setupFilters() {
    const buttons = document.querySelectorAll('.blog-filter__btn');
    
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        this.filterByCategory(btn.dataset.category);
      });
    });
  },
  
  filterByCategory(category) {
    this.currentCategory = category;
    this.currentPage = 1;
    
    if (category === 'all') {
      this.filteredPosts = [...this.posts];
    } else {
      this.filteredPosts = this.posts.filter(post => post.categoria === category);
    }
    
    // Actualizar botones del filtro
    document.querySelectorAll('.blog-filter__btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
    });
    
    this.renderFeaturedPost();
    this.renderPosts();
  },
  
  filterByTag(tag) {
    this.currentPage = 1;
    this.filteredPosts = this.posts.filter(post => 
      (post.tags || []).includes(tag)
    );
    
    // Reset category filter buttons
    document.querySelectorAll('.blog-filter__btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === 'all');
    });
    
    this.renderFeaturedPost();
    this.renderPosts();
    
    Toast.show(`Mostrando artículos con etiqueta: ${tag}`, 'info');
  },
  
  setupSearch() {
    const searchInput = document.getElementById('blogSearch');
    if (!searchInput) return;
    
    searchInput.addEventListener('input', Utils.debounce((e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (!query) {
        this.filteredPosts = [...this.posts];
      } else {
        this.filteredPosts = this.posts.filter(post => 
          post.titulo.toLowerCase().includes(query) ||
          post.extracto.toLowerCase().includes(query) ||
          (post.tags || []).some(tag => tag.toLowerCase().includes(query))
        );
      }
      
      this.currentPage = 1;
      this.renderFeaturedPost();
      this.renderPosts();
    }, 300));
  },
  
  setupLoadMore() {
    const btn = document.querySelector('#loadMore button');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
      this.currentPage++;
      this.renderPosts();
    });
  },
  
  setupSidebarNewsletter() {
    const form = document.getElementById('sidebarNewsletter');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = form.querySelector('input[type="email"]').value;
      if (Utils.validarEmail(email)) {
        Newsletter.suscribir(email);
        Toast.show('¡Gracias por suscribirte!', 'success');
        form.reset();
      } else {
        Toast.show('Por favor ingresa un email válido', 'error');
      }
    });
  }
};


window.BlogPage = BlogPage;
