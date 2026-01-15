/* ============================================
   ECOTURISMO EL ORO - SOSTENIBILIDAD JAVASCRIPT
   Funcionalidades para la página de sostenibilidad
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  SostenibilidadPage.init();
});


const SostenibilidadPage = {
  
  init() {
    this.loadPrograms();
    this.animateImpactNumbers();
    
    console.log('🌱 Sostenibilidad page initialized');
  },
  
  loadPrograms() {
    const container = document.getElementById('programsGrid');
    if (!container) return;
    
    const programs = [
      {
        id: 1,
        titulo: "Reforestación Bosque Nublado",
        categoria: "Conservación",
        descripcion: "Programa de restauración de zonas degradadas en las laderas del bosque nublado con especies nativas.",
        imagenUrl: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800",
        estado: "active",
        participantes: 156,
        link: "#"
      },
      {
        id: 2,
        titulo: "Guardianes del Manglar",
        categoria: "Educación Ambiental",
        descripcion: "Capacitación a comunidades costeras sobre la importancia del ecosistema de manglar y técnicas de conservación.",
        imagenUrl: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=800",
        estado: "recruiting",
        participantes: 89,
        link: "#"
      },
      {
        id: 3,
        titulo: "Monitoreo de Aves",
        categoria: "Ciencia Ciudadana",
        descripcion: "Voluntarios capacitados realizan censos de aves en puntos estratégicos para evaluar la salud del ecosistema.",
        imagenUrl: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?w=800",
        estado: "active",
        participantes: 234,
        link: "#"
      },
      {
        id: 4,
        titulo: "Mujeres Emprendedoras",
        categoria: "Desarrollo Comunitario",
        descripcion: "Apoyo a emprendimientos de mujeres locales en turismo sostenible, artesanías y gastronomía tradicional.",
        imagenUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800",
        estado: "active",
        participantes: 45,
        link: "#"
      },
      {
        id: 5,
        titulo: "Huertos Orgánicos Escolares",
        categoria: "Educación Ambiental",
        descripcion: "Instalación de huertos en escuelas rurales para enseñar agricultura sostenible y nutrición.",
        imagenUrl: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800",
        estado: "recruiting",
        participantes: 12,
        link: "#"
      },
      {
        id: 6,
        titulo: "Protección de Tortugas",
        categoria: "Conservación",
        descripcion: "Patrullaje nocturno en playas de anidación para proteger nidos de tortugas marinas.",
        imagenUrl: "https://images.unsplash.com/photo-1559841644-08984562005a?w=800",
        estado: "active",
        participantes: 78,
        link: "#"
      }
    ];
    
    container.innerHTML = programs.map(program => `
      <article class="program-card">
        <div class="program-card__image">
          <img src="${program.imagenUrl}" alt="${program.titulo}" loading="lazy">
          <span class="program-card__status program-card__status--${program.estado}">
            ${program.estado === 'active' ? 'Activo' : 'Reclutando'}
          </span>
        </div>
        <div class="program-card__content">
          <span class="program-card__category">${program.categoria}</span>
          <h3 class="program-card__title">${program.titulo}</h3>
          <p class="program-card__description">${program.descripcion}</p>
        </div>
        <footer class="program-card__footer">
          <span class="program-card__participants">
            <i class="fas fa-users"></i> ${program.participantes} participantes
          </span>
          <a href="contacto.html?programa=${program.id}" class="program-card__link">
            Participar <i class="fas fa-arrow-right"></i>
          </a>
        </footer>
      </article>
    `).join('');
  },
  
  animateImpactNumbers() {
    const numbers = document.querySelectorAll('.impact-card__number');
    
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
    
    numbers.forEach(num => observer.observe(num));
  },
  
  animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();
    
    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out cubic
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


window.SostenibilidadPage = SostenibilidadPage;
