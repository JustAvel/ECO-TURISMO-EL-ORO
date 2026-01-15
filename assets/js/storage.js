/**
 * ============================================
 * ECOTURISMO EL ORO - Sistema de Almacenamiento
 * Manejo de localStorage y sessionStorage
 * ============================================
 */

const Storage = {
  // Claves de almacenamiento
  KEYS: {
    RUTAS: 'ecoturismo_rutas',
    ESPECIES: 'ecoturismo_especies',
    BLOG_POSTS: 'ecoturismo_blog_posts',
    EVENTOS: 'ecoturismo_eventos',
    TESTIMONIOS: 'ecoturismo_testimonios',
    GALERIA: 'ecoturismo_galeria',
    HISTORIA: 'ecoturismo_historia',
    FESTIVIDADES: 'ecoturismo_festividades',
    RESERVAS: 'ecoturismo_reservas',
    COMENTARIOS: 'ecoturismo_comentarios',
    NEWSLETTER: 'ecoturismo_newsletter',
    FAVORITOS: 'ecoturismo_favoritos',
    LIKED_POSTS: 'ecoturismo_liked_posts',
    LIKED_IMAGES: 'ecoturismo_liked_images',
    CONTACTO: 'ecoturismo_contacto',
    PREFERENCIAS: 'ecoturismo_preferencias',
    HUELLA_CARBONO: 'ecoturismo_huella_carbono',
    INITIALIZED: 'ecoturismo_initialized'
  },

  /**
   * Guarda datos en localStorage
   * @param {string} key - Clave de almacenamiento
   * @param {any} data - Datos a guardar
   */
  guardar(key, data) {
    try {
      const jsonData = JSON.stringify(data);
      localStorage.setItem(key, jsonData);
      return true;
    } catch (error) {
      console.error('Error al guardar en localStorage:', error);
      return false;
    }
  },

  /**
   * Obtiene datos de localStorage
   * @param {string} key - Clave de almacenamiento
   * @returns {any} - Datos parseados o null
   */
  obtener(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error al obtener de localStorage:', error);
      return null;
    }
  },

  /**
   * Elimina datos de localStorage
   * @param {string} key - Clave de almacenamiento
   */
  eliminar(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error al eliminar de localStorage:', error);
      return false;
    }
  },

  /**
   * Actualiza un item específico en un array almacenado
   * @param {string} key - Clave de almacenamiento
   * @param {number|string} id - ID del item a actualizar
   * @param {object} nuevosDatos - Datos a actualizar
   */
  actualizarItem(key, id, nuevosDatos) {
    try {
      const datos = this.obtener(key);
      if (!Array.isArray(datos)) return false;

      const index = datos.findIndex(item => item.id === id);
      if (index === -1) return false;

      datos[index] = { ...datos[index], ...nuevosDatos };
      return this.guardar(key, datos);
    } catch (error) {
      console.error('Error al actualizar item:', error);
      return false;
    }
  },

  /**
   * Agrega un item a un array almacenado
   * @param {string} key - Clave de almacenamiento
   * @param {object} item - Item a agregar
   */
  agregarItem(key, item) {
    try {
      let datos = this.obtener(key);
      if (!Array.isArray(datos)) datos = [];

      // Generar ID único si no existe
      if (!item.id) {
        item.id = Date.now();
      }

      datos.push(item);
      return this.guardar(key, datos);
    } catch (error) {
      console.error('Error al agregar item:', error);
      return false;
    }
  },

  /**
   * Elimina un item de un array almacenado
   * @param {string} key - Clave de almacenamiento
   * @param {number|string} id - ID del item a eliminar
   */
  eliminarItem(key, id) {
    try {
      const datos = this.obtener(key);
      if (!Array.isArray(datos)) return false;

      const nuevosDatos = datos.filter(item => item.id !== id);
      return this.guardar(key, nuevosDatos);
    } catch (error) {
      console.error('Error al eliminar item:', error);
      return false;
    }
  },

  /**
   * Guarda en sessionStorage
   * @param {string} key - Clave de almacenamiento
   * @param {any} data - Datos a guardar
   */
  guardarSession(key, data) {
    try {
      const jsonData = JSON.stringify(data);
      sessionStorage.setItem(key, jsonData);
      return true;
    } catch (error) {
      console.error('Error al guardar en sessionStorage:', error);
      return false;
    }
  },

  /**
   * Obtiene de sessionStorage
   * @param {string} key - Clave de almacenamiento
   */
  obtenerSession(key) {
    try {
      const data = sessionStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error al obtener de sessionStorage:', error);
      return null;
    }
  },

  /**
   * Limpia todos los datos de la aplicación
   */
  limpiarTodo() {
    Object.values(this.KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    console.log('Todos los datos han sido eliminados');
  },

  /**
   * Verifica si es la primera visita
   */
  esPrimeraVisita() {
    return !localStorage.getItem(this.KEYS.INITIALIZED);
  },

  /**
   * Carga datos desde un archivo JSON
   * @param {string} url - URL del archivo JSON
   */
  async cargarDesdeJSON(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error(`Error al cargar ${url}:`, error);
      return null;
    }
  },

  /**
   * Inicializa todos los datos desde archivos JSON
   */
  async inicializarDatos() {
    if (!this.esPrimeraVisita()) {
      console.log('Datos ya inicializados');
      return;
    }

    console.log('Inicializando datos por primera vez...');

    const archivos = [
      { url: 'assets/data/rutas.json', key: this.KEYS.RUTAS },
      { url: 'assets/data/especies.json', key: this.KEYS.ESPECIES },
      { url: 'assets/data/blog-posts.json', key: this.KEYS.BLOG_POSTS },
      { url: 'assets/data/eventos.json', key: this.KEYS.EVENTOS },
      { url: 'assets/data/testimonios.json', key: this.KEYS.TESTIMONIOS },
      { url: 'assets/data/galeria.json', key: this.KEYS.GALERIA },
      { url: 'assets/data/historia.json', key: this.KEYS.HISTORIA },
      { url: 'assets/data/festividades.json', key: this.KEYS.FESTIVIDADES }
    ];

    for (const archivo of archivos) {
      const datos = await this.cargarDesdeJSON(archivo.url);
      if (datos) {
        this.guardar(archivo.key, datos);
        console.log(`✓ ${archivo.key} cargado`);
      }
    }

    // Inicializar arrays vacíos para datos de usuario
    this.guardar(this.KEYS.RESERVAS, []);
    this.guardar(this.KEYS.COMENTARIOS, {});
    this.guardar(this.KEYS.NEWSLETTER, []);
    this.guardar(this.KEYS.FAVORITOS, { rutas: [], especies: [] });
    this.guardar(this.KEYS.LIKED_POSTS, []);
    this.guardar(this.KEYS.LIKED_IMAGES, []);
    this.guardar(this.KEYS.CONTACTO, []);
    this.guardar(this.KEYS.PREFERENCIAS, { tema: 'light', idioma: 'es' });

    // Marcar como inicializado
    localStorage.setItem(this.KEYS.INITIALIZED, 'true');
    console.log('✓ Inicialización completada');
  }
};

/**
 * Sistema de Favoritos
 */
const Favoritos = {
  /**
   * Toggle favorito para rutas o especies
   * @param {string} tipo - 'rutas' o 'especies'
   * @param {number} id - ID del item
   */
  toggle(tipo, id) {
    const favoritos = Storage.obtener(Storage.KEYS.FAVORITOS) || { rutas: [], especies: [] };
    const index = favoritos[tipo].indexOf(id);

    if (index === -1) {
      favoritos[tipo].push(id);
    } else {
      favoritos[tipo].splice(index, 1);
    }

    Storage.guardar(Storage.KEYS.FAVORITOS, favoritos);
    return index === -1; // Retorna true si se agregó
  },

  /**
   * Verifica si un item es favorito
   * @param {string} tipo - 'rutas' o 'especies'
   * @param {number} id - ID del item
   */
  esFavorito(tipo, id) {
    const favoritos = Storage.obtener(Storage.KEYS.FAVORITOS) || { rutas: [], especies: [] };
    return favoritos[tipo].includes(id);
  },

  /**
   * Obtiene todos los favoritos de un tipo
   * @param {string} tipo - 'rutas' o 'especies'
   */
  obtenerTodos(tipo) {
    const favoritos = Storage.obtener(Storage.KEYS.FAVORITOS) || { rutas: [], especies: [] };
    return favoritos[tipo];
  }
};

/**
 * Sistema de Likes para posts e imágenes
 */
const Likes = {
  /**
   * Toggle like para posts
   * @param {number} postId - ID del post
   */
  togglePost(postId) {
    const likedPosts = Storage.obtener(Storage.KEYS.LIKED_POSTS) || [];
    const index = likedPosts.indexOf(postId);

    if (index === -1) {
      likedPosts.push(postId);
      this._actualizarContador(Storage.KEYS.BLOG_POSTS, postId, 1);
    } else {
      likedPosts.splice(index, 1);
      this._actualizarContador(Storage.KEYS.BLOG_POSTS, postId, -1);
    }

    Storage.guardar(Storage.KEYS.LIKED_POSTS, likedPosts);
    return index === -1;
  },

  /**
   * Toggle like para imágenes
   * @param {number} imageId - ID de la imagen
   */
  toggleImage(imageId) {
    const likedImages = Storage.obtener(Storage.KEYS.LIKED_IMAGES) || [];
    const index = likedImages.indexOf(imageId);

    if (index === -1) {
      likedImages.push(imageId);
      this._actualizarContador(Storage.KEYS.GALERIA, imageId, 1);
    } else {
      likedImages.splice(index, 1);
      this._actualizarContador(Storage.KEYS.GALERIA, imageId, -1);
    }

    Storage.guardar(Storage.KEYS.LIKED_IMAGES, likedImages);
    return index === -1;
  },

  /**
   * Actualiza el contador de likes
   */
  _actualizarContador(key, id, delta) {
    const items = Storage.obtener(key);
    if (!items) return;

    const item = items.find(i => i.id === id);
    if (item) {
      item.likes = (item.likes || 0) + delta;
      Storage.guardar(key, items);
    }
  },

  /**
   * Verifica si un post tiene like
   */
  postTieneLike(postId) {
    const likedPosts = Storage.obtener(Storage.KEYS.LIKED_POSTS) || [];
    return likedPosts.includes(postId);
  },

  /**
   * Verifica si una imagen tiene like
   */
  imagenTieneLike(imageId) {
    const likedImages = Storage.obtener(Storage.KEYS.LIKED_IMAGES) || [];
    return likedImages.includes(imageId);
  }
};

/**
 * Sistema de Vistas
 */
const Vistas = {
  /**
   * Registra una vista para un post
   * @param {number} postId - ID del post
   */
  registrarVistaPost(postId) {
    const sessionKey = `visto_post_${postId}`;
    
    // Verificar si ya se vio en esta sesión
    if (Storage.obtenerSession(sessionKey)) {
      return false;
    }

    // Incrementar contador
    const posts = Storage.obtener(Storage.KEYS.BLOG_POSTS);
    if (posts) {
      const post = posts.find(p => p.id === postId);
      if (post) {
        post.vistas = (post.vistas || 0) + 1;
        Storage.guardar(Storage.KEYS.BLOG_POSTS, posts);
      }
    }

    // Marcar como visto en esta sesión
    Storage.guardarSession(sessionKey, true);
    return true;
  }
};

/**
 * Sistema de Comentarios
 */
const Comentarios = {
  /**
   * Obtiene comentarios de un post
   * @param {number} postId - ID del post
   */
  obtener(postId) {
    const todosComentarios = Storage.obtener(Storage.KEYS.COMENTARIOS) || {};
    return todosComentarios[postId] || [];
  },

  /**
   * Agrega un comentario
   * @param {number} postId - ID del post
   * @param {object} comentario - Datos del comentario
   */
  agregar(postId, comentario) {
    const todosComentarios = Storage.obtener(Storage.KEYS.COMENTARIOS) || {};
    
    if (!todosComentarios[postId]) {
      todosComentarios[postId] = [];
    }

    const nuevoComentario = {
      id: Date.now(),
      ...comentario,
      fecha: new Date().toISOString(),
      respuestas: []
    };

    todosComentarios[postId].unshift(nuevoComentario);
    Storage.guardar(Storage.KEYS.COMENTARIOS, todosComentarios);
    return nuevoComentario;
  },

  /**
   * Agrega una respuesta a un comentario
   * @param {number} postId - ID del post
   * @param {number} comentarioId - ID del comentario padre
   * @param {object} respuesta - Datos de la respuesta
   */
  agregarRespuesta(postId, comentarioId, respuesta) {
    const todosComentarios = Storage.obtener(Storage.KEYS.COMENTARIOS) || {};
    const comentarios = todosComentarios[postId] || [];
    
    const comentario = comentarios.find(c => c.id === comentarioId);
    if (comentario) {
      const nuevaRespuesta = {
        id: Date.now(),
        ...respuesta,
        fecha: new Date().toISOString()
      };
      comentario.respuestas.push(nuevaRespuesta);
      Storage.guardar(Storage.KEYS.COMENTARIOS, todosComentarios);
      return nuevaRespuesta;
    }
    return null;
  },

  /**
   * Cuenta total de comentarios de un post
   * @param {number} postId - ID del post
   */
  contar(postId) {
    const comentarios = this.obtener(postId);
    let total = comentarios.length;
    comentarios.forEach(c => {
      total += (c.respuestas || []).length;
    });
    return total;
  }
};

/**
 * Sistema de Reservas
 */
const Reservas = {
  /**
   * Crea una nueva reserva
   * @param {object} datosReserva - Datos de la reserva
   */
  crear(datosReserva) {
    const reserva = {
      id: Date.now(),
      numeroReserva: `ECO-${Date.now().toString().slice(-8)}`,
      ...datosReserva,
      estado: 'pendiente',
      fechaCreacion: new Date().toISOString()
    };

    // Guardar reserva
    Storage.agregarItem(Storage.KEYS.RESERVAS, reserva);

    // Actualizar cupos del evento
    const eventos = Storage.obtener(Storage.KEYS.EVENTOS);
    if (eventos) {
      const evento = eventos.find(e => e.id === datosReserva.eventoId);
      if (evento) {
        evento.cuposDisponibles -= datosReserva.numPersonas;
        Storage.guardar(Storage.KEYS.EVENTOS, eventos);
      }
    }

    return reserva;
  },

  /**
   * Obtiene todas las reservas
   */
  obtenerTodas() {
    return Storage.obtener(Storage.KEYS.RESERVAS) || [];
  },

  /**
   * Verifica disponibilidad de cupos
   * @param {number} eventoId - ID del evento
   * @param {number} numPersonas - Número de personas
   */
  verificarDisponibilidad(eventoId, numPersonas) {
    const eventos = Storage.obtener(Storage.KEYS.EVENTOS);
    if (!eventos) return false;

    const evento = eventos.find(e => e.id === eventoId);
    return evento && evento.cuposDisponibles >= numPersonas;
  }
};

/**
 * Sistema de Newsletter
 */
const Newsletter = {
  /**
   * Suscribe un email al newsletter
   * @param {string} email - Email a suscribir
   */
  suscribir(email) {
    const suscriptores = Storage.obtener(Storage.KEYS.NEWSLETTER) || [];
    
    // Verificar si ya existe
    if (suscriptores.some(s => s.email === email)) {
      return { exito: false, mensaje: 'Este email ya está suscrito' };
    }

    suscriptores.push({
      id: Date.now(),
      email,
      fecha: new Date().toISOString()
    });

    Storage.guardar(Storage.KEYS.NEWSLETTER, suscriptores);
    return { exito: true, mensaje: '¡Gracias por suscribirte!' };
  },

  /**
   * Verifica si un email está suscrito
   * @param {string} email - Email a verificar
   */
  estaSuscrito(email) {
    const suscriptores = Storage.obtener(Storage.KEYS.NEWSLETTER) || [];
    return suscriptores.some(s => s.email === email);
  }
};

/**
 * Sistema de Contacto
 */
const Contacto = {
  /**
   * Envía un mensaje de contacto
   * @param {object} datos - Datos del formulario
   */
  enviar(datos) {
    const mensaje = {
      id: Date.now(),
      ...datos,
      fecha: new Date().toISOString(),
      leido: false
    };

    Storage.agregarItem(Storage.KEYS.CONTACTO, mensaje);
    return mensaje;
  }
};

// Exportar para uso global
window.Storage = Storage;
window.Favoritos = Favoritos;
window.Likes = Likes;
window.Vistas = Vistas;
window.Comentarios = Comentarios;
window.Reservas = Reservas;
window.Newsletter = Newsletter;
window.Contacto = Contacto;
