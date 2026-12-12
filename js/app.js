// ==========================================================================
// 0. UTILIDAD DE NOTIFICACIONES VISUALES (Accesibilidad auditiva + lectores)
// ==========================================================================
const toastEl = document.getElementById('live-toast');
let toastTimer;

function showVisualNotice(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 4500);
}

// ==========================================================================
// 1. MODO OSCURO Y TAMAÑO DE TEXTO ACCESIBLE
// ==========================================================================
const themeToggle = document.getElementById('theme-toggle');
const iconMoon = document.getElementById('icon-moon');
const iconSun = document.getElementById('icon-sun');
const fontToggle = document.getElementById('font-toggle');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Activar modo oscuro');
  iconMoon.hidden = isDark;
  iconSun.hidden = !isDark;
}

const savedTheme = localStorage.getItem('tudev_theme') ||
  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  if (localStorage.getItem('tudev_cookies') === 'accepted') {
    localStorage.setItem('tudev_theme', nextTheme);
  }
  showVisualNotice(nextTheme === 'dark' ? 'Modo oscuro activado' : 'Modo claro activado');
});

fontToggle.addEventListener('click', () => {
  const isLarge = document.documentElement.classList.toggle('large-text');
  fontToggle.setAttribute('aria-pressed', String(isLarge));
  if (localStorage.getItem('tudev_cookies') === 'accepted') {
    localStorage.setItem('tudev_large_text', isLarge ? '1' : '0');
  }
  showVisualNotice(isLarge ? 'Tamaño de texto ampliado' : 'Tamaño de texto estándar');
});

if (localStorage.getItem('tudev_large_text') === '1') {
  document.documentElement.classList.add('large-text');
  fontToggle.setAttribute('aria-pressed', 'true');
}

// ==========================================================================
// 2. BANNER DE COOKIES SIN PATRONES OSCUROS (Rechazar = Aceptar)
// ==========================================================================
const cookieBanner = document.getElementById('cookie-banner');
const cookieChoice = localStorage.getItem('tudev_cookies');

if (!cookieChoice) {
  cookieBanner.hidden = false;
}

document.getElementById('cookie-accept').addEventListener('click', () => {
  localStorage.setItem('tudev_cookies', 'accepted');
  localStorage.setItem('tudev_theme', document.documentElement.getAttribute('data-theme'));
  cookieBanner.hidden = true;
  showVisualNotice('Preferencias de almacenamiento aceptadas.');
});

document.getElementById('cookie-reject').addEventListener('click', () => {
  localStorage.removeItem('tudev_theme');
  localStorage.removeItem('tudev_large_text');
  localStorage.setItem('tudev_cookies', 'rejected');
  cookieBanner.hidden = true;
  showVisualNotice('Cookies opcionales rechazadas. No se guardarán preferencias.');
});

document.getElementById('reopen-cookies').addEventListener('click', () => {
  cookieBanner.hidden = false;
});

// ==========================================================================
// 3. FILTROS DE PROYECTOS Y GALERÍA + NAVEGACIÓN TIPO APP
// ==========================================================================
document.querySelectorAll('[data-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    document.querySelectorAll('.project-card').forEach((card) => {
      const cats = card.dataset.category.split(' ');
      card.classList.toggle('hidden', selected !== 'all' && !cats.includes(selected));
    });
  });
});

const artCards = document.querySelectorAll('.art-card');
document.querySelectorAll('.gallery-filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    const selected = btn.dataset.gfilter;
    document.querySelectorAll('.gallery-filter').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    artCards.forEach((card) => {
      const cats = card.dataset.gcat.split(' ');
      card.classList.toggle('hidden', selected !== 'all' && !cats.includes(selected));
    });
  });
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-item, .app-tab');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 180;
  sections.forEach((sec) => {
    if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
      const id = sec.getAttribute('id');
      navLinks.forEach((link) => link.classList.toggle('active', link.dataset.section === id));
    }
  });
}, { passive: true });

// ==========================================================================
// 4. CASOS DE ESTUDIO CON TRANSCRIPCIÓN PARA ACCESIBILIDAD AUDITIVA
// ==========================================================================
const casesData = {
  kinetic: {
    title: 'KINETIC — Sistema de Reservas Fitness',
    role: 'UI/UX, Fullstack PHP/MySQL & Campaña Social',
    reto: 'Automatizar las reservas de clases mediante una web con control real de cupos en MySQL y lanzar la marca con piezas visuales coherentes.',
    visual: 'Identidad de alto contraste (#0D0D0F y #CCFF00), isotipo vectorial SVG, prototipo responsivo en Figma y plantillas de carrusel e historias.',
    tecnica: 'Frontend en HTML5, CSS3 y JS con filtrado instantáneo. API en PHP con transacciones SQL (FOR UPDATE) para evitar sobreventa.',
    transcripcion: 'Transcripción del Reel promocional (15s): [00:00] Texto en pantalla: "Entrena en 45 minutos, sin contratos". [00:05] Cortes rápidos de entrenamiento HIIT, Box y Fuerza. [00:10] Demostración de reserva móvil en 3 clics. [00:13] Cierre con logotipo KINETIC y llamado: "Primera clase gratis".'
  },
  pulso: {
    title: 'PULSO — Plataforma Fintech & Simulador',
    role: 'Design System en Figma, Frontend JS & Campaña Digital',
    reto: 'Permitir que cualquier usuario proyecte su ahorro con interés compuesto en segundos sin formularios extensos.',
    visual: 'Sistema de componentes en Figma con legibilidad numérica clara y barras de progreso proporcionales.',
    tecnica: 'Motor de cálculo financiero en JavaScript ES6 y tablero interactivo de metas con abonos rápidos.',
    transcripcion: 'Transcripción del video demostrativo (15s): [00:00] Texto: "Calcula tu meta en 10 segundos". [00:04] Deslizamiento de controles de depósito inicial ($500) y aporte mensual ($250). [00:11] Cifra proyectada actualizada a $7,142 con 8.5% E.A.'
  },
  sonora: {
    title: 'SONORA FEST — Micrositio & Campaña Visual',
    role: 'Dirección de Arte, Micrositio & Kit de Redes',
    reto: 'Crear un micrositio rápido para filtrar artistas por escenario y captar registros de preventa VIP.',
    visual: 'Cartel vectorial modulable adaptable a formatos verticales, cuadrados y horizontales.',
    tecnica: 'Filtro dinámico en JavaScript por día y escenario con registro de preventa.',
    transcripcion: 'Pieza visual estática y animada con subtítulos integrados en pantalla para horarios y escenarios.'
  }
};

const caseModal = document.getElementById('case-modal');
const modalBody = document.getElementById('modal-body');

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const data = casesData[btn.dataset.openModal];
    if (!data) return;
    modalBody.innerHTML = `
      <span class="eyebrow">${data.role}</span>
      <h3 id="modal-title" style="font-size: 1.5rem; margin-bottom: 0.4rem;">${data.title}</h3>
      <div class="case-section"><h4>1. El Reto</h4><p>${data.reto}</p></div>
      <div class="case-section"><h4>2. Solución Visual & UI</h4><p>${data.visual}</p></div>
      <div class="case-section"><h4>3. Arquitectura Técnica</h4><p>${data.tecnica}</p></div>
      <div class="case-section"><h4>4. Accesibilidad & Transcripción Audiovisual</h4><p>${data.transcripcion}</p></div>
    `;
    caseModal.hidden = false;
    document.body.style.overflow = 'hidden';
  });
});

// ==========================================================================
// 5. CENTRO LEGAL, LICENCIAS, AVISO DE IA Y ELIMINACIÓN DE DATOS
// ==========================================================================
const legalModal = document.getElementById('legal-modal');
const legalBody = document.getElementById('legal-body');

const legalContent = {
  privacidad: `
    <span class="eyebrow">TRANSPARENCIA & PROTECCIÓN DE DATOS</span>
    <h3 id="legal-title" style="font-size: 1.45rem; margin-bottom: 0.5rem;">Política de Privacidad</h3>
    <div class="case-section">
      <h4>1. Qué datos guardamos</h4>
      <ul>
        <li><strong>Formulario de contacto:</strong> Nombre, correo electrónico y mensaje enviados voluntariamente.</li>
        <li><strong>Almacenamiento local (opcional):</strong> Preferencia de tema (claro/oscuro) y tamaño de fuente únicamente si aceptas cookies.</li>
      </ul>
    </div>
    <div class="case-section">
      <h4>2. Para qué los usamos</h4>
      <p>Exclusivamente para responder tus solicitudes laborales o cotizaciones de proyecto. Nunca vendemos ni cedemos datos a terceros.</p>
    </div>
    <div class="case-section">
      <h4>3. Cómo pedir que los borremos o darte de baja</h4>
      <p>Puedes eliminar tus datos locales al instante desde la sección <strong>"Eliminar mi cuenta y mis datos"</strong> o haciendo clic en el enlace <strong>"Darse de baja"</strong> incluido al pie de cada correo electrónico.</p>
    </div>
  `,
  terminos: `
    <span class="eyebrow">CONDICIONES DE USO Y CONTRATACIÓN</span>
    <h3 id="legal-title" style="font-size: 1.45rem; margin-bottom: 0.5rem;">Términos, Condiciones y Precios</h3>
    <div class="case-section">
      <h4>1. Qué incluye el servicio</h4>
      <p>Diseño de interfaces UI/UX, desarrollo web frontend/backend y creación de piezas visuales digitales bajo alcance acordado por escrito.</p>
    </div>
    <div class="case-section">
      <h4>2. Precio total, pagos y cancelación (si aplica)</h4>
      <p>Este portafolio no realiza cobros automáticos en línea. Antes de iniciar cualquier proyecto o pago, se entrega una propuesta formal con el <strong>precio total final, impuestos aplicables incluidos</strong> y condiciones claras de cancelación o reembolso por hitos entregados.</p>
    </div>
    <div class="case-section">
      <h4>3. Lo que no se permite</h4>
      <p>No está permitido extraer código de forma automatizada (scraping), redistribuir las piezas gráficas como propias ni utilizar el formulario para envío de spam.</p>
    </div>
  `,
  licencias: `
    <span class="eyebrow">PROPIEDAD INTELECTUAL Y ATRIBUCIONES</span>
    <h3 id="legal-title" style="font-size: 1.45rem; margin-bottom: 0.5rem;">Inventario de Licencias de Fuentes e Imágenes</h3>
    <p style="font-size: 0.9rem; color: var(--text-secondary);">Todos los recursos tipográficos y gráficos utilizados cumplen licencias verificadas para exhibición comercial y web:</p>
    <table class="license-table">
      <thead>
        <tr>
          <th>Recurso</th>
          <th>Autor / Origen</th>
          <th>Licencia aplicable</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Fuente <strong>Open Sans</strong></td>
          <td>Steve Matteson / Google Fonts</td>
          <td>SIL Open Font License 1.1 (Libre comercial)</td>
        </tr>
        <tr>
          <td>Fuente <strong>Plus Jakarta Sans</strong></td>
          <td>Tokotype / Google Fonts</td>
          <td>SIL Open Font License 1.1 (Libre comercial)</td>
        </tr>
        <tr>
          <td>Mockups & Piezas <strong>KINETIC / PULSO / SONORA</strong></td>
          <td>Creación original del autor (Tudev02)</td>
          <td>Derechos reservados · Exhibición de portafolio</td>
        </tr>
        <tr>
          <td>Iconografía UI SVG</td>
          <td>Trazos vectoriales propios</td>
          <td>MIT / Uso libre en el proyecto</td>
        </tr>
      </tbody>
    </table>
  `,
  ia: `
    <span class="eyebrow">CUMPLIMIENTO REGLAMENTO DE IA (AGOSTO 2026)</span>
    <h3 id="legal-title" style="font-size: 1.45rem; margin-bottom: 0.5rem;">Asistente Informativo Automatizado</h3>
    <div class="case-section" style="background: var(--accent-soft); padding: 1rem; border-radius: 10px; border: 1px solid var(--border);">
      <p style="color: var(--text-primary); font-weight: 700;">Aviso obligatorio: Estás hablando con una IA.</p>
      <p style="margin-top: 0.35rem;">Las respuestas automáticas de esta consulta rápida son generadas por un sistema de inteligencia artificial para orientarte sobre disponibilidad y servicios.</p>
    </div>
    <div class="case-section">
      <h4>Consulta rápida</h4>
      <p><strong>Disponibilidad actual:</strong> Abierto a posiciones híbridas (UI/UX + Frontend) y proyectos web a medida. Para cotizaciones con precio total detallado, utiliza el formulario de contacto humano.</p>
    </div>
  `,
  eliminar: `
    <span class="eyebrow">DERECHO DE SUPRESIÓN Y BAJA</span>
    <h3 id="legal-title" style="font-size: 1.45rem; margin-bottom: 0.5rem;">Eliminar mi cuenta y mis datos</h3>
    <div class="case-section">
      <h4>1. Borrado inmediato en este navegador</h4>
      <p>Elimina al instante todas las cookies, preferencias de tema y registros almacenados localmente en tu dispositivo:</p>
      <button type="button" id="btn-wipe-local" class="btn btn-danger" style="margin-top: 0.85rem;">Eliminar mis datos locales ahora</button>
    </div>
    <div class="case-section">
      <h4>2. Solicitud de eliminación definitiva y baja de correos</h4>
      <p>Si enviaste un formulario o deseas darte de baja de comunicaciones, ingresa tu correo para procesar la supresión:</p>
      <form id="delete-request-form" style="margin-top: 0.85rem; display: flex; flex-direction: column; gap: 0.75rem;">
      <input type="email" id="delete-email" maxlength="120" required placeholder="tu-correo@ejemplo.com" style="padding: 0.7rem; border-radius: 8px; border: 1px solid var(--border-strong); background: var(--bg-page); color: var(--text-primary);" />        
      <button type="submit" class="btn btn-outline">Confirmar eliminación de datos y darme de baja</button>
      </form>
    </div>
  `
};

function openLegalSection(key) {
  if (!legalContent[key]) return;
  legalBody.innerHTML = legalContent[key];
  legalModal.hidden = false;
  document.body.style.overflow = 'hidden';

  // 1. Borrado inmediato en almacenamiento local
  const wipeBtn = document.getElementById('btn-wipe-local');
  if (wipeBtn) {
    wipeBtn.addEventListener('click', () => {
      localStorage.clear();
      sessionStorage.clear();
      applyTheme('light');
      document.documentElement.classList.remove('large-text');
      cookieBanner.hidden = false;
      closeAllModals();
      showVisualNotice('Todos tus datos locales y cookies han sido eliminados.');
    });
  }

  // 2. Envío de solicitud de baja y borrado a kevinarias.daviss@gmail.com
  const delForm = document.getElementById('delete-request-form');
  if (delForm) {
    delForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const mail = document.getElementById('delete-email').value.trim();
      const submitBtn = delForm.querySelector('button[type="submit"]');
      if (!mail) return;

      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando solicitud...';

      try {
        const response = await fetch('https://formsubmit.co/ajax/kevinarias.daviss@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            Solicitud: 'Eliminación de datos y baja de comunicaciones',
            Correo_del_solicitante: mail,
            Fecha: new Date().toLocaleString('es-CO'),
            _subject: `Solicitud de Baja / Borrado de Datos — ${mail}`,
            _replyto: mail,
            _template: 'table'
          })
        });

        if (!response.ok) throw new Error('Error al procesar la solicitud');

        closeAllModals();
        showVisualNotice(`Solicitud de baja y borrado enviada para ${mail}.`);
      } catch (error) {
        showVisualNotice('No se pudo conectar. Escribe directo a kevinarias.daviss@gmail.com para procesar tu baja.');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Confirmar eliminación de datos y darme de baja';
      }
    });
  }
}

document.querySelectorAll('[data-legal]').forEach((trigger) => {
  trigger.addEventListener('click', () => openLegalSection(trigger.dataset.legal));
});

// ==========================================================================
// 6. LIGHTBOX Y CIERRE DE MODALES
// ==========================================================================
const lightboxModal = document.getElementById('lightbox-modal');
const lbImage = document.getElementById('lb-image');
const lbTitle = document.getElementById('lb-title');
const lbDesc = document.getElementById('lb-desc');

artCards.forEach((card) => {
  const open = () => {
    lbImage.src = card.dataset.img;
    lbImage.alt = card.dataset.title;
    lbTitle.textContent = card.dataset.title;
    lbDesc.textContent = card.dataset.desc;
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };
  card.addEventListener('click', open);
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
  });
});

function closeAllModals() {
  caseModal.hidden = true;
  lightboxModal.hidden = true;
  legalModal.hidden = true;
  document.body.style.overflow = '';
}

document.getElementById('close-modal').addEventListener('click', closeAllModals);
document.getElementById('close-lightbox').addEventListener('click', closeAllModals);
document.getElementById('close-legal').addEventListener('click', closeAllModals);

[caseModal, lightboxModal, legalModal].forEach((overlay) => {
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeAllModals(); });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllModals();
});

// ==========================================================================
// 7. FORMULARIO DE CONTACTO REAL (Envío directo a kevinarias.daviss@gmail.com)
// ==========================================================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const consentBox = document.getElementById('consent-privacy');
  const submitBtn = contactForm.querySelector('button[type="submit"]');

  if (!contactForm.checkValidity() || !consentBox.checked) {
    formStatus.style.color = 'var(--danger)';
    formStatus.textContent = 'Completa los campos obligatorios y marca la casilla de Política de Privacidad.';
    showVisualNotice('Falta aceptar la Política de Privacidad o completar un campo.');
    return;
  }

  const nombre = document.getElementById('nombre').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensaje = document.getElementById('mensaje').value.trim();
  const aceptaNovedades = document.getElementById('consent-updates').checked ? 'Sí (incluir enlace Darse de baja)' : 'No';

  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando...';
  formStatus.style.color = 'var(--accent)';
  formStatus.textContent = 'Enviando tu mensaje...';

  try {
    const response = await fetch('https://formsubmit.co/ajax/kevinarias.daviss@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        Nombre: nombre,
        Correo: email,
        Mensaje: mensaje,
        'Acepta Política de Privacidad': 'Sí (consentimiento explícito)',
        'Acepta novedades por correo': aceptaNovedades,
        _subject: `Nuevo contacto desde tu Portafolio — ${nombre}`,
        _replyto: email,
        _template: 'table'
      })
    });

    if (!response.ok) throw new Error('Error en el envío');

    formStatus.style.color = 'var(--success)';
    formStatus.textContent = '¡Mensaje enviado a kevinarias.daviss@gmail.com! Te responderé pronto.';
    showVisualNotice('Mensaje enviado correctamente.');
    contactForm.reset();
  } catch (error) {
    formStatus.style.color = 'var(--danger)';
    formStatus.textContent = 'No se pudo enviar en este momento. Escríbeme directo a kevinarias.daviss@gmail.com o por WhatsApp.';
    showVisualNotice('Error de conexión al enviar el formulario.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar mensaje';
  }
});

// ==========================================================================
// 8. AGENTE DE IA CON BASE DE CONOCIMIENTO Y CONEXIÓN API OPCIONAL
// ==========================================================================
const chatToggle = document.getElementById('ai-chat-toggle');
const chatWindow = document.getElementById('ai-chat-window');
const chatClose = document.getElementById('ai-chat-close');
const chatForm = document.getElementById('ai-chat-form');
const chatInput = document.getElementById('ai-user-input');
const chatMessages = document.getElementById('ai-chat-messages');

function toggleAIChat(forceOpen) {
  const willOpen = typeof forceOpen === 'boolean' ? forceOpen : chatWindow.hidden;
  chatWindow.hidden = !willOpen;
  chatToggle.setAttribute('aria-expanded', String(willOpen));
  if (willOpen) {
    chatInput.focus();
  }
}

chatToggle.addEventListener('click', () => toggleAIChat());
chatClose.addEventListener('click', () => toggleAIChat(false));

// Conecta también el botón "Probar asistente IA" del pie de página legal
document.querySelectorAll('[data-legal="ia"]').forEach((btn) => {
  btn.addEventListener('click', () => {
    closeAllModals();
    toggleAIChat(true);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !chatWindow.hidden) {
    toggleAIChat(false);
    chatToggle.focus();
  }
});

// Motor de respuestas sobre tu portafolio (100% funcional en GitHub Pages)
function obtenerRespuestaIA(pregunta) {
  const q = pregunta.toLowerCase();

  if (q.includes('stack') || q.includes('tecnolog') || q.includes('herramienta') || q.includes('sabes')) {
    return 'Manejo desarrollo web con HTML5, CSS3, JavaScript (ES6+), PHP 8, Node.js y MySQL; y diseño digital con Figma, Adobe Illustrator, Canva y CapCut.';
  }
  if (q.includes('proyecto') || q.includes('kinetic') || q.includes('pulso') || q.includes('sonora')) {
    return 'Tengo 3 casos principales: KINETIC (sistema de reservas con PHP/MySQL), PULSO (landing y simulador financiero en JS) y SONORA FEST (micrositio y cartel vectorial). Puedes ver sus demos en la sección Proyectos Web.';
  }
  if (q.includes('precio') || q.includes('cotiz') || q.includes('costo') || q.includes('disponib') || q.includes('trabaj')) {
    return 'Estoy disponible para roles híbridos en agencias/startups y proyectos freelance. Antes de iniciar cualquier servicio entrego una cotización formal con el precio total e impuestos incluidos. Puedes escribirme directo por el botón verde de WhatsApp.';
  }
  if (q.includes('cv') || q.includes('hoja de vida') || q.includes('contacto') || q.includes('whatsapp')) {
    return 'Puedes descargar mi CV en PDF desde la sección Contacto o iniciar conversación directa en el botón flotante de WhatsApp.';
  }
  return 'Puedo contarte sobre mi stack (HTML/CSS/JS, PHP, MySQL, Figma, Illustrator), mis proyectos (KINETIC, PULSO, SONORA FEST) o mi disponibilidad laboral. Si prefieres hablar directamente conmigo, usa el botón de WhatsApp.';
}

function appendChatMessage(text, sender) {
  const bubble = document.createElement('div');
  bubble.className = `chat-msg ${sender}`;
  bubble.textContent = text;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

async function handleUserQuestion(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  appendChatMessage(cleanText, 'user');
  chatInput.value = '';

  // Simula breve tiempo de procesamiento y responde
  setTimeout(() => {
    const reply = obtenerRespuestaIA(cleanText);
    appendChatMessage(reply, 'bot');
  }, 350);
}

chatForm.addEventListener('submit', (e) => {
  e.preventDefault();
  handleUserQuestion(chatInput.value);
});

document.querySelectorAll('.quick-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    handleUserQuestion(chip.dataset.question);
  });
});