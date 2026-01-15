/* =========================================
   BLOG POST PAGE - JavaScript
   Funcionalidad para la página de artículo individual
   ========================================= */

const BlogPostPage = {
  currentPost: null,
  
  // Datos de artículos de ejemplo
  defaultPosts: [
    {
      slug: 'guia-completa-avistamiento-aves-el-oro',
      titulo: 'Guía Completa para el Avistamiento de Aves en El Oro',
      categoria: 'Naturaleza',
      extracto: 'Descubre los mejores lugares y épocas para observar las más de 300 especies de aves que habitan en la provincia de El Oro.',
      contenido: `
        <p>La provincia de El Oro es un verdadero paraíso para los amantes de la observación de aves. Con más de <strong>300 especies registradas</strong>, esta región del sur ecuatoriano ofrece experiencias únicas para ornitólogos y entusiastas de la naturaleza.</p>
        
        <h2>Los Mejores Destinos</h2>
        <p>Entre los lugares más destacados para el avistamiento de aves se encuentran:</p>
        
        <ul>
          <li><strong>Reserva Buenaventura:</strong> Hogar del amenazado jocotoco cejipálido</li>
          <li><strong>Bosque Petrificado de Puyango:</strong> Donde convergen especies de costa y sierra</li>
          <li><strong>Manglares de Santa Rosa:</strong> Ideales para aves playeras y marinas</li>
          <li><strong>Cerro de Arcos:</strong> Punto caliente para especies endémicas</li>
        </ul>
        
        <h2>Mejor Época para Visitar</h2>
        <p>Aunque las aves pueden observarse durante todo el año, las mejores épocas son:</p>
        
        <blockquote>
          <p>"De noviembre a abril es la temporada alta de avistamiento, cuando las aves migratorias del norte llegan a nuestras costas."</p>
        </blockquote>
        
        <h3>Equipo Recomendado</h3>
        <p>Para una experiencia óptima, te recomendamos llevar:</p>
        
        <div class="article__info-box">
          <div class="article__info-item">
            <i class="fas fa-binoculars"></i>
            <strong>Binoculares</strong>
            <span>8x42 o 10x42</span>
          </div>
          <div class="article__info-item">
            <i class="fas fa-camera"></i>
            <strong>Cámara</strong>
            <span>Con teleobjetivo</span>
          </div>
          <div class="article__info-item">
            <i class="fas fa-book"></i>
            <strong>Guía de campo</strong>
            <span>Aves de Ecuador</span>
          </div>
          <div class="article__info-item">
            <i class="fas fa-hiking"></i>
            <strong>Ropa</strong>
            <span>Colores neutros</span>
          </div>
        </div>
        
        <h2>Especies Destacadas</h2>
        <p>Algunas de las especies más buscadas por los observadores incluyen:</p>
        
        <ol>
          <li>Jocotoco cejipálido (Grallaria ridgelyi) - <em>Endémico y en peligro</em></li>
          <li>Tangara azulejo (Thraupis episcopus)</li>
          <li>Colibrí pico espada (Ensifera ensifera)</li>
          <li>Tucán andino pechigris (Andigena hypoglauca)</li>
          <li>Gavilán dorsigris (Leucopternis occidentalis)</li>
        </ol>
        
        <div class="article__tips">
          <h4><i class="fas fa-lightbulb"></i> Consejos del Experto</h4>
          <ul>
            <li>Madruga: las aves son más activas al amanecer</li>
            <li>Muévete lentamente y en silencio</li>
            <li>Contrata un guía local especializado</li>
            <li>Respeta el hábitat natural de las aves</li>
          </ul>
        </div>
        
        <h2>Tours y Reservaciones</h2>
        <p>Ofrecemos tours especializados de avistamiento con guías certificados. Nuestros paquetes incluyen transporte, alimentación y equipo básico de observación.</p>
        
        <p>Para más información sobre nuestras <a href="rutas.html">rutas ecológicas</a> y paquetes de aviturismo, no dudes en <a href="contacto.html">contactarnos</a>.</p>
      `,
      imagen: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?w=1200',
      autor: {
        nombre: 'María Elena Rodríguez',
        rol: 'Bióloga y Guía de Aviturismo',
        bio: 'Especialista en avifauna neotropical con más de 15 años de experiencia en El Oro.',
        imagen: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
        redes: {
          twitter: '#',
          instagram: '#',
          linkedin: '#'
        }
      },
      fecha: '2025-01-15',
      tiempoLectura: 8,
      tags: ['aves', 'naturaleza', 'ecoturismo', 'biodiversidad', 'fotografía'],
      vistas: 1234,
      likes: 89
    },
    {
      slug: 'zaruma-patrimonio-cultural-ecuador',
      titulo: 'Zaruma: Joya del Patrimonio Cultural Ecuatoriano',
      categoria: 'Patrimonio',
      extracto: 'Recorre las calles empedradas y admira la arquitectura colonial de esta ciudad declarada Patrimonio Cultural del Ecuador.',
      contenido: `
        <p>Zaruma, conocida como "La Sultana de El Oro", es una de las ciudades más encantadoras de Ecuador. Fundada en 1549, esta joya arquitectónica fue declarada <strong>Patrimonio Cultural del Ecuador</strong> en 1990.</p>
        
        <h2>Historia y Fundación</h2>
        <p>La ciudad fue fundada por el capitán Alonso de Mercadillo en 1549, durante la época de la fiebre del oro. Su nombre proviene del vocablo cañari "Saruma" que significa "lugar de insectos".</p>
        
        <blockquote>
          <p>"Zaruma es un museo viviente donde cada calle cuenta una historia de más de cuatro siglos."</p>
        </blockquote>
        
        <h2>Arquitectura Colonial</h2>
        <p>Lo que hace única a Zaruma es su arquitectura de madera, con casas de dos y tres pisos con balcones elaboradamente tallados. Los techos de teja y los coloridos acabados crean un paisaje urbano incomparable.</p>
        
        <h3>Sitios Imperdibles</h3>
        <ul>
          <li><strong>Santuario de la Virgen del Carmen:</strong> Icónica iglesia de madera</li>
          <li><strong>Museo Municipal:</strong> Historia minera de la región</li>
          <li><strong>Minas de Oro:</strong> Tours por minas coloniales</li>
          <li><strong>Mirador del Calvario:</strong> Vistas panorámicas espectaculares</li>
        </ul>
        
        <h2>Gastronomía Típica</h2>
        <p>No puedes irte sin probar el famoso <strong>tigrillo</strong>, plato emblemático de la región a base de plátano verde majado con huevo y queso.</p>
        
        <div class="article__tips">
          <h4><i class="fas fa-utensils"></i> Platos que debes probar</h4>
          <ul>
            <li>Tigrillo zarumeño</li>
            <li>Café de Zaruma</li>
            <li>Empanadas de viento</li>
            <li>Repe blanco</li>
          </ul>
        </div>
        
        <h2>Cómo Llegar</h2>
        <p>Zaruma se encuentra a 100 km de Machala. El viaje por carretera toma aproximadamente 2 horas y ofrece vistas espectaculares de la cordillera.</p>
      `,
      imagen: 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?w=1200',
      autor: {
        nombre: 'Carlos Espinoza',
        rol: 'Historiador Local',
        bio: 'Investigador del patrimonio cultural de El Oro y autor de varios libros sobre historia regional.',
        imagen: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
        redes: {
          twitter: '#',
          instagram: '#'
        }
      },
      fecha: '2025-01-10',
      tiempoLectura: 6,
      tags: ['zaruma', 'patrimonio', 'historia', 'arquitectura', 'gastronomía'],
      vistas: 856,
      likes: 67
    },
    {
      slug: 'turismo-sostenible-manglares-santa-rosa',
      titulo: 'Turismo Sostenible en los Manglares de Santa Rosa',
      categoria: 'Sostenibilidad',
      extracto: 'Conoce las iniciativas de conservación y turismo comunitario en uno de los ecosistemas más importantes del Pacífico sur.',
      contenido: `
        <p>Los manglares de Santa Rosa representan uno de los ecosistemas costeros más importantes del Ecuador. Este artículo explora cómo el turismo sostenible está ayudando a conservar este valioso recurso natural.</p>
        
        <h2>Importancia Ecológica</h2>
        <p>Los manglares son verdaderas <strong>guarderías del mar</strong>, donde nacen y crecen numerosas especies de peces, crustáceos y moluscos. Además, actúan como barrera natural contra la erosión costera.</p>
        
        <h2>Comunidades Locales</h2>
        <p>Las comunidades de pescadores artesanales han desarrollado programas de turismo comunitario que permiten a los visitantes conocer su forma de vida tradicional.</p>
        
        <blockquote>
          <p>"El turismo nos ha dado una alternativa económica que nos permite cuidar los manglares en lugar de sobreexplotarlos."</p>
        </blockquote>
        
        <h2>Actividades Disponibles</h2>
        <ul>
          <li>Recorridos en canoa por los canales del manglar</li>
          <li>Observación de aves playeras</li>
          <li>Pesca artesanal responsable</li>
          <li>Degustación de gastronomía marina</li>
          <li>Liberación de cangrejos juveniles</li>
        </ul>
        
        <div class="article__tips">
          <h4><i class="fas fa-leaf"></i> Prácticas Sostenibles</h4>
          <ul>
            <li>No dejes basura en el manglar</li>
            <li>Respeta las vedas de pesca</li>
            <li>Contrata guías locales</li>
            <li>Consume productos de la zona</li>
          </ul>
        </div>
      `,
      imagen: 'https://images.unsplash.com/photo-1559128010-7c1ad6e1b6a5?w=1200',
      autor: {
        nombre: 'Ana Lucía Mendoza',
        rol: 'Coordinadora Ambiental',
        bio: 'Especialista en conservación de ecosistemas costeros y desarrollo comunitario.',
        imagen: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
        redes: {
          twitter: '#',
          instagram: '#',
          linkedin: '#'
        }
      },
      fecha: '2025-01-05',
      tiempoLectura: 5,
      tags: ['manglares', 'sostenibilidad', 'comunidad', 'conservación', 'pesca'],
      vistas: 645,
      likes: 52
    },
    {
      slug: 'ruta-del-cafe-zaruma-piñas',
      titulo: 'La Ruta del Café: De Zaruma a Piñas',
      categoria: 'Rutas',
      extracto: 'Un recorrido por las mejores fincas cafetaleras de la región alta de El Oro.',
      contenido: `
        <p>El café de altura de El Oro es reconocido internacionalmente por su calidad excepcional. Esta ruta te llevará por las fincas más emblemáticas de la región.</p>
        
        <h2>El Café de El Oro</h2>
        <p>Cultivado entre los 1200 y 1800 metros de altitud, el café orense se caracteriza por su <strong>acidez brillante</strong> y notas afrutadas únicas.</p>
        
        <h2>Fincas Destacadas</h2>
        <ul>
          <li><strong>Finca El Suspiro:</strong> Café orgánico certificado</li>
          <li><strong>Hacienda Las Palmas:</strong> Proceso honey y natural</li>
          <li><strong>Café Don Segundo:</strong> Tradición de cuatro generaciones</li>
        </ul>
      `,
      imagen: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200',
      autor: {
        nombre: 'Roberto Jiménez',
        rol: 'Barista Certificado',
        bio: 'Catador profesional Q Grader y promotor del café especial ecuatoriano.',
        imagen: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
        redes: {
          instagram: '#'
        }
      },
      fecha: '2024-12-28',
      tiempoLectura: 7,
      tags: ['café', 'rutas', 'zaruma', 'piñas', 'agroturismo'],
      vistas: 432,
      likes: 38
    }
  ],
  
  // Comentarios de ejemplo
  defaultComments: {
    'guia-completa-avistamiento-aves-el-oro': [
      {
        id: 1,
        nombre: 'Laura Martínez',
        email: 'laura@email.com',
        avatar: 'https://i.pravatar.cc/50?img=1',
        texto: '¡Excelente artículo! Fui a la Reserva Buenaventura el mes pasado y logré ver al jocotoco. Una experiencia inolvidable.',
        fecha: '2025-01-18',
        likes: 5
      },
      {
        id: 2,
        nombre: 'Pedro González',
        email: 'pedro@email.com',
        avatar: 'https://i.pravatar.cc/50?img=3',
        texto: 'Muy útiles los consejos sobre el equipo. ¿Recomiendan algún tour operator en específico?',
        fecha: '2025-01-17',
        likes: 2
      }
    ]
  },
  
  init() {
    this.loadPostData();
    this.setupReadingProgress();
    this.setupShareButtons();
    this.setupLikeButton();
    this.setupCommentForm();
    this.setupNewsletterForm();
  },
  
  loadPostData() {
    // Obtener slug del URL
    const urlParams = new URLSearchParams(window.location.search);
    const slug = urlParams.get('slug') || 'guia-completa-avistamiento-aves-el-oro';
    
    // Cargar posts desde Storage o usar defaults
    const posts = Storage.get('blog_posts') || this.defaultPosts;
    
    // Guardar posts por defecto si no existen
    if (!Storage.get('blog_posts')) {
      Storage.set('blog_posts', this.defaultPosts);
    }
    
    // Buscar el post por slug
    this.currentPost = posts.find(p => p.slug === slug);
    
    if (!this.currentPost) {
      this.showNotFound();
      return;
    }
    
    // Incrementar vistas
    this.incrementViews();
    
    // Renderizar contenido
    this.renderHero();
    this.renderContent();
    this.renderAuthor();
    this.renderTags();
    this.renderInteractions();
    this.renderComments();
    this.loadRelatedPosts();
    
    // Actualizar título de página
    document.title = `${this.currentPost.titulo} | Blog Ecoturismo El Oro`;
  },
  
  showNotFound() {
    const articleContent = document.getElementById('articleContent');
    articleContent.innerHTML = `
      <div class="not-found">
        <i class="fas fa-search"></i>
        <h2>Artículo no encontrado</h2>
        <p>Lo sentimos, el artículo que buscas no existe o ha sido movido.</p>
        <a href="blog.html" class="btn btn--primary">Volver al Blog</a>
      </div>
    `;
  },
  
  renderHero() {
    const hero = document.getElementById('articleHero');
    const category = document.getElementById('articleCategory');
    const title = document.getElementById('articleTitle');
    const breadcrumbTitle = document.getElementById('breadcrumbTitle');
    const meta = document.getElementById('articleMeta');
    
    // Establecer imagen de fondo
    hero.style.backgroundImage = `url(${this.currentPost.imagen})`;
    
    // Categoría y título
    category.textContent = this.currentPost.categoria;
    title.textContent = this.currentPost.titulo;
    breadcrumbTitle.textContent = this.currentPost.titulo.length > 40 
      ? this.currentPost.titulo.substring(0, 40) + '...' 
      : this.currentPost.titulo;
    
    // Meta información
    const fecha = new Date(this.currentPost.fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    meta.innerHTML = `
      <div class="article-hero__author">
        <img src="${this.currentPost.autor.imagen}" alt="${this.currentPost.autor.nombre}" class="article-hero__author-img">
        <span>${this.currentPost.autor.nombre}</span>
      </div>
      <div class="article-hero__meta-item">
        <i class="far fa-calendar-alt"></i>
        <span>${fecha}</span>
      </div>
      <div class="article-hero__meta-item">
        <i class="far fa-clock"></i>
        <span>${this.currentPost.tiempoLectura} min de lectura</span>
      </div>
    `;
  },
  
  renderContent() {
    const content = document.getElementById('articleContent');
    content.innerHTML = this.currentPost.contenido;
  },
  
  renderAuthor() {
    const authorCard = document.getElementById('authorCard');
    const autor = this.currentPost.autor;
    
    let redesHTML = '';
    if (autor.redes) {
      if (autor.redes.twitter) {
        redesHTML += `<a href="${autor.redes.twitter}" aria-label="Twitter"><i class="fab fa-twitter"></i></a>`;
      }
      if (autor.redes.instagram) {
        redesHTML += `<a href="${autor.redes.instagram}" aria-label="Instagram"><i class="fab fa-instagram"></i></a>`;
      }
      if (autor.redes.linkedin) {
        redesHTML += `<a href="${autor.redes.linkedin}" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>`;
      }
    }
    
    authorCard.innerHTML = `
      <img src="${autor.imagen}" alt="${autor.nombre}" class="author-card__img">
      <h4 class="author-card__name">${autor.nombre}</h4>
      <span class="author-card__role">${autor.rol}</span>
      <p class="author-card__bio">${autor.bio}</p>
      <div class="author-card__social">
        ${redesHTML}
      </div>
    `;
  },
  
  renderTags() {
    const tagsList = document.getElementById('tagsList');
    
    tagsList.innerHTML = this.currentPost.tags.map(tag => 
      `<a href="blog.html?tag=${encodeURIComponent(tag)}">#${tag}</a>`
    ).join('');
  },
  
  renderInteractions() {
    const likeCount = document.getElementById('likeCount');
    const viewCount = document.getElementById('viewCount');
    const likeBtn = document.getElementById('likeBtn');
    
    // Verificar si el usuario ya dio like
    const likedPosts = Storage.get('liked_posts') || [];
    const hasLiked = likedPosts.includes(this.currentPost.slug);
    
    if (hasLiked) {
      likeBtn.classList.add('liked');
      likeBtn.querySelector('i').classList.replace('far', 'fas');
    }
    
    likeCount.textContent = this.currentPost.likes;
    viewCount.textContent = this.currentPost.vistas;
  },
  
  renderComments() {
    const commentsList = document.getElementById('commentsList');
    const commentsCount = document.getElementById('commentsCount');
    
    // Cargar comentarios
    const allComments = Storage.get('blog_comments') || this.defaultComments;
    const postComments = allComments[this.currentPost.slug] || [];
    
    // Guardar defaults si no existen
    if (!Storage.get('blog_comments')) {
      Storage.set('blog_comments', this.defaultComments);
    }
    
    commentsCount.textContent = `(${postComments.length})`;
    
    if (postComments.length === 0) {
      commentsList.innerHTML = `
        <div class="no-comments">
          <i class="far fa-comments"></i>
          <p>Sé el primero en comentar</p>
        </div>
      `;
      return;
    }
    
    commentsList.innerHTML = postComments.map(comment => this.createCommentHTML(comment)).join('');
    
    // Event listeners para likes de comentarios
    commentsList.querySelectorAll('.comment-like-btn').forEach(btn => {
      btn.addEventListener('click', () => this.handleCommentLike(btn));
    });
  },
  
  createCommentHTML(comment) {
    const fecha = new Date(comment.fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    
    return `
      <div class="comment-item" data-comment-id="${comment.id}">
        <div class="comment-avatar">
          <img src="${comment.avatar}" alt="${comment.nombre}">
        </div>
        <div class="comment-body">
          <div class="comment-header">
            <span class="comment-author">${comment.nombre}</span>
            <span class="comment-date">${fecha}</span>
          </div>
          <p class="comment-text">${comment.texto}</p>
          <div class="comment-actions">
            <button class="comment-action comment-like-btn" data-id="${comment.id}">
              <i class="far fa-heart"></i> ${comment.likes}
            </button>
            <button class="comment-action">
              <i class="far fa-comment"></i> Responder
            </button>
          </div>
        </div>
      </div>
    `;
  },
  
  loadRelatedPosts() {
    const grid = document.getElementById('relatedPostsGrid');
    const posts = Storage.get('blog_posts') || this.defaultPosts;
    
    // Filtrar posts relacionados (misma categoría, excluyendo el actual)
    let related = posts.filter(p => 
      p.slug !== this.currentPost.slug && 
      (p.categoria === this.currentPost.categoria || 
       p.tags.some(tag => this.currentPost.tags.includes(tag)))
    ).slice(0, 3);
    
    // Si no hay suficientes, tomar otros posts
    if (related.length < 3) {
      const others = posts.filter(p => 
        p.slug !== this.currentPost.slug && 
        !related.includes(p)
      ).slice(0, 3 - related.length);
      related = [...related, ...others];
    }
    
    if (related.length === 0) {
      grid.innerHTML = '<p class="text-center">No hay artículos relacionados</p>';
      return;
    }
    
    grid.innerHTML = related.map(post => {
      const fecha = new Date(post.fecha).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
      
      return `
        <article class="related-post-card">
          <div class="related-post-card__image">
            <img src="${post.imagen}" alt="${post.titulo}" loading="lazy">
            <span class="related-post-card__category">${post.categoria}</span>
          </div>
          <div class="related-post-card__content">
            <h3 class="related-post-card__title">
              <a href="blog-post.html?slug=${post.slug}">${post.titulo}</a>
            </h3>
            <div class="related-post-card__meta">
              <span><i class="far fa-calendar-alt"></i> ${fecha}</span>
              <span><i class="far fa-clock"></i> ${post.tiempoLectura} min</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  },
  
  setupReadingProgress() {
    const progressBar = document.getElementById('readingProgress');
    const article = document.querySelector('.article__content');
    
    if (!article) return;
    
    window.addEventListener('scroll', () => {
      const articleRect = article.getBoundingClientRect();
      const articleTop = articleRect.top + window.scrollY;
      const articleHeight = article.offsetHeight;
      const windowHeight = window.innerHeight;
      const scrollY = window.scrollY;
      
      // Calcular progreso
      const start = articleTop - windowHeight;
      const end = articleTop + articleHeight;
      const current = scrollY;
      
      let progress = 0;
      if (current > start && current < end) {
        progress = ((current - start) / (end - start)) * 100;
      } else if (current >= end) {
        progress = 100;
      }
      
      progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    });
  },
  
  setupShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const platform = btn.dataset.platform;
        this.sharePost(platform);
      });
    });
  },
  
  sharePost(platform) {
    const url = window.location.href;
    const title = this.currentPost?.titulo || document.title;
    
    const shareUrls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
      whatsapp: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      copy: null
    };
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(url).then(() => {
        Utils.showToast('¡Enlace copiado!', 'success');
      });
    } else if (shareUrls[platform]) {
      window.open(shareUrls[platform], '_blank', 'width=600,height=400');
    }
  },
  
  setupLikeButton() {
    const likeBtn = document.getElementById('likeBtn');
    
    likeBtn?.addEventListener('click', () => {
      const likedPosts = Storage.get('liked_posts') || [];
      const hasLiked = likedPosts.includes(this.currentPost.slug);
      
      if (hasLiked) {
        // Quitar like
        const index = likedPosts.indexOf(this.currentPost.slug);
        likedPosts.splice(index, 1);
        this.currentPost.likes--;
        likeBtn.classList.remove('liked');
        likeBtn.querySelector('i').classList.replace('fas', 'far');
      } else {
        // Agregar like
        likedPosts.push(this.currentPost.slug);
        this.currentPost.likes++;
        likeBtn.classList.add('liked');
        likeBtn.querySelector('i').classList.replace('far', 'fas');
      }
      
      Storage.set('liked_posts', likedPosts);
      
      // Actualizar contador
      document.getElementById('likeCount').textContent = this.currentPost.likes;
      
      // Actualizar en storage
      const posts = Storage.get('blog_posts') || [];
      const postIndex = posts.findIndex(p => p.slug === this.currentPost.slug);
      if (postIndex !== -1) {
        posts[postIndex].likes = this.currentPost.likes;
        Storage.set('blog_posts', posts);
      }
    });
  },
  
  setupCommentForm() {
    const form = document.getElementById('commentForm');
    
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nombre = document.getElementById('commentName').value.trim();
      const email = document.getElementById('commentEmail').value.trim();
      const texto = document.getElementById('commentText').value.trim();
      
      if (!nombre || !email || !texto) {
        Utils.showToast('Por favor completa todos los campos', 'error');
        return;
      }
      
      // Crear nuevo comentario
      const newComment = {
        id: Date.now(),
        nombre,
        email,
        avatar: `https://i.pravatar.cc/50?u=${email}`,
        texto,
        fecha: new Date().toISOString().split('T')[0],
        likes: 0
      };
      
      // Guardar comentario
      const allComments = Storage.get('blog_comments') || {};
      if (!allComments[this.currentPost.slug]) {
        allComments[this.currentPost.slug] = [];
      }
      allComments[this.currentPost.slug].unshift(newComment);
      Storage.set('blog_comments', allComments);
      
      // Renderizar de nuevo
      this.renderComments();
      
      // Limpiar formulario
      form.reset();
      
      Utils.showToast('¡Comentario publicado!', 'success');
    });
  },
  
  setupNewsletterForm() {
    const form = document.getElementById('sidebarNewsletter');
    
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = form.querySelector('input[type="email"]').value.trim();
      
      if (!email) return;
      
      // Guardar suscriptor
      const subscribers = Storage.get('newsletter_subscribers') || [];
      if (!subscribers.includes(email)) {
        subscribers.push(email);
        Storage.set('newsletter_subscribers', subscribers);
      }
      
      Utils.showToast('¡Gracias por suscribirte!', 'success');
      form.reset();
    });
  },
  
  handleCommentLike(btn) {
    const commentId = parseInt(btn.dataset.id);
    const allComments = Storage.get('blog_comments') || {};
    const postComments = allComments[this.currentPost.slug] || [];
    
    const comment = postComments.find(c => c.id === commentId);
    if (comment) {
      comment.likes++;
      Storage.set('blog_comments', allComments);
      
      // Actualizar UI
      btn.innerHTML = `<i class="fas fa-heart"></i> ${comment.likes}`;
      btn.style.color = 'var(--color-cta)';
    }
  },
  
  incrementViews() {
    const viewedPosts = Storage.get('viewed_posts') || [];
    
    // Solo incrementar si no se ha visto en esta sesión
    if (!viewedPosts.includes(this.currentPost.slug)) {
      this.currentPost.vistas++;
      viewedPosts.push(this.currentPost.slug);
      
      Storage.set('viewed_posts', viewedPosts, true); // sessionStorage
      
      // Actualizar en storage permanente
      const posts = Storage.get('blog_posts') || [];
      const postIndex = posts.findIndex(p => p.slug === this.currentPost.slug);
      if (postIndex !== -1) {
        posts[postIndex].vistas = this.currentPost.vistas;
        Storage.set('blog_posts', posts);
      }
    }
  }
};

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
  BlogPostPage.init();
});
