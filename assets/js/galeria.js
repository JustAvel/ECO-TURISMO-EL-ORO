/* ============================================
   ECOTURISMO EL ORO - GALERÍA JAVASCRIPT
   Funcionalidades para la galería fotográfica
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  GaleriaPage.init();
});


const GaleriaPage = {
  images: [],
  filteredImages: [],
  currentFilter: 'all',
  currentView: 'grid',
  currentImageIndex: 0,
  imagesPerPage: 12,
  currentPage: 1,
  
  init() {
    this.loadImages();
    this.setupFilters();
    this.setupViewToggle();
    this.setupLightbox();
    this.setupUploadModal();
    this.animateStats();
    
    console.log('📸 Galería page initialized');
  },
  
  loadImages() {
    // Obtener imágenes del localStorage o usar las por defecto
    this.images = Storage.obtener('galeria') || this.getDefaultImages();
    this.filteredImages = [...this.images];
    this.renderGallery();
  },
  
  getDefaultImages() {
    return [
      {
        id: 1,
        titulo: "Amanecer en Buenaventura",
        categoria: "paisajes",
        ubicacion: "Reserva Buenaventura",
        descripcion: "Los primeros rayos del sol iluminando el bosque nublado",
        imagenUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400",
        fotografo: "Carlos Medina",
        likes: 156,
        fecha: "2025-01-10"
      },
      {
        id: 2,
        titulo: "Tucán del Chocó",
        categoria: "fauna",
        ubicacion: "Bosque Protector",
        descripcion: "Magnífico ejemplar de tucán en su hábitat natural",
        imagenUrl: "https://images.unsplash.com/photo-1544923246-77307dd628b0?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1544923246-77307dd628b0?w=400",
        fotografo: "Patricia Vásquez",
        likes: 234,
        fecha: "2025-01-08"
      },
      {
        id: 3,
        titulo: "Orquídea Silvestre",
        categoria: "flora",
        ubicacion: "Sendero El Bosque",
        descripcion: "Orquídea endémica encontrada en las laderas montañosas",
        imagenUrl: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1567746455504-cb3213f8f5b8?w=400",
        fotografo: "Ana García",
        likes: 189,
        fecha: "2025-01-05"
      },
      {
        id: 4,
        titulo: "Arquitectura Colonial Zaruma",
        categoria: "cultura",
        ubicacion: "Zaruma Centro",
        descripcion: "Detalle de los balcones tradicionales de la ciudad patrimonial",
        imagenUrl: "https://images.unsplash.com/photo-1569996080485-88ea34ef6755?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1569996080485-88ea34ef6755?w=400",
        fotografo: "Roberto Campoverde",
        likes: 145,
        fecha: "2025-01-03"
      },
      {
        id: 5,
        titulo: "Cascada Escondida",
        categoria: "paisajes",
        ubicacion: "Piñas",
        descripcion: "Impresionante cascada de 40 metros en medio del bosque húmedo",
        imagenUrl: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=400",
        fotografo: "María Torres",
        likes: 278,
        fecha: "2024-12-28"
      },
      {
        id: 6,
        titulo: "Colibrí Esmeralda",
        categoria: "fauna",
        ubicacion: "Buenaventura",
        descripcion: "Colibrí alimentándose del néctar de las flores",
        imagenUrl: "https://images.unsplash.com/photo-1579380656108-f98e4df8ea62?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1579380656108-f98e4df8ea62?w=400",
        fotografo: "Patricia Vásquez",
        likes: 312,
        fecha: "2024-12-25"
      },
      {
        id: 7,
        titulo: "Kayak en los Manglares",
        categoria: "aventura",
        ubicacion: "Isla Jambelí",
        descripcion: "Explorando los canales de manglar en kayak",
        imagenUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400",
        fotografo: "Luis Mendoza",
        likes: 167,
        fecha: "2024-12-22"
      },
      {
        id: 8,
        titulo: "Bosque Petrificado",
        categoria: "paisajes",
        ubicacion: "Puyango",
        descripcion: "Fósiles de árboles de millones de años",
        imagenUrl: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=400",
        fotografo: "Carlos Medina",
        likes: 198,
        fecha: "2024-12-20"
      },
      {
        id: 9,
        titulo: "Heliconias Tropicales",
        categoria: "flora",
        ubicacion: "Reserva Ecológica",
        descripcion: "Coloridas heliconias en plena floración",
        imagenUrl: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=400",
        fotografo: "Ana García",
        likes: 134,
        fecha: "2024-12-18"
      },
      {
        id: 10,
        titulo: "Festividad Local",
        categoria: "cultura",
        ubicacion: "Machala",
        descripcion: "Celebración tradicional con danzas típicas",
        imagenUrl: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400",
        fotografo: "Carmen Espinoza",
        likes: 156,
        fecha: "2024-12-15"
      },
      {
        id: 11,
        titulo: "Sendero del Bosque",
        categoria: "aventura",
        ubicacion: "Buenaventura",
        descripcion: "Caminata por los senderos del bosque nublado",
        imagenUrl: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400",
        fotografo: "Luis Mendoza",
        likes: 189,
        fecha: "2024-12-12"
      },
      {
        id: 12,
        titulo: "Puesta de Sol Playera",
        categoria: "paisajes",
        ubicacion: "Playas de Jambelí",
        descripcion: "Atardecer dorado sobre el océano Pacífico",
        imagenUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
        fotografo: "María Torres",
        likes: 267,
        fecha: "2024-12-10"
      },
      {
        id: 13,
        titulo: "Rana de Cristal",
        categoria: "fauna",
        ubicacion: "Bosque Húmedo",
        descripcion: "Pequeña rana de cristal sobre una hoja",
        imagenUrl: "https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=400",
        fotografo: "Patricia Vásquez",
        likes: 178,
        fecha: "2024-12-08"
      },
      {
        id: 14,
        titulo: "Café de Zaruma",
        categoria: "cultura",
        ubicacion: "Zaruma",
        descripcion: "Proceso artesanal de preparación del café",
        imagenUrl: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400",
        fotografo: "Roberto Campoverde",
        likes: 145,
        fecha: "2024-12-05"
      },
      {
        id: 15,
        titulo: "Rappel en Cascada",
        categoria: "aventura",
        ubicacion: "Cascada El Tigre",
        descripcion: "Aventura extrema descendiendo por la cascada",
        imagenUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=400",
        fotografo: "Luis Mendoza",
        likes: 234,
        fecha: "2024-12-03"
      },
      {
        id: 16,
        titulo: "Bromelias Gigantes",
        categoria: "flora",
        ubicacion: "Piñas",
        descripcion: "Impresionantes bromelias en lo alto de los árboles",
        imagenUrl: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800",
        imagenThumb: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=400",
        fotografo: "Ana García",
        likes: 123,
        fecha: "2024-12-01"
      }
    ];
  },
  
  renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;
    
    const imagesToShow = this.filteredImages.slice(0, this.currentPage * this.imagesPerPage);
    
    if (imagesToShow.length === 0) {
      grid.innerHTML = `
        <div class="gallery-empty">
          <i class="fas fa-images"></i>
          <h3>No hay imágenes</h3>
          <p>No se encontraron imágenes para esta categoría</p>
        </div>
      `;
      return;
    }
    
    grid.innerHTML = imagesToShow.map((img, index) => this.createGalleryItem(img, index)).join('');
    
    // Agregar eventos
    grid.querySelectorAll('.gallery-item').forEach((item, index) => {
      item.addEventListener('click', (e) => {
        if (!e.target.closest('.gallery-item__action')) {
          this.openLightbox(index);
        }
      });
      
      // Botón de like
      const likeBtn = item.querySelector('[data-action="like"]');
      if (likeBtn) {
        likeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.toggleLike(imagesToShow[index].id, likeBtn);
        });
      }
    });
    
    // Mostrar/ocultar botón de cargar más
    const loadMore = document.getElementById('loadMore');
    if (loadMore) {
      const hasMore = this.filteredImages.length > imagesToShow.length;
      loadMore.style.display = hasMore ? 'block' : 'none';
      
      const loadMoreBtn = loadMore.querySelector('button');
      if (loadMoreBtn) {
        loadMoreBtn.onclick = () => {
          this.currentPage++;
          this.renderGallery();
        };
      }
    }
    
    // Aplicar vista
    grid.classList.toggle('masonry', this.currentView === 'masonry');
  },
  
  createGalleryItem(img, index) {
    const likes = Storage.obtener('galeria_likes') || {};
    const isLiked = likes[img.id];
    
    const categoryNames = {
      'paisajes': 'Paisajes',
      'fauna': 'Fauna',
      'flora': 'Flora',
      'cultura': 'Cultura',
      'aventura': 'Aventura'
    };
    
    return `
      <article class="gallery-item" data-id="${img.id}" data-index="${index}">
        <img src="${img.imagenThumb || img.imagenUrl}" alt="${img.titulo}" class="gallery-item__image" loading="lazy">
        <span class="gallery-item__category">${categoryNames[img.categoria] || img.categoria}</span>
        <div class="gallery-item__overlay">
          <div class="gallery-item__info">
            <h3 class="gallery-item__title">${img.titulo}</h3>
            <span class="gallery-item__location">
              <i class="fas fa-map-marker-alt"></i> ${img.ubicacion}
            </span>
          </div>
        </div>
        <div class="gallery-item__actions">
          <button class="gallery-item__action ${isLiked ? 'liked' : ''}" data-action="like" aria-label="Me gusta">
            <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i>
          </button>
        </div>
      </article>
    `;
  },
  
  setupFilters() {
    const buttons = document.querySelectorAll('.gallery-filter__btn');
    
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        this.currentFilter = btn.dataset.filter;
        this.currentPage = 1;
        
        if (this.currentFilter === 'all') {
          this.filteredImages = [...this.images];
        } else {
          this.filteredImages = this.images.filter(img => img.categoria === this.currentFilter);
        }
        
        this.renderGallery();
      });
    });
  },
  
  setupViewToggle() {
    const buttons = document.querySelectorAll('.gallery-view__btn');
    
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        this.currentView = btn.dataset.view;
        const grid = document.getElementById('galleryGrid');
        if (grid) {
          grid.classList.toggle('masonry', this.currentView === 'masonry');
        }
      });
    });
  },
  
  toggleLike(imageId, btn) {
    const likes = Storage.obtener('galeria_likes') || {};
    const isLiked = !likes[imageId];
    
    if (isLiked) {
      likes[imageId] = true;
    } else {
      delete likes[imageId];
    }
    
    Storage.guardar('galeria_likes', likes);
    
    // Actualizar UI
    btn.classList.toggle('liked', isLiked);
    const icon = btn.querySelector('i');
    icon.className = isLiked ? 'fas fa-heart' : 'far fa-heart';
    
    Toast.show(isLiked ? '❤️ Añadido a favoritos' : 'Eliminado de favoritos', isLiked ? 'success' : 'info');
  },
  
  // ============================================
  // LIGHTBOX
  // ============================================
  setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    // Cerrar
    lightbox.querySelector('.lightbox__close').addEventListener('click', () => this.closeLightbox());
    
    // Navegación
    lightbox.querySelector('.lightbox__nav--prev').addEventListener('click', () => this.navigateLightbox(-1));
    lightbox.querySelector('.lightbox__nav--next').addEventListener('click', () => this.navigateLightbox(1));
    
    // Click fuera
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox__content')) {
        this.closeLightbox();
      }
    });
    
    // Teclado
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      
      if (e.key === 'Escape') this.closeLightbox();
      if (e.key === 'ArrowLeft') this.navigateLightbox(-1);
      if (e.key === 'ArrowRight') this.navigateLightbox(1);
    });
    
    // Acciones del lightbox
    lightbox.querySelectorAll('.lightbox__action').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        this.handleLightboxAction(action, btn);
      });
    });
  },
  
  openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    this.currentImageIndex = index;
    this.updateLightboxContent();
    this.renderThumbnails();
    
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  },
  
  closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;
    
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  },
  
  navigateLightbox(direction) {
    const imagesToShow = this.filteredImages.slice(0, this.currentPage * this.imagesPerPage);
    this.currentImageIndex += direction;
    
    if (this.currentImageIndex < 0) {
      this.currentImageIndex = imagesToShow.length - 1;
    } else if (this.currentImageIndex >= imagesToShow.length) {
      this.currentImageIndex = 0;
    }
    
    this.updateLightboxContent();
    this.updateThumbnailActive();
  },
  
  updateLightboxContent() {
    const imagesToShow = this.filteredImages.slice(0, this.currentPage * this.imagesPerPage);
    const img = imagesToShow[this.currentImageIndex];
    if (!img) return;
    
    const lightboxImage = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');
    
    if (lightboxImage) {
      lightboxImage.src = img.imagenUrl;
      lightboxImage.alt = img.titulo;
    }
    
    if (caption) {
      caption.querySelector('.lightbox__title').textContent = img.titulo;
      caption.querySelector('.lightbox__description').textContent = img.descripcion || '';
      caption.querySelector('.lightbox__location').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${img.ubicacion}`;
      caption.querySelector('.lightbox__photographer').innerHTML = `<i class="fas fa-camera"></i> ${img.fotografo}`;
    }
    
    // Actualizar estado del like
    const likes = Storage.obtener('galeria_likes') || {};
    const isLiked = likes[img.id];
    const likeBtn = document.querySelector('.lightbox__action[data-action="like"]');
    if (likeBtn) {
      likeBtn.classList.toggle('liked', isLiked);
      likeBtn.querySelector('i').className = isLiked ? 'fas fa-heart' : 'far fa-heart';
      likeBtn.querySelector('.lightbox__action-count').textContent = img.likes + (isLiked ? 1 : 0);
    }
  },
  
  renderThumbnails() {
    const container = document.getElementById('lightboxThumbnails');
    if (!container) return;
    
    const imagesToShow = this.filteredImages.slice(0, this.currentPage * this.imagesPerPage);
    
    container.innerHTML = imagesToShow.map((img, index) => `
      <div class="lightbox__thumbnail ${index === this.currentImageIndex ? 'active' : ''}" data-index="${index}">
        <img src="${img.imagenThumb || img.imagenUrl}" alt="${img.titulo}">
      </div>
    `).join('');
    
    // Eventos
    container.querySelectorAll('.lightbox__thumbnail').forEach(thumb => {
      thumb.addEventListener('click', () => {
        this.currentImageIndex = parseInt(thumb.dataset.index);
        this.updateLightboxContent();
        this.updateThumbnailActive();
      });
    });
  },
  
  updateThumbnailActive() {
    const thumbnails = document.querySelectorAll('.lightbox__thumbnail');
    thumbnails.forEach((thumb, index) => {
      thumb.classList.toggle('active', index === this.currentImageIndex);
    });
    
    // Scroll al thumbnail activo
    const activeThumb = document.querySelector('.lightbox__thumbnail.active');
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  },
  
  handleLightboxAction(action, btn) {
    const imagesToShow = this.filteredImages.slice(0, this.currentPage * this.imagesPerPage);
    const img = imagesToShow[this.currentImageIndex];
    
    switch (action) {
      case 'like':
        const likes = Storage.obtener('galeria_likes') || {};
        const isLiked = !likes[img.id];
        
        if (isLiked) {
          likes[img.id] = true;
        } else {
          delete likes[img.id];
        }
        
        Storage.guardar('galeria_likes', likes);
        
        btn.classList.toggle('liked', isLiked);
        btn.querySelector('i').className = isLiked ? 'fas fa-heart' : 'far fa-heart';
        btn.querySelector('.lightbox__action-count').textContent = img.likes + (isLiked ? 1 : 0);
        
        // Actualizar también en la galería
        this.renderGallery();
        break;
        
      case 'share':
        if (navigator.share) {
          navigator.share({
            title: img.titulo,
            text: img.descripcion,
            url: window.location.href
          });
        } else {
          // Copiar URL al portapapeles
          navigator.clipboard.writeText(window.location.href);
          Toast.show('📋 Enlace copiado al portapapeles', 'success');
        }
        break;
        
      case 'download':
        // Simular descarga
        const link = document.createElement('a');
        link.href = img.imagenUrl;
        link.download = `${img.titulo.toLowerCase().replace(/\s+/g, '-')}.jpg`;
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        Toast.show('📥 Descargando imagen...', 'info');
        break;
    }
  },
  
  // ============================================
  // UPLOAD MODAL
  // ============================================
  setupUploadModal() {
    const modal = document.getElementById('uploadModal');
    const openBtn = document.getElementById('submitPhotoBtn');
    const cancelBtn = document.getElementById('cancelUpload');
    const form = document.getElementById('uploadForm');
    const dropzone = document.getElementById('dropzone');
    const fileInput = document.getElementById('fileInput');
    const preview = document.getElementById('uploadPreview');
    const previewImage = document.getElementById('previewImage');
    const removeBtn = document.getElementById('removeImage');
    
    if (!modal || !openBtn) return;
    
    // Abrir modal
    openBtn.addEventListener('click', () => {
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    
    // Cerrar modal
    const closeModal = () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      form.reset();
      preview.style.display = 'none';
      dropzone.style.display = 'block';
    };
    
    modal.querySelector('.modal__close').addEventListener('click', closeModal);
    modal.querySelector('.modal__overlay').addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);
    
    // Drag and drop
    if (dropzone) {
      ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, (e) => {
          e.preventDefault();
          e.stopPropagation();
        });
      });
      
      ['dragenter', 'dragover'].forEach(eventName => {
        dropzone.addEventListener(eventName, () => dropzone.classList.add('dragover'));
      });
      
      ['dragleave', 'drop'].forEach(eventName => {
        dropzone.addEventListener(eventName, () => dropzone.classList.remove('dragover'));
      });
      
      dropzone.addEventListener('drop', (e) => {
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
          this.handleFileSelect(file, previewImage, preview, dropzone);
        }
      });
    }
    
    // File input
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          this.handleFileSelect(file, previewImage, preview, dropzone);
        }
      });
    }
    
    // Remover imagen
    if (removeBtn) {
      removeBtn.addEventListener('click', () => {
        preview.style.display = 'none';
        dropzone.style.display = 'block';
        fileInput.value = '';
      });
    }
    
    // Submit form
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const newImage = {
          id: Date.now(),
          titulo: formData.get('titulo'),
          categoria: formData.get('categoria'),
          ubicacion: formData.get('ubicacion') || 'El Oro, Ecuador',
          descripcion: formData.get('descripcion'),
          imagenUrl: previewImage.src || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
          imagenThumb: previewImage.src || 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400',
          fotografo: formData.get('fotografo') || 'Anónimo',
          likes: 0,
          fecha: new Date().toISOString().split('T')[0]
        };
        
        // Guardar en localStorage
        this.images.unshift(newImage);
        Storage.guardar('galeria', this.images);
        
        // Actualizar vista
        if (this.currentFilter === 'all' || this.currentFilter === newImage.categoria) {
          this.filteredImages.unshift(newImage);
        }
        this.renderGallery();
        
        closeModal();
        Toast.show('✅ ¡Fotografía subida exitosamente!', 'success');
      });
    }
  },
  
  handleFileSelect(file, previewImage, preview, dropzone) {
    if (file.size > 5 * 1024 * 1024) {
      Toast.show('El archivo es demasiado grande. Máximo 5MB', 'error');
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
      previewImage.src = e.target.result;
      preview.style.display = 'block';
      dropzone.style.display = 'none';
    };
    reader.readAsDataURL(file);
  },
  
  // ============================================
  // STATS ANIMATION
  // ============================================
  animateStats() {
    const stats = document.querySelectorAll('.gallery-stat__number');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const finalValue = parseInt(target.dataset.count);
          this.animateCounter(target, finalValue);
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => observer.observe(stat));
  },
  
  animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (target - start) * easeOut);
      
      element.textContent = current.toLocaleString('es-EC');
      
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        element.textContent = target.toLocaleString('es-EC');
      }
    };
    
    requestAnimationFrame(update);
  }
};


window.GaleriaPage = GaleriaPage;
