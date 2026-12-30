// app.ts

// Definición de interfaces TypeScript
interface Skill {
    id: number;
    name: string;
    icon: string;
    projects: number[];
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

// Habilidades. "projects" son los id de projectsData cuyo código usa la tecnología:
// de ahí sale el nivel, así que al publicar un proyecto basta con sumar su id aquí.
const skillsData: Skill[] = [
    { id: 1, name: "TypeScript", icon: "fas fa-code", projects: [1, 2, 3, 4, 9, 10, 11] },
    { id: 2, name: "HTML5", icon: "fab fa-html5", projects: [3, 4, 5, 6, 7, 8] },
    { id: 3, name: "CSS3", icon: "fab fa-css3-alt", projects: [3, 4, 5, 6, 7, 11] },
    { id: 4, name: "React", icon: "fab fa-react", projects: [1, 2, 9, 10, 11] },
    { id: 5, name: "Node.js", icon: "fab fa-node-js", projects: [] }, // solo Vite, Angular CLI y scripts
    { id: 6, name: "Git", icon: "fab fa-git-alt", projects: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13] },
    { id: 7, name: "Diseño UI/UX", icon: "fas fa-palette", projects: [1, 2, 3, 5] },
    { id: 8, name: "Bases de Datos", icon: "fas fa-database", projects: [4, 6, 8, 9, 10, 13] },
    { id: 9, name: "Tailwind CSS", icon: "fas fa-wind", projects: [1, 2, 4, 9, 10] },
    { id: 10, name: "Python", icon: "fab fa-python", projects: [4, 6, 10, 12, 13] },
    { id: 11, name: "Django REST", icon: "fas fa-server", projects: [4, 10] },
    { id: 12, name: "PostgreSQL · Supabase", icon: "fas fa-layer-group", projects: [9, 10] },
    { id: 13, name: "Rust", icon: "fab fa-rust", projects: [11] },
    { id: 14, name: "Tauri", icon: "fas fa-window-maximize", projects: [11] }
];

type SkillLevel = 'high' | 'medium' | 'basic';
const skillLevels: SkillLevel[] = ['high', 'medium', 'basic'];

// Alto: 5 o más proyectos. Medio: de 2 a 4. Básico: 1 o ninguno.
const skillLevel = (skill: Skill): SkillLevel =>
    skill.projects.length >= 5 ? 'high' : skill.projects.length >= 2 ? 'medium' : 'basic';

// ---------- Idiomas ----------
type Lang = 'es' | 'en';

// Textos en inglés de los elementos con data-i18n. El español se toma del propio HTML.
const englishText: Record<string, string> = {
    'meta.title': 'Ethan Silvestre Badia · Web developer',
    'meta.description': 'Portfolio of Ethan Silvestre Badia, Computer Engineer graduated from Duoc UC. Web and mobile projects with screenshots and code.',
    'nav.skip': 'Skip to content',
    'nav.home': 'Go to top',
    'nav.main': 'Main',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.certs': 'Certificates',
    'nav.contact': 'Contact',
    'nav.openMenu': 'Open menu',
    'hero.place': 'Viña del Mar, Chile · 33°S 71°W',
    'hero.build': 'I build',
    'hero.description': 'Computer Engineer from Duoc UC. I build web and mobile prototypes, from the interface down to the database.',
    'hero.viewProjects': 'View projects',
    'hero.cv': 'Download CV (Spanish)',
    'hero.photoAlt': 'Photo of Ethan Silvestre Badia',
    'about.title': 'About me',
    'about.p1': 'I am a Computer Engineer from Duoc UC and focus on programming languages and web development. I like taking a concrete problem, like a construction company\'s inventory or a vet clinic\'s appointments, and turning it into a tool that is clear to use.',
    'about.p2': 'I work with TypeScript, PHP and MySQL, and I design interfaces before I code them.',
    'about.locationLabel': 'Location',
    'about.location': 'Viña del Mar, Valparaíso, Chile',
    'about.studiesLabel': 'Degree',
    'about.studies': 'Computer Engineer, Duoc UC',
    'about.availabilityLabel': 'Availability',
    'about.availability': 'Open to projects and job offers',
    'about.statsLabel': 'Summary',
    'about.statProjects': 'public projects',
    'about.statDemos': 'with screenshots to browse',
    'about.statSkills': 'technologies I use',
    'skills.title': 'Skills',
    'skills.subtitle': 'Level based on how many of the projects below use each technology.',
    'projects.title': 'Projects',
    'projects.subtitle': 'Public projects only. Other work is not shown due to confidentiality agreements.',
    'projects.filterLabel': 'Filter projects',
    'projects.all': 'All',
    'projects.mobile': 'Mobile',
    'projects.desktop': 'Desktop',
    'certs.title': 'Degree and certificates',
    'degree.title': 'Professional degree · Computer Engineer',
    'degree.dateLabel': 'Degree awarded',
    'degree.date': 'December 28, 2026',
    'degree.verify': 'Verify at Duoc UC with ID 454223409',
    'certs.cardTitle': 'Module certifications · Computer Engineering',
    'certs.issuer': 'Duoc UC Professional Institute, Viña del Mar campus',
    'certs.dateLabel': 'Issued',
    'certs.date': 'December 4, 2026',
    'certs.idLabel': 'Certificate ID',
    'certs.signLabel': 'Signature',
    'certs.sign': 'Advanced electronic signature (Chilean Law 19.799)',
    'certs.intro': 'Certifications earned during the degree:',
    'certs.c1': 'Business intelligence',
    'certs.c2': 'Data model analysis and development',
    'certs.c3': 'IT project management',
    'certs.c4': 'Software quality',
    'certs.c5': 'Upper-intermediate English (international)',
    'certs.c6': 'Software programming',
    'certs.c7': 'IT requirements analysis and planning',
    'certs.c8': 'Software architecture',
    'certs.verify': 'Verify at Duoc UC with ID 738655935',
    'contact.title': 'Contact',
    'contact.intro': 'Have a project or a job offer? Write to me and I\'ll reply by email.',
    'contact.location': 'Viña del Mar, Valparaíso, Chile',
    'contact.name': 'Name',
    'contact.email': 'Your email',
    'contact.subject': 'Subject',
    'contact.message': 'Message',
    'contact.submit': 'Open in my email app',
    'contact.hint': 'Your email app opens with the message ready to send.',
    'footer.top': 'Back to top'
};

// Textos generados desde TypeScript, en ambos idiomas
const uiText = {
    es: {
        typed: ['aplicaciones web', 'apps móviles', 'sistemas con PHP y MySQL', 'interfaces claras'],
        skillLevels: { high: 'Alto', medium: 'Medio', basic: 'Básico' },
        skillUsage: (n: number) => n === 0 ? 'Herramientas de desarrollo' : n === 1 ? '1 proyecto' : `${n} proyectos`,
        viewShots: 'Ver capturas',
        viewShotsOf: (title: string) => `Ver capturas de ${title}`,
        code: 'Código',
        shotAlt: (title: string, n: number, total: number) => `${title}, captura ${n} de ${total}`,
        close: 'Cerrar',
        prev: 'Captura anterior',
        next: 'Captura siguiente',
        goTo: (n: number) => `Ir a captura ${n}`,
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
        formError: 'Revisa los campos marcados: todos son obligatorios y el email debe ser válido.',
        formOk: 'Mensaje preparado en tu app de correo. Revísalo y envíalo desde ahí.',
        switchTo: 'Switch to English'
    },
    en: {
        typed: ['web applications', 'mobile apps', 'PHP and MySQL systems', 'clear interfaces'],
        skillLevels: { high: 'Advanced', medium: 'Intermediate', basic: 'Basic' },
        skillUsage: (n: number) => n === 0 ? 'Development tooling' : n === 1 ? '1 project' : `${n} projects`,
        viewShots: 'View screenshots',
        viewShotsOf: (title: string) => `View screenshots of ${title}`,
        code: 'Code',
        shotAlt: (title: string, n: number, total: number) => `${title}, screenshot ${n} of ${total}`,
        close: 'Close',
        prev: 'Previous screenshot',
        next: 'Next screenshot',
        goTo: (n: number) => `Go to screenshot ${n}`,
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
        formError: 'Check the highlighted fields: all are required and the email must be valid.',
        formOk: 'Message ready in your email app. Review it and send it from there.',
        switchTo: 'Cambiar a español'
    }
};

const skillsEn: Record<number, string> = {
    7: 'UI/UX Design',
    8: 'Databases'
};

const projectsEn: Record<number, { title: string; description: string; tags: string[] }> = {
    1: { title: 'Mascota Feliz · Staff View', description: 'Mobile app for veterinarians: appointment management, care and pet follow-up.', tags: ['Mobile', 'UI/UX', 'Veterinary'] },
    2: { title: 'Mascota Feliz · Client View', description: 'Web prototype for clients: bookings and pet follow-up.', tags: ['Front-end', 'UX', 'Veterinary'] },
    3: { title: 'Habitly · Habit Tracker', description: 'Mobile app to create and track daily habits.', tags: ['Mobile', 'Habits', 'UI'] },
    4: { title: 'Digital Accounting Module', description: 'Pluggable module for business accounting and finance, connected to clients\' local databases.', tags: ['Accounting', 'Integration', 'Local DB'] },
    5: { title: 'Arma tu Tarrito · 3D Quote Tool', description: 'Quoting and 3D modeling to customize jars and packaging.', tags: ['3D', 'Quotes', 'UI'] },
    6: { title: 'Digital Transformation', description: 'Digital transformation portal to manage initiatives, connected to corporate local databases.', tags: ['Transformation', 'Management', 'Local DB'] },
    7: { title: 'Recycling Portal', description: 'Informational site about plastic recycling and sustainability.', tags: ['Recycling', 'Sustainability', 'Web'] },
    13: { title: 'Offline Inventory Manager · Hardware Store', description: 'Windows desktop app to run a hardware store\'s inventory without internet: stock movements with history, low-stock alerts, average cost and profits per period, CSV import and export, and automatic backups.', tags: ['Python', 'SQLite', 'CustomTkinter', 'Pytest'] },
    11: { title: 'Pulse Monitor · Dynamic Island for Windows', description: 'System monitor shaped like a dynamic island: CPU, RAM, NVIDIA GPU (usage and temperature), network, disks and processes, live every second. ~1.5 MB installer.', tags: ['Tauri 2', 'Rust', 'React', 'TypeScript'] },
    12: { title: 'Mangekyo Console', description: 'Red eye drawn in the terminal with keyboard symbols: the pupil follows the mouse, it has 10 iris designs with animations, and it shows system info when PowerShell opens, neofetch style.', tags: ['Python', 'PowerShell', 'Terminal', 'ASCII art'] },
    9: { title: 'VTM Logistics · Logistics Dashboard', description: 'Transport and logistics management system: service orders, vehicle fleet, live cargo tracking and an automatic quote calculator.', tags: ['React', 'TypeScript', 'Supabase', 'Logistics'] },
    10: { title: 'EcoTerra · Operations Management and AI', description: 'Team-built system for inventory, quotes, invoicing and AI predictions (arrival times, prices and stock restocking) for a road stabilization company.', tags: ['React', 'Django REST', 'PostgreSQL', 'scikit-learn'] },
    8: { title: 'Sistema-de-Gestion-ET', description: 'Plain PHP (vanilla) + MySQL (XAMPP) + CMD project to manage a construction company\'s materials inventory.', tags: ['PHP', 'MySQL', 'Inventory'] }
};

// Proyectos reales (los más recientes primero)
const projectsData: Project[] = [
    {
        id: 13,
        title: "Gestor de Inventario Offline · Ferretería",
        description: "App de escritorio para Windows que gestiona el inventario de una ferretería sin internet: entradas y salidas con historial, alertas de stock bajo, costo promedio y ganancias por período, importación y exportación CSV y copias de seguridad automáticas.",
        category: "desktop",
        tags: ["Python", "SQLite", "CustomTkinter", "Pytest"],
        codeUrl: "https://github.com/r3xyzz/Gestion-de-inventarioOFFLINE",
        images: [
            "demo/inventario-productos.png",
            "demo/inventario-reportes.png",
            "demo/inventario-ganancias.png"
        ]
    },
    {
        id: 11,
        title: "Pulse Monitor · Isla dinámica para Windows",
        description: "Monitor del sistema con forma de isla dinámica: CPU, RAM, GPU NVIDIA (uso y temperatura), red, discos y procesos en vivo cada segundo. Instalador de ~1.5 MB.",
        category: "desktop",
        tags: ["Tauri 2", "Rust", "React", "TypeScript"],
        codeUrl: "https://github.com/r3xyzz/pulse-monitorET",
        images: [
            "demo/pulse-isla-abierta.png",
            "demo/pulse-isla-cerrada.png"
        ]
    },
    {
        id: 12,
        title: "Mangekyo Console",
        description: "Ojo rojo dibujado en la consola con símbolos del teclado: la pupila sigue al mouse, tiene 10 diseños de iris con animaciones y muestra los datos del sistema al abrir PowerShell, al estilo neofetch.",
        category: "desktop",
        tags: ["Python", "PowerShell", "Terminal", "Arte ASCII"],
        codeUrl: "https://github.com/r3xyzz/Mangekyo-Console",
        images: [
            "demo/mangekyo-fetch-color.png",
            "demo/mangekyo-ojo-color.gif",
            "demo/mangekyo-ojo-simbolos.gif",
            "demo/mangekyo-fetch-simbolos.png",
            "demo/mangekyo-fetch-interactivo.png",
            "demo/mangekyo-disenos-color.png"
        ]
    },
    {
        id: 9,
        title: "VTM Logistics · Dashboard Logístico",
        description: "Sistema de gestión de transporte y logística: órdenes de servicio, flota de vehículos, tracking de cargas en tiempo real y cotizador automático.",
        category: "web",
        tags: ["React", "TypeScript", "Supabase", "Logística"],
        codeUrl: "https://github.com/r3xyzz/VTMLogisticsDashboardDesign",
        images: [
            "demo/vtm 1.png",
            "demo/vtm2.png",
            "demo/vtm 3.png",
            "demo/vtm 4.png",
            "demo/vtm 5.png"
        ]
    },
    {
        id: 10,
        title: "EcoTerra · Gestión Operativa e IA",
        description: "Sistema en equipo de inventario, cotizaciones, facturación y predicciones con IA (tiempos de llegada, precios y reposición de stock) para una empresa de estabilización de caminos.",
        category: "web",
        tags: ["React", "Django REST", "PostgreSQL", "scikit-learn"],
        codeUrl: "https://github.com/aravegac/Proyecto-Sistema-Ecoterra",
        images: [
            "demo/eco 1.png",
            "demo/eco 2.png",
            "demo/eco3.png",
            "demo/eco 4.png",
            "demo/eco 5.png"
        ]
    },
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
    private lang: Lang = 'es';
    private spanishText = new Map<string, string>();
    private typing = { index: 0, char: 0, deleting: true };

    constructor() {
        this.setCurrentYear();
        this.setupLanguage();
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

    private get t() {
        return uiText[this.lang];
    }

    // Idioma: guardado en localStorage; si no hay, se usa el del navegador
    private setupLanguage(): void {
        // Guardar los textos en español que ya trae el HTML
        const attrs: [string, (el: Element) => string | null][] = [
            ['data-i18n', el => el.textContent],
            ['data-i18n-aria', el => el.getAttribute('aria-label')],
            ['data-i18n-alt', el => el.getAttribute('alt')],
            ['data-i18n-content', el => el.getAttribute('content')]
        ];
        attrs.forEach(([attr, read]) => {
            document.querySelectorAll(`[${attr}]`).forEach(el => {
                const key = el.getAttribute(attr)!;
                if (!this.spanishText.has(key)) this.spanishText.set(key, read(el) ?? '');
            });
        });

        let saved: string | null = null;
        try { saved = localStorage.getItem('lang'); } catch { /* almacenamiento bloqueado */ }
        const initial: Lang = saved === 'es' || saved === 'en'
            ? saved
            : (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en';

        this.applyLanguage(initial);

        document.getElementById('langToggle')?.addEventListener('click', () => {
            const next: Lang = this.lang === 'es' ? 'en' : 'es';
            this.applyLanguage(next);
            try { localStorage.setItem('lang', next); } catch { /* sin persistencia */ }
            this.renderSkills();
            this.renderProjects();
            this.resetTyping();
        });
    }

    private applyLanguage(lang: Lang): void {
        this.lang = lang;
        document.documentElement.lang = lang;
        const text = (key: string) => (lang === 'en' ? englishText[key] : this.spanishText.get(key)) ?? this.spanishText.get(key) ?? '';

        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = text(el.getAttribute('data-i18n')!); });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', text(el.getAttribute('data-i18n-aria')!)));
        document.querySelectorAll('[data-i18n-alt]').forEach(el => el.setAttribute('alt', text(el.getAttribute('data-i18n-alt')!)));
        document.querySelectorAll('[data-i18n-content]').forEach(el => el.setAttribute('content', text(el.getAttribute('data-i18n-content')!)));

        const toggle = document.getElementById('langToggle');
        if (toggle) {
            toggle.setAttribute('aria-label', this.t.switchTo);
            toggle.setAttribute('lang', lang === 'es' ? 'en' : 'es');
            toggle.dataset.current = lang;
        }

        const menuOpen = this.navLinks?.classList.contains('active');
        this.menuToggle?.setAttribute('aria-label', menuOpen ? this.t.closeMenu : this.t.openMenu);

        if (this.formMessage) { this.formMessage.textContent = ''; this.formMessage.className = ''; }
    }

    private resetTyping(): void {
        const el = document.getElementById('typed-text');
        const first = this.t.typed[0];
        this.typing = { index: 0, char: first.length, deleting: true };
        if (el) el.textContent = first;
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
        this.resetTyping();
        if (!typedTextElement || prefersReducedMotion) return;

        // El estado vive en this.typing para poder reiniciarlo al cambiar de idioma
        const type = () => {
            const s = this.typing;
            const texts = this.t.typed;
            const currentText = texts[s.index];
            s.char = Math.max(0, Math.min(currentText.length, s.char + (s.deleting ? -1 : 1)));
            typedTextElement.textContent = currentText.substring(0, s.char);

            if (!s.deleting && s.char === currentText.length) {
                s.deleting = true;
                setTimeout(type, 1800);
            } else if (s.deleting && s.char === 0) {
                s.deleting = false;
                s.index = (s.index + 1) % texts.length;
                setTimeout(type, 400);
            } else {
                setTimeout(type, s.deleting ? 40 : 85);
            }
        };

        setTimeout(type, 2200);
    }

    private skillName(skill: Skill): string {
        return this.lang === 'en' ? skillsEn[skill.id] ?? skill.name : skill.name;
    }

    private localize(project: Project): Project {
        const en = this.lang === 'en' ? projectsEn[project.id] : undefined;
        return en ? { ...project, ...en } : project;
    }

    private renderSkills(): void {
        const container = this.skillsContainer;
        if (!container) return;

        container.innerHTML = skillLevels.map(level => {
            const skills = skillsData
                .filter(skill => skillLevel(skill) === level)
                .sort((a, b) => b.projects.length - a.projects.length);
            if (skills.length === 0) return '';

            return `
                <section class="skill-group" aria-labelledby="skills-${level}">
                    <h3 class="skill-level" id="skills-${level}">${this.t.skillLevels[level]}</h3>
                    <ul class="skills-grid">
                        ${skills.map(skill => `
                            <li class="skill-card">
                                <span class="skill-icon"><i class="${skill.icon}" aria-hidden="true"></i></span>
                                <span class="skill-name">${this.skillName(skill)}</span>
                                <span class="skill-usage">${this.t.skillUsage(skill.projects.length)}</span>
                            </li>
                        `).join('')}
                    </ul>
                </section>
            `;
        }).join('');
    }

    private renderProjects(): void {
        const container = this.projectsContainer;
        if (!container) return;

        const filteredProjects = this.currentFilter === 'all'
            ? projectsData
            : projectsData.filter(project => project.category === this.currentFilter);

        container.innerHTML = filteredProjects.map(raw => {
            const project = this.localize(raw);
            const images = project.images ?? [];
            const hasImages = images.length > 0;
            const categoryIcon = project.category === 'app' ? 'fas fa-mobile-screen' : project.category === 'desktop' ? 'fas fa-desktop' : 'fas fa-globe';

            const imageSection = hasImages
                ? `<button class="project-image" data-project="${project.id}" aria-label="${this.t.viewShotsOf(project.title)}">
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
                            ${hasImages ? `<button class="project-link" data-project="${project.id}"><i class="fas fa-images" aria-hidden="true"></i> ${this.t.viewShots}</button>` : ''}
                            ${project.codeUrl ? `<a href="${project.codeUrl}" class="project-link" target="_blank" rel="noopener"><i class="fab fa-github" aria-hidden="true"></i> ${this.t.code}</a>` : ''}
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        container.querySelectorAll<HTMLElement>('[data-project]').forEach(button => {
            button.addEventListener('click', () => {
                const project = projectsData.find(p => p.id === Number(button.dataset.project));
                if (project?.images?.length) this.openDemoModal(this.localize(project), button);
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
                    <button class="modal-close" aria-label="${this.t.close}"><i class="fas fa-xmark" aria-hidden="true"></i></button>
                </div>
                <div class="carousel-container">
                    ${images.map((img, idx) => `
                        <div class="carousel-slide${idx === 0 ? ' active' : ''}">
                            <img src="${encodeURI(img)}" alt="${this.t.shotAlt(project.title, idx + 1, images.length)}" ${idx > 0 ? 'loading="lazy"' : ''}>
                        </div>
                    `).join('')}
                    ${images.length > 1 ? `
                        <button class="carousel-nav prev" aria-label="${this.t.prev}"><i class="fas fa-chevron-left" aria-hidden="true"></i></button>
                        <button class="carousel-nav next" aria-label="${this.t.next}"><i class="fas fa-chevron-right" aria-hidden="true"></i></button>
                    ` : ''}
                </div>
                ${images.length > 1 ? `
                <div class="carousel-controls">
                    ${images.map((_, idx) => `<button class="carousel-dot${idx === 0 ? ' active' : ''}" aria-label="${this.t.goTo(idx + 1)}"></button>`).join('')}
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
            toggle.setAttribute('aria-label', open ? this.t.closeMenu : this.t.openMenu);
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
                this.showFormMessage(this.t.formError, 'error');
                (firstInvalid as HTMLElement).focus();
                return;
            }

            const [name, email, subject, message] = fields.map(f => f.value.trim());
            const body = `${message}\n\n— ${name} (${email})`;
            window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            this.showFormMessage(this.t.formOk, 'success');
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
