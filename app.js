'use strict';

const screenshots = {
  catalogo: { file: 'urbaniq-catalogo.jpg', label: 'Cat\u00e1logo de productos', alt: 'Cat\u00e1logo de Urbaniq con productos de tecnolog\u00eda y acceso al carrito' },
  producto: { file: 'urbaniq-producto.jpg', label: 'Detalle de producto', alt: 'Detalle de producto de Urbaniq con informaci\u00f3n de compra' },
  carrito: { file: 'urbaniq-carrito.jpg', label: 'Carrito de compras', alt: 'Carrito de compras de Urbaniq con el resumen del pedido' },
  admin: { file: 'urbaniq-panel-admin.jpg', label: 'Panel de administraci\u00f3n', alt: 'Panel de administraci\u00f3n de Urbaniq con indicadores de pedidos e inventario' }
};

const projects = {
  urbaniq: {
    name: 'Urbaniq', context: 'Comercio electr\u00f3nico \u00b7 Proyecto de portafolio',
    summary: 'Una tienda de tecnolog\u00eda que conecta cat\u00e1logo, carrito, pedidos y administraci\u00f3n.',
    repository: 'https://github.com/Sprite135/Urbaniq',
    blocks: [
      { title: 'Qu\u00e9 resuelve', text: 'Centraliza la compra de componentes y la operaci\u00f3n de una tienda: productos con variantes, disponibilidad, carrito y seguimiento del pedido.' },
      { title: 'Decisiones t\u00e9cnicas', items: ['La API valida precio y stock en el servidor; no conf\u00eda en los valores enviados por el navegador.', 'Orders y OrderItems conservan el pedido y el precio unitario registrado al comprar.', 'Una transacci\u00f3n en SQL Server agrupa la creaci\u00f3n del pedido, sus l\u00edneas y el ajuste del inventario.', 'La soluci\u00f3n separa API, aplicaci\u00f3n, dominio e infraestructura. Entity Framework Core se ocupa de la persistencia y las migraciones.'] },
      { title: 'C\u00f3mo se conecta', architecture: [['Interfaz', 'React y TypeScript'], ['API', 'ASP.NET Core Web API (.NET 8)'], ['Aplicaci\u00f3n y dominio', 'Servicios, casos de uso y entidades'], ['Persistencia', 'Entity Framework Core y SQL Server']] },
      { title: 'Qu\u00e9 revisar en el repositorio', text: 'El README incluye el alcance, la estructura de la soluci\u00f3n y las instrucciones para ejecutar el proyecto. Las capturas de este portafolio proceden de docs/screenshots.' }
    ],
    note: 'Proyecto de portafolio, no una tienda de producci\u00f3n. Los pagos y comprobantes son de demostraci\u00f3n. El repositorio es la referencia para revisar el estado actual del c\u00f3digo.'
  },
  licitia: {
    name: 'LicitIA', context: 'Proyecto acad\u00e9mico \u00b7 Capstone',
    summary: 'Un prototipo de gesti\u00f3n y an\u00e1lisis de oportunidades de licitaci\u00f3n.',
    repository: 'https://github.com/Sprite135/Capsone-Proyect',
    blocks: [
      { title: 'Qu\u00e9 aborda', text: 'La b\u00fasqueda de oportunidades de contrataci\u00f3n p\u00fablica y la organizaci\u00f3n de su seguimiento, con informaci\u00f3n de oportunidades de SEACE.' },
      { title: 'Funciones documentadas', items: ['Filtros para explorar oportunidades y un panel de seguimiento.', 'Asignaci\u00f3n de responsables para organizar el trabajo.', 'Inicio de sesi\u00f3n, autenticaci\u00f3n con Google y recuperaci\u00f3n de acceso.'] },
      { title: 'Tecnolog\u00edas', architecture: [['Backend', 'C# y ASP.NET Core (.NET 8)'], ['Datos', 'SQL Server y SqlClient'], ['Frontend', 'HTML, CSS y JavaScript'], ['API y acceso', 'JWT y documentaci\u00f3n con Swagger']] },
      { title: 'Contexto del trabajo', text: 'Se presenta como proyecto acad\u00e9mico de Capstone, no como experiencia laboral ni como un servicio comercial en producci\u00f3n. El frontend de este proyecto es JavaScript, no React.' }
    ],
    note: 'El repositorio declara la propiedad del proyecto a Emdersoft S.A.C. Consulta su README y licencia para conocer el alcance y las condiciones de uso. No se atribuye aqu\u00ed autor\u00eda exclusiva ni una relaci\u00f3n laboral.'
  },
  scrum: {
    name: 'Scrum System', context: 'Proyecto acad\u00e9mico \u00b7 Tesis',
    summary: 'Gesti\u00f3n del trabajo de un equipo con proyectos, historias de usuario y sprints.',
    repository: 'https://github.com/Sprite135/ScumSystem',
    blocks: [
      { title: 'Qu\u00e9 aborda', text: 'Re\u00fane la planificaci\u00f3n y el seguimiento de un proyecto \u00e1gil: backlog, historias de usuario, sprints, tablero Kanban y reuniones diarias.' },
      { title: 'Decisiones y funciones', items: ['Los permisos se organizan por proyecto y por rol: Product Owner, Scrum Master y Developer.', 'El repositorio documenta sesiones mediante cookies HttpOnly y verificaci\u00f3n de acceso a los datos.', 'Las contrase\u00f1as se almacenan como hashes con BCrypt.', 'El frontend consume la API de la misma aplicaci\u00f3n.'] },
      { title: 'Tecnolog\u00edas', architecture: [['Backend', 'C# y ASP.NET Core (.NET 8)'], ['Datos', 'SQL Server y Microsoft.Data.SqlClient'], ['Frontend', 'HTML, CSS y JavaScript'], ['Dominio', 'Proyectos, roles, backlog y sprints']] },
      { title: 'Qu\u00e9 revisar en el repositorio', text: 'El README describe el alcance, los flujos y las comprobaciones del proyecto. El enlace de c\u00f3digo apunta a ScumSystem, que es el nombre real del repositorio.' }
    ],
    note: 'Proyecto acad\u00e9mico de tesis. No se presenta como una implantaci\u00f3n empresarial ni se publican credenciales de demostraci\u00f3n en este portafolio.'
  }
};

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir men\u00fa');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  navigation.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar men\u00fa' : 'Abrir men\u00fa');
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 641px)').addEventListener('change', closeMenu);

const tabs = [...document.querySelectorAll('[data-view]')];
const selectedImage = document.querySelector('#selected-screenshot');
const openScreenshot = document.querySelector('#open-screenshot');
let currentView = 'catalogo';

function selectView(view) {
  const capture = screenshots[view];
  if (!capture) return;
  currentView = view;
  selectedImage.src = `assets/${capture.file}`;
  selectedImage.alt = capture.alt;
  document.querySelector('#screenshot-caption').textContent = capture.label;
  openScreenshot.setAttribute('aria-label', `Ampliar captura: ${capture.label} de Urbaniq`);
  tabs.forEach(tab => {
    const active = tab.dataset.view === view;
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  const panel = document.querySelector('#gallery-panel');
  panel.setAttribute('aria-labelledby', `view-${view}`);
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectView(tab.dataset.view));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next !== undefined) {
      event.preventDefault();
      tabs[next].focus();
      selectView(tabs[next].dataset.view);
    }
  });
});

function showDialog(dialog) {
  dialog.showModal();
  document.body.classList.add('modal-open');
}

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
});
document.querySelectorAll('[data-close]').forEach(button => button.addEventListener('click', () => document.getElementById(button.dataset.close).close()));

function paragraph(text) {
  const element = document.createElement('p');
  element.textContent = text;
  return element;
}

document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project];
  document.querySelector('#dialog-title').textContent = project.name;
  document.querySelector('#dialog-context').textContent = project.context;
  document.querySelector('#dialog-summary').textContent = project.summary;
  document.querySelector('#dialog-source').href = project.repository;
  const content = document.querySelector('#dialog-content');
  content.replaceChildren();
  project.blocks.forEach(block => {
    const section = document.createElement('section');
    section.className = 'detail-block';
    const title = document.createElement('h3');
    title.textContent = block.title;
    section.append(title);
    if (block.text) section.append(paragraph(block.text));
    if (block.items) {
      const list = document.createElement('ul');
      block.items.forEach(text => {
        const item = document.createElement('li');
        item.textContent = text;
        list.append(item);
      });
      section.append(list);
    }
    if (block.architecture) {
      const list = document.createElement('dl');
      list.className = 'architecture';
      block.architecture.forEach(([label, text]) => {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const definition = document.createElement('dd');
        term.textContent = label;
        definition.textContent = text;
        row.append(term, definition);
        list.append(row);
      });
      section.append(list);
    }
    content.append(section);
  });
  const note = paragraph(project.note);
  note.className = 'detail-note';
  content.append(note);
  const dialog = document.querySelector('#project-dialog');
  dialog.querySelector('.dialog-scroll').scrollTop = 0;
  showDialog(dialog);
}));

openScreenshot.addEventListener('click', () => {
  const capture = screenshots[currentView];
  const image = document.querySelector('#full-screenshot');
  image.src = `assets/${capture.file}`;
  image.alt = capture.alt;
  document.querySelector('#image-dialog-caption').textContent = `${capture.label} \u00b7 Urbaniq`;
  showDialog(document.querySelector('#image-dialog'));
});

document.querySelector('#copy-linkedin').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
    await navigator.clipboard.writeText('https://www.linkedin.com/in/spritesebastian');
    status.textContent = 'Enlace de LinkedIn copiado.';
  } catch {
    status.textContent = 'No se pudo copiar. Puedes abrir el perfil con el enlace de LinkedIn.';
  }
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach(link => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main>section[id]').forEach(section => observer.observe(section));
}

window.lucide?.createIcons();
