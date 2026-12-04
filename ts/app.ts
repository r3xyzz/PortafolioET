// app.ts

// Definición de interfaces TypeScript
interface Skill {
    id: number;
    name: string;
    icon: string;
    level: number;
}

interface Project {
    id: number;
    title: string;
    description: string;
    category: string;
    tags: string[];
    demoUrl?: string;
    codeUrl?: string;
    images?: string[];
}

// Datos de ejemplo para habilidades
const skillsData: Skill[] = [
    { id: 1, name: "TypeScript", icon: "fas fa-code", level: 85 },
    { id: 2, name: "HTML5", icon: "fab fa-html5", level: 95 },
    { id: 3, name: "CSS3", icon: "fab fa-css3-alt", level: 90 },
    { id: 4, name: "React", icon: "fab fa-react", level: 80 },
    { id: 5, name: "Node.js", icon: "fab fa-node-js", level: 70 },
    { id: 6, name: "Git", icon: "fab fa-git-alt", level: 85 },
    { id: 7, name: "Diseño UI/UX", icon: "fas fa-palette", level: 75 },
    { id: 8, name: "Bases de Datos", icon: "fas fa-database", level: 65 }
];

// Proyectos reales
const projectsData: Project[] = [
    { 
        id: 1, 
        title: "Mascota Feliz · Vista Trabajador", 
        description: "Aplicación móvil para veterinarios: gestión de citas, atención y seguimiento de mascotas.", 
        category: "app",
        tags: ["Mobile", "UI/UX", "Veterinaria"],
        codeUrl: "https://github.com/r3xyzz/VISTA-TRABAJADOR-Prototipo-Mascota-Feliz",
        images: [
            "demo/mascota.png",
            "demo/mascota_2.png",
            "demo/mascota_3.png",
            "demo/mascota_4.png",
            "demo/mascota_5.png",
            "demo/mascota_6.png",
            "demo/mascota_7.png"
        ]
    },
    { 
        id: 2, 
        title: "Mascota Feliz · Vista Cliente", 
        description: "Prototipo web para clientes: reservas y seguimiento de mascotas.", 
        category: "web",
        tags: ["Front-end", "UX", "Veterinaria"],
        codeUrl: "https://github.com/r3xyzz/-VISTA-CLIENTE-Prototipo-Mascota-Feliz",
        images: [
            "demo/mascota_cli.png",
            "demo/mascota_cli_2.png",
            "demo/mascota_cli_3.png",
            "demo/mascota_cli_4.png",
            "demo/mascota_cli_5.png",
            "demo/mascota_cli_6.png"
        ]
    },
    { 
        id: 3, 
        title: "Habitly · Gestión de Hábitos", 
        description: "Aplicación móvil para creación y seguimiento de hábitos diarios.", 
        category: "app",
        tags: ["Mobile", "Hábitos", "UI"],
        codeUrl: "https://github.com/r3xyzz/Proyecto-app-movil-Et-Ara"
    },
    { 
        id: 4, 
        title: "Módulo de Contabilidad Digital", 
        description: "Módulo integrable para contabilidad y gestión financiera empresarial, conectado a bases de datos locales de clientes.", 
        category: "web",
        tags: ["Contabilidad", "Integración", "DB local"],
        codeUrl: "https://github.com/r3xyzz/modulo-8-contabilidad"
    },
    { 
        id: 5, 
        title: "Arma tu Tarrito · Cotizador 3D", 
        description: "Cotización y modelado 3D para personalizar tarros y empaques.", 
        category: "web",
        tags: ["3D", "Cotizador", "UI"],
        codeUrl: "https://github.com/r3xyzz/arma-tu-tarrito",
        images: [
            "demo/tarrito.png",
            "demo/tarrito_2.png"
        ]
    },
    { 
        id: 6, 
        title: "Transformación Digital", 
        description: "Portal de transformación digital para gestión de iniciativas, con conexión a bases de datos locales corporativas.", 
        category: "web",
        tags: ["Transformación", "Gestión", "DB local"],
        codeUrl: "https://github.com/r3xyzz/PROYECTO-TRANSFORMACION-DIGITAL-COMISION/tree/DEVfelipe"
    },
    { 
        id: 7, 
        title: "Portal de Reciclaje", 
        description: "Sitio informativo de reciclaje de plásticos y sostenibilidad.", 
        category: "web",
        tags: ["Reciclaje", "Sostenibilidad", "Web"],
        codeUrl: "https://github.com/r3xyzz/Pedro-Carrasco-COMISION"
    },
    {
        id: 8,
        title: "Sistema-de-Gestion-ET",
        description: "Proyecto en PHP puro (vanilla) + MySQL (XAMPP) + CMD para gestionar el inventario de materiales de una empresa constructora.",
        category: "web",
        tags: ["PHP", "MySQL", "Inventario"],
        codeUrl: "https://github.com/r3xyzz/Prototipo-Sistema-de-Gestion-ET.git",
        images: [
            "demo/vistaConstructora 1.png",
            "demo/vistaConstructora 2.png",
            "demo/vistaConstructora 3.png",
            "demo/vistaConstructora 4.png",
            "demo/vistaConstructora 5.png",
            "demo/vistaConstructora 6.png",
            "demo/vistaConstructora 7.png"
        ]
    }
];


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const CONTACT_EMAIL = 'ethansilvestrebadia69@gmail.com';

// Clase principal de la aplicación
class PortfolioApp {
    private skillsContainer = document.getElementById('skillsContainer');
    private projectsContainer = document.getElementById('projectsContainer');
    private filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-btn');
    private menuToggle = document.getElementById('menuToggle');
    private navLinks = document.getElementById('navLinks');
    private contactForm = document.getElementById('contactForm') as HTMLFormElement | null;
    private formMessage = document.getElementById('formMessage');
    private currentFilter = 'all';

    constructor() {
        this.setCurrentYear();
        this.renderSkills();
        this.renderProjects();
        this.setupStats();
        this.setupTypingEffect();
        this.setupProjectFilters();
        this.setupMobileMenu();
        this.setupNavbar();
        this.setupContactForm();
    }

    private setCurrentYear(): void {
        const yearElement = document.getElementById('currentYear');
        if (yearElement) yearElement.textContent = new Date().getFullYear().toString();
    }

    // Ejecuta callback una sola vez cuando el elemento entra en pantalla
    private onVisible(element: Element | null, callback: () => void): void {
        if (!element) return;
        if (!('IntersectionObserver' in window)) { callback(); return; }
        const observer = new IntersectionObserver(entries => {
            if (entries.some(e => e.isIntersecting)) {
                observer.disconnect();
                callback();
            }
        }, { threshold: 0.3 });
        observer.observe(element);
    }

    // Estadísticas calculadas desde los datos reales del portafolio
    private setupStats(): void {
        const stats: [string, number][] = [
            ['projectsCount', projectsData.length],
            ['demosCount', projectsData.filter(p => p.images && p.images.length > 0).length],
            ['skillsCount', skillsData.length]
        ];
        this.onVisible(document.querySelector('.about-stats'), () => {
            stats.forEach(([id, value]) => this.animateCounter(document.getElementById(id), value, 1200));
        });
    }

    private animateCounter(element: HTMLElement | null, end: number, duration: number): void {
        if (!element) return;
        if (prefersReducedMotion) { element.textContent = end.toString(); return; }

        let startTimestamp: number | null = null;
        const step = (timestamp: number) => {
            if (startTimestamp === null) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            element.textContent = Math.round(eased * end).toString();
            if (progress < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    private setupTypingEffect(): void {
        const typedTextElement = document.getElementById('typed-text');
        if (!typedTextElement || prefersReducedMotion) return;

        const texts = ['aplicaciones web', 'apps móviles', 'sistemas con PHP y MySQL', 'interfaces claras'];
        let textIndex = 0;
        let charIndex = texts[0].length;
        let isDeleting = true;

        const type = () => {
            const currentText = texts[textIndex];
            charIndex += isDeleting ? -1 : 1;
            typedTextElement.textContent = currentText.substring(0, charIndex);

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(type, 1800);
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                setTimeout(type, 400);
            } else {
                setTimeout(type, isDeleting ? 40 : 85);
            }
        };

        setTimeout(type, 2200);
    }

    private renderSkills(): void {
        const container = this.skillsContainer;
        if (!container) return;

        container.innerHTML = skillsData.map(skill => `
            <li class="skill-card">
                <span class="skill-icon"><i class="${skill.icon}" aria-hidden="true"></i></span>
                <h3 class="skill-name">${skill.name}</h3>
                <div class="skill-level" role="meter" aria-label="Nivel en ${skill.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${skill.level}">
                    <div class="skill-progress" data-level="${skill.level}"></div>
                </div>
            </li>
        `).join('');

        this.onVisible(container, () => {
            container.querySelectorAll<HTMLElement>('.skill-progress').forEach(bar => {
                bar.style.width = `${bar.dataset.level}%`;
            });
        });
    }

    private renderProjects(): void {
        const container = this.projectsContainer;
        if (!container) return;

        const filteredProjects = this.currentFilter === 'all'
            ? projectsData
            : projectsData.filter(project => project.category === this.currentFilter);

        container.innerHTML = filteredProjects.map(project => {
            const images = project.images ?? [];
            const hasImages = images.length > 0;
            const categoryIcon = project.category === 'app' ? 'fas fa-mobile-screen' : 'fas fa-globe';

            const imageSection = hasImages
                ? `<button class="project-image" data-project="${project.id}" aria-label="Ver capturas de ${project.title}">
                        <img src="${encodeURI(images[0])}" alt="" loading="lazy" decoding="async">
                        <span class="shots-count"><i class="fas fa-images" aria-hidden="true"></i> ${images.length}</span>
                   </button>`
                : `<div class="project-image" aria-hidden="true"><i class="${categoryIcon}"></i></div>`;

            return `
                <article class="project-card">
                    ${imageSection}
                    <div class="project-info">
                        <h3 class="project-title">${project.title}</h3>
                        <p class="project-description">${project.description}</p>
                        <ul class="project-tags">
                            ${project.tags.map(tag => `<li class="tag">${tag}</li>`).join('')}
                        </ul>
                        <div class="project-links">
                            ${hasImages ? `<button class="project-link" data-project="${project.id}"><i class="fas fa-images" aria-hidden="true"></i> Ver capturas</button>` : ''}
                            ${project.codeUrl ? `<a href="${project.codeUrl}" class="project-link" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> Código</a>` : ''}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        container.querySelectorAll<HTMLElement>('[data-project]').forEach(button => {
            button.addEventListener('click', () => {
                const project = projectsData.find(p => p.id === Number(button.dataset.project));
                if (project?.images?.length) this.openDemoModal(project, button);
            });
        });
    }

    // Modal accesible con carrusel de capturas
    private openDemoModal(project: Project, opener: HTMLElement): void {
        const images = project.images ?? [];
        const modal = document.createElement('div');
        modal.className = 'demo-modal';
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-modal', 'true');
        modal.setAttribute('aria-labelledby', 'modal-title');
        modal.innerHTML = `
            <div class="demo-modal-content">
                <div class="modal-header">
                    <h3 class="modal-title" id="modal-title">${project.title}</h3>
                    <span class="modal-counter" aria-live="polite"></span>
                    <button class="modal-close" aria-label="Cerrar"><i class="fas fa-xmark" aria-hidden="true"></i></button>
                </div>
                <div class="carousel-container">
                    ${images.map((img, idx) => `
                        <div class="carousel-slide${idx === 0 ? ' active' : ''}">
                            <img src="${encodeURI(img)}" alt="${project.title}, captura ${idx + 1} de ${images.length}" ${idx > 0 ? 'loading="lazy"' : ''}>
                        </div>
                    `).join('')}
                    ${images.length > 1 ? `
                        <button class="carousel-nav prev" aria-label="Captura anterior"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
                        <button class="carousel-nav next" aria-label="Captura siguiente"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>
                    ` : ''}
                </div>
                ${images.length > 1 ? `
                <div class="carousel-controls">
                    ${images.map((_, idx) => `<button class="carousel-dot${idx === 0 ? ' active' : ''}" aria-label="Ir a captura ${idx + 1}"></button>`).join('')}
                </div>` : ''}
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        const slides = modal.querySelectorAll('.carousel-slide');
        const dots = modal.querySelectorAll('.carousel-dot');
        const counter = modal.querySelector('.modal-counter') as HTMLElement;
        const closeBtn = modal.querySelector('.modal-close') as HTMLButtonElement;
        let currentSlide = 0;

        const goToSlide = (index: number) => {
            currentSlide = (index + slides.length) % slides.length;
            slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
            dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
            counter.textContent = `${currentSlide + 1} / ${slides.length}`;
        };
        goToSlide(0);

        dots.forEach((dot, idx) => dot.addEventListener('click', () => goToSlide(idx)));
        modal.querySelector('.carousel-nav.prev')?.addEventListener('click', () => goToSlide(currentSlide - 1));
        modal.querySelector('.carousel-nav.next')?.addEventListener('click', () => goToSlide(currentSlide + 1));

        const close = () => {
            document.removeEventListener('keydown', keyHandler);
            document.body.style.overflow = '';
            modal.remove();
            opener.focus();
        };

        const keyHandler = (e: KeyboardEvent) => {
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowRight') goToSlide(currentSlide + 1);
            else if (e.key === 'ArrowLeft') goToSlide(currentSlide - 1);
            else if (e.key === 'Tab') {
                // Mantener el foco dentro del modal
                const focusables = Array.from(modal.querySelectorAll<HTMLElement>('button'));
                const first = focusables[0];
                const last = focusables[focusables.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
            }
        };

        closeBtn.addEventListener('click', close);
        modal.addEventListener('click', e => { if (e.target === modal) close(); });
        document.addEventListener('keydown', keyHandler);
        closeBtn.focus();
    }

    private setupProjectFilters(): void {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                this.filterButtons.forEach(btn => {
                    btn.classList.toggle('active', btn === button);
                    btn.setAttribute('aria-pressed', String(btn === button));
                });
                this.currentFilter = button.dataset.filter || 'all';
                this.renderProjects();
            });
        });
    }

    private setupMobileMenu(): void {
        const toggle = this.menuToggle;
        const links = this.navLinks;
        if (!toggle || !links) return;

        const setOpen = (open: boolean) => {
            links.classList.toggle('active', open);
            toggle.setAttribute('aria-expanded', String(open));
            toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            const icon = toggle.querySelector('i');
            if (icon) icon.className = open ? 'fas fa-xmark' : 'fas fa-bars';
        };

        toggle.addEventListener('click', () => setOpen(!links.classList.contains('active')));
        links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    }

    // Borde del navbar al hacer scroll y enlace activo según la sección visible
    private setupNavbar(): void {
        const navbar = document.getElementById('navbar');
        const onScroll = () => navbar?.classList.toggle('scrolled', window.scrollY > 8);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        if (!('IntersectionObserver' in window)) return;
        const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav-links a'));
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    }

    // Sin backend: valida y abre el cliente de correo con el mensaje listo
    private setupContactForm(): void {
        const form = this.contactForm;
        if (!form) return;

        form.addEventListener('submit', e => {
            e.preventDefault();

            const fields = ['name', 'email', 'subject', 'message']
                .map(id => document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement);
            let firstInvalid: HTMLElement | null = null;

            fields.forEach(field => {
                const valid = field.checkValidity() && field.value.trim() !== '';
                field.setAttribute('aria-invalid', String(!valid));
                if (!valid && !firstInvalid) firstInvalid = field;
            });

            if (firstInvalid) {
                this.showFormMessage('Revisa los campos marcados: todos son obligatorios y el email debe ser válido.', 'error');
                (firstInvalid as HTMLElement).focus();
                return;
            }

            const [name, email, subject, message] = fields.map(f => f.value.trim());
            const body = `${message}\n\n— ${name} (${email})`;
            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            this.showFormMessage('Mensaje preparado en tu app de correo. Revísalo y envíalo desde ahí.', 'success');
        });
    }

    private showFormMessage(text: string, type: 'success' | 'error'): void {
        if (!this.formMessage) return;
        this.formMessage.textContent = text;
        this.formMessage.className = type;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
});
