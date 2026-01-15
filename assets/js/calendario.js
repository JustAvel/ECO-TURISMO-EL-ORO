/* ============================================
   ECOTURISMO EL ORO - CALENDARIO JAVASCRIPT
   Funcionalidades para el calendario de eventos
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  CalendarioPage.init();
});


const CalendarioPage = {
  currentDate: new Date(),
  events: [],
  filteredEvents: [],
  activeFilters: ['festival', 'tour', 'avistamiento', 'taller'],
  selectedDate: null,
  
  init() {
    this.loadEvents();
    this.renderCalendar();
    this.renderUpcomingEvents();
    this.renderFeaturedEvents();
    this.setupNavigation();
    this.setupFilters();
    this.setupModal();
    this.setupReminders();
    
    console.log('📅 Calendario page initialized');
  },
  
  loadEvents() {
    // Obtener eventos del localStorage o usar los por defecto
    this.events = Storage.obtener('eventos') || this.getDefaultEvents();
    this.filteredEvents = [...this.events];
  },
  
  getDefaultEvents() {
    const year = new Date().getFullYear();
    const month = new Date().getMonth();
    
    return [
      {
        id: 1,
        titulo: "Festival de Aves El Oro",
        tipo: "festival",
        fecha: new Date(year, month, 15).toISOString().split('T')[0],
        hora: "07:00",
        duracion: "3 días",
        ubicacion: "Buenaventura, El Oro",
        descripcion: "El evento más importante de aviturismo en la región. Talleres, caminatas guiadas y charlas con expertos internacionales.",
        imagenUrl: "https://images.unsplash.com/photo-1544923246-77307dd628b0?w=800",
        precio: 45,
        cuposDisponibles: 80,
        cuposTotal: 150,
        destacado: true,
        organizador: "Fundación Jocotoco"
      },
      {
        id: 2,
        titulo: "Tour Nocturno: Ranas del Bosque",
        tipo: "tour",
        fecha: new Date(year, month, 8).toISOString().split('T')[0],
        hora: "19:00",
        duracion: "4 horas",
        ubicacion: "Reserva Buenaventura",
        descripcion: "Expedición nocturna para observar anfibios endémicos y escuchar el coro nocturno del bosque.",
        imagenUrl: "https://images.unsplash.com/photo-1559253664-ca249d4608c6?w=800",
        precio: 25,
        cuposDisponibles: 12,
        cuposTotal: 15,
        destacado: false,
        organizador: "EcoGuías El Oro"
      },
      {
        id: 3,
        titulo: "Avistamiento de Colibríes",
        tipo: "avistamiento",
        fecha: new Date(year, month, 12).toISOString().split('T')[0],
        hora: "06:30",
        duracion: "5 horas",
        ubicacion: "Jardín de Colibríes, Piñas",
        descripcion: "Observa más de 20 especies de colibríes en uno de los mejores spots de la provincia.",
        imagenUrl: "https://images.unsplash.com/photo-1579380656108-f98e4df8ea62?w=800",
        precio: 35,
        cuposDisponibles: 8,
        cuposTotal: 10,
        destacado: true,
        organizador: "Birding El Oro"
      },
      {
        id: 4,
        titulo: "Taller de Fotografía de Naturaleza",
        tipo: "taller",
        fecha: new Date(year, month, 18).toISOString().split('T')[0],
        hora: "09:00",
        duracion: "6 horas",
        ubicacion: "Centro Cultural Machala",
        descripcion: "Aprende técnicas profesionales de fotografía de fauna y flora con el reconocido fotógrafo Carlos Medina.",
        imagenUrl: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800",
        precio: 60,
        cuposDisponibles: 15,
        cuposTotal: 20,
        destacado: false,
        organizador: "Foto Natura EC"
      },
      {
        id: 5,
        titulo: "Caminata al Bosque Petrificado",
        tipo: "tour",
        fecha: new Date(year, month, 22).toISOString().split('T')[0],
        hora: "08:00",
        duracion: "8 horas",
        ubicacion: "Puyango",
        descripcion: "Explora el fascinante bosque petrificado de Puyango con guías especializados en paleontología.",
        imagenUrl: "https://images.unsplash.com/photo-1440342359743-84fcb8c21f21?w=800",
        precio: 40,
        cuposDisponibles: 20,
        cuposTotal: 25,
        destacado: true,
        organizador: "Ecoturismo El Oro"
      },
      {
        id: 6,
        titulo: "Festival Gastronómico de El Oro",
        tipo: "festival",
        fecha: new Date(year, month, 25).toISOString().split('T')[0],
        hora: "11:00",
        duracion: "2 días",
        ubicacion: "Malecón de Machala",
        descripcion: "Degusta los mejores platos de la gastronomía orense: tigrillo, ceviche de concha, y más.",
        imagenUrl: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
        precio: 0,
        cuposDisponibles: 500,
        cuposTotal: 500,
        destacado: false,
        organizador: "Municipio de Machala"
      },
      {
        id: 7,
        titulo: "Kayak en los Manglares de Jambelí",
        tipo: "tour",
        fecha: new Date(year, month, 10).toISOString().split('T')[0],
        hora: "06:00",
        duracion: "5 horas",
        ubicacion: "Isla Jambelí",
        descripcion: "Recorre los canales de manglar en kayak y observa aves marinas, cangrejos y más.",
        imagenUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
        precio: 45,
        cuposDisponibles: 6,
        cuposTotal: 8,
        destacado: false,
        organizador: "Aventura El Oro"
      },
      {
        id: 8,
        titulo: "Taller de Identificación de Aves",
        tipo: "taller",
        fecha: new Date(year, month, 20).toISOString().split('T')[0],
        hora: "08:00",
        duracion: "4 horas",
        ubicacion: "Buenaventura",
        descripcion: "Aprende a identificar las principales especies de aves de El Oro con expertos ornitólogos.",
        imagenUrl: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=800",
        precio: 30,
        cuposDisponibles: 18,
        cuposTotal: 20,
        destacado: false,
        organizador: "Aves & Conservación"
      },
      {
        id: 9,
        titulo: "Avistamiento de Ballenas Jorobadas",
        tipo: "avistamiento",
        fecha: new Date(year, month + 1, 5).toISOString().split('T')[0],
        hora: "07:00",
        duracion: "6 horas",
        ubicacion: "Puerto Bolívar",
        descripcion: "Temporada de ballenas jorobadas. Observa estos majestuosos cetáceos en su migración anual.",
        imagenUrl: "https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800",
        precio: 85,
        cuposDisponibles: 10,
        cuposTotal: 12,
        destacado: true,
        organizador: "Ocean Tours EC"
      },
      {
        id: 10,
        titulo: "Noche de Estrellas en Zaruma",
        tipo: "tour",
        fecha: new Date(year, month, 28).toISOString().split('T')[0],
        hora: "19:00",
        duracion: "4 horas",
        ubicacion: "Cerro San Juan, Zaruma",
        descripcion: "Observación astronómica desde uno de los puntos más altos de la provincia con telescopios profesionales.",
        imagenUrl: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800",
        precio: 35,
        cuposDisponibles: 25,
        cuposTotal: 30,
        destacado: false,
        organizador: "Astro El Oro"
      }
    ];
  },
  
  // ============================================
  // CALENDAR RENDERING
  // ============================================
  renderCalendar() {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();
    
    // Actualizar título
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    document.getElementById('currentMonth').textContent = `${monthNames[month]} ${year}`;
    
    // Calcular días
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startingDay = firstDay.getDay();
    const totalDays = lastDay.getDate();
    
    // Días del mes anterior
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    
    const calendarDays = document.getElementById('calendarDays');
    let html = '';
    
    // Días del mes anterior
    for (let i = startingDay - 1; i >= 0; i--) {
      html += `<div class="calendar-day calendar-day--other-month">
        <span class="calendar-day__number">${prevMonthLastDay - i}</span>
      </div>`;
    }
    
    // Días del mes actual
    const today = new Date();
    for (let day = 1; day <= totalDays; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayEvents = this.getEventsForDate(dateStr);
      const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day;
      const isSelected = this.selectedDate === dateStr;
      
      let classes = 'calendar-day';
      if (isToday) classes += ' calendar-day--today';
      if (isSelected) classes += ' calendar-day--selected';
      if (dayEvents.length > 0) classes += ' calendar-day--has-events';
      
      const dots = dayEvents.slice(0, 3).map(event => 
        `<span class="calendar-day__dot calendar-day__dot--${event.tipo}"></span>`
      ).join('');
      
      html += `
        <div class="${classes}" data-date="${dateStr}">
          <span class="calendar-day__number">${day}</span>
          ${dayEvents.length > 0 ? `<div class="calendar-day__dots">${dots}</div>` : ''}
        </div>
      `;
    }
    
    // Días del mes siguiente
    const remainingDays = 42 - (startingDay + totalDays);
    for (let day = 1; day <= remainingDays; day++) {
      html += `<div class="calendar-day calendar-day--other-month">
        <span class="calendar-day__number">${day}</span>
      </div>`;
    }
    
    calendarDays.innerHTML = html;
    
    // Eventos de click en días
    calendarDays.querySelectorAll('.calendar-day:not(.calendar-day--other-month)').forEach(dayEl => {
      dayEl.addEventListener('click', () => {
        const date = dayEl.dataset.date;
        this.selectDate(date);
      });
    });
  },
  
  getEventsForDate(dateStr) {
    return this.filteredEvents.filter(event => {
      const eventDate = event.fecha;
      return eventDate === dateStr && this.activeFilters.includes(event.tipo);
    });
  },
  
  selectDate(dateStr) {
    this.selectedDate = dateStr;
    const events = this.getEventsForDate(dateStr);
    
    // Actualizar selección visual
    document.querySelectorAll('.calendar-day').forEach(day => {
      day.classList.remove('calendar-day--selected');
    });
    document.querySelector(`[data-date="${dateStr}"]`)?.classList.add('calendar-day--selected');
    
    // Mostrar eventos del día
    const section = document.getElementById('dayEventsSection');
    const grid = document.getElementById('dayEventsGrid');
    const title = document.getElementById('selectedDateTitle');
    
    const date = new Date(dateStr + 'T12:00:00');
    const formattedDate = date.toLocaleDateString('es-EC', {
      weekday: 'long',
      day: 'numeric',
      month: 'long'
    });
    
    title.textContent = `Eventos del ${formattedDate}`;
    
    if (events.length > 0) {
      grid.innerHTML = events.map(event => this.createEventCard(event)).join('');
      section.style.display = 'block';
      
      // Agregar eventos de click
      grid.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', () => {
          const eventId = parseInt(card.dataset.id);
          this.openEventModal(eventId);
        });
      });
      
      // Scroll suave a la sección
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      grid.innerHTML = `
        <div class="events-empty">
          <i class="fas fa-calendar-times"></i>
          <p>No hay eventos programados para este día</p>
        </div>
      `;
      section.style.display = 'block';
    }
  },
  
  createEventCard(event) {
    const typeNames = {
      'festival': 'Festival',
      'tour': 'Tour',
      'avistamiento': 'Avistamiento',
      'taller': 'Taller'
    };
    
    const fecha = new Date(event.fecha + 'T12:00:00');
    const fechaFormateada = fecha.toLocaleDateString('es-EC', {
      day: 'numeric',
      month: 'short'
    });
    
    return `
      <article class="event-card" data-id="${event.id}">
        <div class="event-card__image">
          <img src="${event.imagenUrl}" alt="${event.titulo}" loading="lazy">
          <span class="event-card__type event-card__type--${event.tipo}">${typeNames[event.tipo]}</span>
        </div>
        <div class="event-card__content">
          <span class="event-card__date">
            <i class="far fa-calendar"></i> ${fechaFormateada} - ${event.hora}
          </span>
          <h3 class="event-card__title">${event.titulo}</h3>
          <p class="event-card__description">${event.descripcion}</p>
        </div>
        <footer class="event-card__footer">
          <span class="event-card__location">
            <i class="fas fa-map-marker-alt"></i> ${event.ubicacion.split(',')[0]}
          </span>
          <span class="event-card__price">${event.precio === 0 ? 'Gratis' : `$${event.precio}`}</span>
        </footer>
      </article>
    `;
  },
  
  // ============================================
  // NAVIGATION
  // ============================================
  setupNavigation() {
    document.getElementById('prevMonth').addEventListener('click', () => {
      this.currentDate.setMonth(this.currentDate.getMonth() - 1);
      this.renderCalendar();
    });
    
    document.getElementById('nextMonth').addEventListener('click', () => {
      this.currentDate.setMonth(this.currentDate.getMonth() + 1);
      this.renderCalendar();
    });
    
    // Cerrar sección de eventos del día
    document.getElementById('closeDayEvents')?.addEventListener('click', () => {
      document.getElementById('dayEventsSection').style.display = 'none';
      this.selectedDate = null;
      document.querySelectorAll('.calendar-day').forEach(day => {
        day.classList.remove('calendar-day--selected');
      });
    });
  },
  
  // ============================================
  // FILTERS
  // ============================================
  setupFilters() {
    const filtersContainer = document.getElementById('eventFilters');
    if (!filtersContainer) return;
    
    filtersContainer.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
          this.activeFilters.push(checkbox.value);
        } else {
          this.activeFilters = this.activeFilters.filter(f => f !== checkbox.value);
        }
        
        this.renderCalendar();
        this.renderUpcomingEvents();
        
        // Si hay una fecha seleccionada, actualizar los eventos mostrados
        if (this.selectedDate) {
          this.selectDate(this.selectedDate);
        }
      });
    });
  },
  
  // ============================================
  // UPCOMING EVENTS
  // ============================================
  renderUpcomingEvents() {
    const container = document.getElementById('upcomingEvents');
    if (!container) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const upcoming = this.events
      .filter(event => {
        const eventDate = new Date(event.fecha + 'T12:00:00');
        return eventDate >= today && this.activeFilters.includes(event.tipo);
      })
      .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
      .slice(0, 5);
    
    if (upcoming.length === 0) {
      container.innerHTML = `
        <div class="events-empty">
          <i class="fas fa-calendar-check"></i>
          <p>No hay eventos próximos</p>
        </div>
      `;
      return;
    }
    
    const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 
                        'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    
    container.innerHTML = upcoming.map(event => {
      const fecha = new Date(event.fecha + 'T12:00:00');
      
      return `
        <article class="upcoming-event" data-id="${event.id}">
          <div class="upcoming-event__date">
            <span class="upcoming-event__day">${fecha.getDate()}</span>
            <span class="upcoming-event__month">${monthNames[fecha.getMonth()]}</span>
          </div>
          <div class="upcoming-event__info">
            <h4 class="upcoming-event__title">${event.titulo}</h4>
            <div class="upcoming-event__meta">
              <span><i class="far fa-clock"></i> ${event.hora}</span>
              <span><i class="fas fa-map-marker-alt"></i> ${event.ubicacion.split(',')[0]}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
    
    // Eventos de click
    container.querySelectorAll('.upcoming-event').forEach(item => {
      item.addEventListener('click', () => {
        const eventId = parseInt(item.dataset.id);
        this.openEventModal(eventId);
      });
    });
  },
  
  // ============================================
  // FEATURED EVENTS
  // ============================================
  renderFeaturedEvents() {
    const container = document.getElementById('featuredEventsGrid');
    if (!container) return;
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const featured = this.events
      .filter(event => {
        const eventDate = new Date(event.fecha + 'T12:00:00');
        return eventDate >= today && event.destacado;
      })
      .sort((a, b) => new Date(a.fecha) - new Date(b.fecha))
      .slice(0, 3);
    
    const typeNames = {
      'festival': 'Festival',
      'tour': 'Tour',
      'avistamiento': 'Avistamiento',
      'taller': 'Taller'
    };
    
    container.innerHTML = featured.map(event => {
      const fecha = new Date(event.fecha + 'T12:00:00');
      const fechaFormateada = fecha.toLocaleDateString('es-EC', {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      });
      
      // Calcular countdown
      const diffTime = fecha - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      let countdownText = '';
      if (diffDays === 0) countdownText = '¡Hoy!';
      else if (diffDays === 1) countdownText = 'Mañana';
      else countdownText = `En ${diffDays} días`;
      
      return `
        <article class="featured-event-card" data-id="${event.id}">
          <div class="featured-event-card__image">
            <img src="${event.imagenUrl}" alt="${event.titulo}" loading="lazy">
            <span class="featured-event-card__badge">${countdownText}</span>
            <div class="featured-event-card__countdown">
              <i class="far fa-clock"></i> ${event.duracion}
            </div>
          </div>
          <div class="featured-event-card__content">
            <span class="featured-event-card__type event-card__type--${event.tipo}">
              ${typeNames[event.tipo]}
            </span>
            <h3 class="featured-event-card__title">${event.titulo}</h3>
            <div class="featured-event-card__meta">
              <span><i class="far fa-calendar"></i> ${fechaFormateada}</span>
              <span><i class="fas fa-map-marker-alt"></i> ${event.ubicacion}</span>
            </div>
            <p class="featured-event-card__description">${event.descripcion}</p>
          </div>
          <footer class="featured-event-card__footer">
            <div class="featured-event-card__price">
              ${event.precio === 0 ? 'Gratis' : `$${event.precio}`}
              <small>por persona</small>
            </div>
            <button class="btn btn--primary btn--sm">Reservar</button>
          </footer>
        </article>
      `;
    }).join('');
    
    // Eventos de click
    container.querySelectorAll('.featured-event-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (!e.target.closest('button')) {
          const eventId = parseInt(card.dataset.id);
          this.openEventModal(eventId);
        }
      });
      
      card.querySelector('button')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const eventId = parseInt(card.dataset.id);
        this.openEventModal(eventId);
      });
    });
  },
  
  // ============================================
  // EVENT MODAL
  // ============================================
  setupModal() {
    const modal = document.getElementById('eventModal');
    if (!modal) return;
    
    modal.querySelector('.modal__close').addEventListener('click', () => this.closeModal());
    modal.querySelector('.modal__overlay').addEventListener('click', () => this.closeModal());
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        this.closeModal();
      }
    });
  },
  
  openEventModal(eventId) {
    const event = this.events.find(e => e.id === eventId);
    if (!event) return;
    
    const modal = document.getElementById('eventModal');
    const body = document.getElementById('eventModalBody');
    const title = document.getElementById('eventModalTitle');
    
    const typeNames = {
      'festival': 'Festival',
      'tour': 'Tour',
      'avistamiento': 'Avistamiento',
      'taller': 'Taller'
    };
    
    const fecha = new Date(event.fecha + 'T12:00:00');
    const fechaFormateada = fecha.toLocaleDateString('es-EC', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    
    title.textContent = event.titulo;
    
    body.innerHTML = `
      <div class="event-modal-content">
        <div class="event-modal__image">
          <img src="${event.imagenUrl}" alt="${event.titulo}">
        </div>
        <div class="event-modal__details">
          <span class="event-modal__type event-card__type--${event.tipo}">
            ${typeNames[event.tipo]}
          </span>
          <h3 class="event-modal__title">${event.titulo}</h3>
          <div class="event-modal__meta">
            <div class="event-modal__meta-item">
              <i class="far fa-calendar"></i>
              <span>${fechaFormateada}</span>
            </div>
            <div class="event-modal__meta-item">
              <i class="far fa-clock"></i>
              <span>${event.hora} (${event.duracion})</span>
            </div>
            <div class="event-modal__meta-item">
              <i class="fas fa-map-marker-alt"></i>
              <span>${event.ubicacion}</span>
            </div>
            <div class="event-modal__meta-item">
              <i class="fas fa-users"></i>
              <span>${event.cuposDisponibles} cupos disponibles de ${event.cuposTotal}</span>
            </div>
            <div class="event-modal__meta-item">
              <i class="fas fa-building"></i>
              <span>Organiza: ${event.organizador}</span>
            </div>
          </div>
          <p class="event-modal__description">${event.descripcion}</p>
          <div class="event-modal__price-box">
            <div class="event-modal__price">
              ${event.precio === 0 ? 'Entrada Libre' : `$${event.precio}`}
              <small>por persona</small>
            </div>
          </div>
          <div class="event-modal__actions">
            <button class="btn btn--primary" id="reserveEventBtn">
              <i class="fas fa-ticket-alt"></i> Reservar Lugar
            </button>
            <button class="btn btn--secondary" id="addReminderBtn">
              <i class="far fa-bell"></i> Añadir Recordatorio
            </button>
          </div>
        </div>
      </div>
    `;
    
    // Eventos de los botones
    body.querySelector('#reserveEventBtn').addEventListener('click', () => {
      this.reserveEvent(event);
    });
    
    body.querySelector('#addReminderBtn').addEventListener('click', () => {
      this.addReminder(event);
    });
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  },
  
  closeModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
  },
  
  reserveEvent(event) {
    // Guardar reserva en localStorage
    const reservas = Storage.obtener('reservas_eventos') || [];
    
    if (reservas.some(r => r.eventoId === event.id)) {
      Toast.show('Ya tienes una reserva para este evento', 'info');
      return;
    }
    
    reservas.push({
      id: Date.now(),
      eventoId: event.id,
      titulo: event.titulo,
      fecha: event.fecha,
      hora: event.hora,
      fechaReserva: new Date().toISOString()
    });
    
    Storage.guardar('reservas_eventos', reservas);
    Toast.show('✅ ¡Reserva realizada exitosamente!', 'success');
    this.closeModal();
  },
  
  addReminder(event) {
    const reminders = Storage.obtener('recordatorios') || [];
    
    if (reminders.some(r => r.eventoId === event.id)) {
      Toast.show('Ya tienes un recordatorio para este evento', 'info');
      return;
    }
    
    reminders.push({
      id: Date.now(),
      eventoId: event.id,
      titulo: event.titulo,
      fecha: event.fecha,
      hora: event.hora
    });
    
    Storage.guardar('recordatorios', reminders);
    Toast.show('🔔 Recordatorio añadido', 'success');
  },
  
  // ============================================
  // REMINDERS SUBSCRIPTION
  // ============================================
  setupReminders() {
    const btn = document.getElementById('subscribeReminders');
    if (!btn) return;
    
    btn.addEventListener('click', () => {
      // Simular activación de notificaciones
      if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            Toast.show('🔔 ¡Recordatorios activados!', 'success');
            btn.innerHTML = '<i class="fas fa-check"></i> Activados';
            btn.disabled = true;
          } else {
            Toast.show('Necesitas permitir las notificaciones', 'info');
          }
        });
      } else {
        Toast.show('Tu navegador no soporta notificaciones', 'error');
      }
    });
  }
};


window.CalendarioPage = CalendarioPage;
