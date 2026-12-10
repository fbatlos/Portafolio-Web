(function () {
    'use strict';

    var TRANSLATIONS = {
        es: {
            docTitle: 'Francisco José Batista de los Santos | Desarrollador Backend Junior',
            skip: 'Saltar al contenido',
            'nav.homeAria': 'Inicio',
            'nav.menuAria': 'Principal',
            'nav.home': 'Inicio',
            'nav.about': 'Sobre mí',
            'nav.journey': 'Trayectoria',
            'nav.projects': 'Proyectos',
            'nav.skills': 'Conocimientos',
            'nav.contact': 'Contacto',
            'hero.badge': 'Disponible para Backend Junior · Java / Kotlin / C#',
            'hero.eyebrow': 'Desarrollador backend junior · DAM',
            'hero.lead': 'Construyo APIs REST robustas, integraciones con IA y aplicaciones multiplataforma con Java, Spring Boot y Kotlin. Estudiante de Ingeniería Informática en la UHU.',
            'hero.highlightsAria': 'Especialidades principales',
            'hero.ctaProjects': 'Ver proyectos',
            'hero.ctaContact': 'Contactar',
            'hero.copyEmail': 'Copiar email',
            'hero.socialAria': 'Redes',
            'hero.emailAria': 'Enviar correo',
            'hero.photoAlt': 'Foto de Francisco José Batista de los Santos',
            'about.title': 'Sobre mí',
            'about.p1': 'Desarrollador backend junior (DAM) y estudiante de Ingeniería Informática en la Universidad de Huelva (UHU), con experiencia práctica en Java, Spring Boot, Kotlin y bases de datos relacionales y NoSQL.',
            'about.p2': 'Durante mis prácticas en el Departamento de Robótica de la Universidad de Cádiz (UCA) mantuve scripts para dispositivos embebidos trabajando bajo flujo Git.',
            'about.p3': 'Busco una oportunidad en desarrollo backend (Java, Kotlin o C#) donde aportar mi experiencia en APIs REST seguras, arquitectura limpia y pruebas automatizadas mientras sigo creciendo profesionalmente.',
            'about.pillar1Title': 'APIs & Seguridad',
            'about.pillar1Desc': 'Diseño de endpoints REST con Spring Boot 3, autenticación JWT con claves RSA, documentación OpenAPI/Swagger e integración de pagos con Stripe.',
            'about.pillar2Title': 'Multiplataforma',
            'about.pillar2Desc': 'Aplicaciones cliente en Kotlin Multiplatform y Jetpack Compose para Android y escritorio conectadas mediante Ktor y patrón MVVM.',
            'about.pillar3Title': 'IA & Herramientas CLI',
            'about.pillar3Desc': 'Integración reactiva con Spring AI y Google Gemini, automatización con bots en TypeScript y utilidades CLI enfocadas a productividad.',
            'journey.title': 'Experiencia y formación',
            'journey.item1Tag': 'Formación universitaria',
            'journey.item1Date': 'En curso',
            'journey.item1Title': 'Grado en Ingeniería Informática',
            'journey.item1Org': 'Universidad de Huelva (UHU)',
            'journey.item1Desc': 'Profundizando en arquitectura de computadores, algorítmica, ingeniería del software y sistemas distribuidos.',
            'journey.item2Tag': 'Prácticas profesionales',
            'journey.item2Date': 'UCA',
            'journey.item2Title': 'Desarrollador en Prácticas · Robótica',
            'journey.item2Org': 'Universidad de Cádiz · Departamento de Robótica',
            'journey.item2Desc': 'Mantenimiento y evolución de scripts para dispositivos embebidos en entorno colaborativo con control de versiones Git.',
            'journey.item3Tag': 'Titulación Superior',
            'journey.item3Title': 'Desarrollo de Aplicaciones Multiplataforma',
            'journey.item3Org': 'Proyecto Final (TFG): Librería Online Full-Stack',
            'journey.item3Desc': 'Desarrollo completo de backend en Kotlin + Spring Boot 3 + MongoDB + Stripe y cliente Android/Desktop en Kotlin Multiplatform.',
            'projects.title': 'Proyectos',
            'projects.filterAria': 'Filtrar proyectos por categoría',
            'projects.filterAll': 'Todos (6)',
            'projects.filterBackend': 'Backend & APIs',
            'projects.filterMulti': 'Multiplataforma',
            'projects.filterAi': 'IA & Bots',
            'projects.filterTools': 'CLI & 3D',
            'projects.p1Title': 'TFG · API REST de Librería Online',
            'projects.p1Desc': 'Backend RESTful completo para gestión de catálogo, pedidos, autenticación JWT con firma RSA, pagos con Stripe, MongoDB y documentación Swagger.',
            'projects.p2Title': 'TFG · App Multiplataforma (Android + Desktop)',
            'projects.p2Desc': 'Cliente multiplataforma construido con Kotlin y Compose Multiplatform, arquitectura MVVM, consumo de API con Ktor y autenticación JWT.',
            'projects.p3Title': 'Backend Reactivo con Spring AI & Gemini',
            'projects.p3Desc': 'Servicio backend robusto y reactivo con Spring Boot 3, Kotlin y Java 21 diseñado para integrar capacidades de IA mediante Spring AI y Google Gemini.',
            'projects.p4Title': 'Launch Kit from Repo · CLI',
            'projects.p4Desc': 'Herramienta CLI local en TypeScript que transforma cualquier repositorio en assets de lanzamiento: imagen Open Graph, galería y borradores para Show HN, Reddit y Product Hunt.',
            'projects.p5Title': 'Cofrelandia · Juego 3D Interactivo',
            'projects.p5Desc': 'Pueblo de Cofres: experiencia 3D en JavaScript impulsada en tiempo real por comandos y comentarios en directos de TikTok.',
            'projects.p6Title': 'Telegram Inline AI Bot',
            'projects.p6Desc': 'Bot de Telegram en TypeScript con soporte para consultas inline asistidas por inteligencia artificial directamente desde cualquier chat.',
            'projects.viewRepo': 'Ver código en GitHub',
            'projects.viewAll': 'Ver todos mis repositorios en GitHub',
            'skills.title': 'Conocimientos',
            'skills.filterAria': 'Filtrar tecnologías por categoría',
            'skills.filterAll': 'Todo el stack',
            'skills.filterBackend': 'Backend & Datos',
            'skills.filterMulti': 'Multiplataforma & Web',
            'skills.filterTools': 'Herramientas & DevOps',
            'skills.g1': 'Backend, lenguajes y bases de datos',
            'skills.g2': 'Multiplataforma y desarrollo web',
            'skills.g3': 'Herramientas, testing de APIs y despliegue',
            'contact.title': 'Contacto',
            'contact.desc': '¿Buscas un perfil backend junior con ganas de aportar desde el primer día o quieres hablar de un proyecto? Escríbeme y te respondo lo antes posible.',
            'contact.copyEmail': 'Copiar dirección',
            'footer.rights': 'Todos los derechos reservados.',
            'footer.top': 'Volver arriba ↑',
            copiedLabel: '✓ Email copiado',
            copiedFeedback: 'Dirección franbati1705@gmail.com copiada al portapapeles.',
            copyFallback: 'No se pudo copiar automáticamente; correo: franbati1705@gmail.com',
            copyFallbackBtn: 'franbati1705@gmail.com',
            themeToLight: 'Cambiar a tema claro',
            themeToDark: 'Cambiar a tema oscuro',
            menuOpen: 'Abrir menú',
            menuClose: 'Cerrar menú'
        },
        en: {
            docTitle: 'Francisco José Batista de los Santos | Junior Backend Developer',
            skip: 'Skip to content',
            'nav.homeAria': 'Home',
            'nav.menuAria': 'Main navigation',
            'nav.home': 'Home',
            'nav.about': 'About',
            'nav.journey': 'Experience',
            'nav.projects': 'Projects',
            'nav.skills': 'Skills',
            'nav.contact': 'Contact',
            'hero.badge': 'Open to Junior Backend roles · Java / Kotlin / C#',
            'hero.eyebrow': 'Junior Backend Developer · DAM',
            'hero.lead': 'I build reliable REST APIs, AI integrations, and cross-platform apps with Java, Spring Boot, and Kotlin. Computer Science undergraduate at UHU.',
            'hero.highlightsAria': 'Core specialties',
            'hero.ctaProjects': 'View projects',
            'hero.ctaContact': 'Get in touch',
            'hero.copyEmail': 'Copy email',
            'hero.socialAria': 'Social links',
            'hero.emailAria': 'Send email',
            'hero.photoAlt': 'Portrait of Francisco José Batista de los Santos',
            'about.title': 'About me',
            'about.p1': 'Junior Backend Developer (DAM) and Computer Science undergraduate at the University of Huelva (UHU), with hands-on experience in Java, Spring Boot, Kotlin, and both relational and NoSQL databases.',
            'about.p2': 'During my internship at the Robotics Department of the University of Cádiz (UCA), I maintained embedded-device scripts under a collaborative Git workflow.',
            'about.p3': 'I am looking for a Junior Backend Developer role (Java, Kotlin, or C#) where I can contribute with secure REST APIs, clean architecture, and automated testing while continuing to grow.',
            'about.pillar1Title': 'APIs & Security',
            'about.pillar1Desc': 'REST endpoint design with Spring Boot 3, RSA-signed JWT authentication, OpenAPI/Swagger docs, and Stripe payment integration.',
            'about.pillar2Title': 'Cross-Platform',
            'about.pillar2Desc': 'Client apps built with Kotlin Multiplatform and Jetpack Compose for Android and Desktop using Ktor Client and MVVM.',
            'about.pillar3Title': 'AI & CLI Tooling',
            'about.pillar3Desc': 'Reactive backend services powered by Spring AI and Google Gemini, TypeScript Telegram bots, and developer CLI utilities.',
            'journey.title': 'Experience & Education',
            'journey.item1Tag': 'University Degree',
            'journey.item1Date': 'In progress',
            'journey.item1Title': 'B.Sc. in Computer Engineering',
            'journey.item1Org': 'University of Huelva (UHU)',
            'journey.item1Desc': 'Focused on computer architecture, algorithms, software engineering, and distributed systems.',
            'journey.item2Tag': 'Internship',
            'journey.item2Date': 'UCA',
            'journey.item2Title': 'Software Developer Intern · Robotics',
            'journey.item2Org': 'University of Cádiz · Robotics Department',
            'journey.item2Desc': 'Maintained and improved embedded-device scripts in a collaborative team workflow using Git.',
            'journey.item3Tag': 'Higher Vocational Diploma',
            'journey.item3Title': 'Cross-Platform Application Development (DAM)',
            'journey.item3Org': 'Capstone Project: Full-Stack Online Bookstore',
            'journey.item3Desc': 'End-to-end development of a Kotlin + Spring Boot 3 + MongoDB + Stripe backend alongside an Android/Desktop Kotlin Multiplatform client.',
            'projects.title': 'Projects',
            'projects.filterAria': 'Filter projects by category',
            'projects.filterAll': 'All (6)',
            'projects.filterBackend': 'Backend & APIs',
            'projects.filterMulti': 'Cross-Platform',
            'projects.filterAi': 'AI & Bots',
            'projects.filterTools': 'CLI & 3D',
            'projects.p1Title': 'Capstone · Online Bookstore REST API',
            'projects.p1Desc': 'Full RESTful backend for catalog and order management featuring RSA-signed JWT auth, Stripe payments, MongoDB persistence, and Swagger docs.',
            'projects.p2Title': 'Capstone · Cross-Platform App (Android + Desktop)',
            'projects.p2Desc': 'Multiplatform client built with Kotlin and Compose Multiplatform, MVVM architecture, Ktor networking, and JWT authentication.',
            'projects.p3Title': 'Reactive Backend with Spring AI & Gemini',
            'projects.p3Desc': 'Robust reactive backend service built with Spring Boot 3, Kotlin, and Java 21 integrating AI capabilities via Spring AI and Google Gemini.',
            'projects.p4Title': 'Launch Kit from Repo · CLI',
            'projects.p4Desc': 'Local TypeScript CLI that turns any repository into launch assets: Open Graph image, gallery, and Show HN, Reddit, and Product Hunt drafts.',
            'projects.p5Title': 'Cofrelandia · Interactive 3D Game',
            'projects.p5Desc': 'Chest Village: a 3D JavaScript web experience driven in real time by TikTok Live viewer comments and commands.',
            'projects.p6Title': 'Telegram Inline AI Bot',
            'projects.p6Desc': 'TypeScript Telegram bot supporting inline AI-assisted queries directly inside any conversation.',
            'projects.viewRepo': 'View code on GitHub',
            'projects.viewAll': 'View all repositories on GitHub',
            'skills.title': 'Skills & Stack',
            'skills.filterAria': 'Filter technologies by category',
            'skills.filterAll': 'Full stack',
            'skills.filterBackend': 'Backend & Data',
            'skills.filterMulti': 'Cross-Platform & Web',
            'skills.filterTools': 'Tools & DevOps',
            'skills.g1': 'Backend, languages & databases',
            'skills.g2': 'Cross-platform & web development',
            'skills.g3': 'Tooling, API testing & deployment',
            'contact.title': 'Contact',
            'contact.desc': 'Looking for a junior backend developer ready to contribute from day one, or want to discuss a project? Send me a message and I will reply promptly.',
            'contact.copyEmail': 'Copy email address',
            'footer.rights': 'All rights reserved.',
            'footer.top': 'Back to top ↑',
            copiedLabel: '✓ Email copied',
            copiedFeedback: 'franbati1705@gmail.com copied to clipboard.',
            copyFallback: 'Could not copy automatically; email: franbati1705@gmail.com',
            copyFallbackBtn: 'franbati1705@gmail.com',
            themeToLight: 'Switch to light theme',
            themeToDark: 'Switch to dark theme',
            menuOpen: 'Open menu',
            menuClose: 'Close menu'
        }
    };

    var SOURCE = 'es';
    var currentLang = SOURCE;
    var copyTimers = [];

    function clearCopyStates() {
        for (var i = 0; i < copyTimers.length; i++) {
            clearTimeout(copyTimers[i]);
        }
        copyTimers = [];
        var copyButtons = document.querySelectorAll('[data-copy-email]');
        for (var j = 0; j < copyButtons.length; j++) {
            copyButtons[j].classList.remove('is-copied');
        }
        var feedback = document.getElementById('copy-feedback');
        if (feedback) { feedback.textContent = ''; }
    }

    function readTranslateCookie() {
        var m = document.cookie.match(/(?:^|;\s*)googtrans=\/[^/]+\/([^;]+)/);
        return m ? decodeURIComponent(m[1]) : null;
    }

    function setTranslateCookie(value, days) {
        var host = location.hostname;
        var exp = days ? '; max-age=' + days * 86400 : '; max-age=0';
        document.cookie = 'googtrans=' + value + '; path=/' + exp;
        if (host) {
            document.cookie = 'googtrans=' + value + '; path=/; domain=' + host + exp;
        }
    }

    function selectHasOption(select, value) {
        if (!select || !value) { return false; }
        for (var i = 0; i < select.options.length; i++) {
            if (select.options[i].value === value) { return true; }
        }
        return false;
    }

    function applyNativeLang(lang) {
        var dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
        currentLang = lang;
        document.documentElement.lang = lang;
        if (dict.docTitle) { document.title = dict.docTitle; }

        clearCopyStates();

        var nodes = document.querySelectorAll('[data-i18n]');
        for (var i = 0; i < nodes.length; i++) {
            var key = nodes[i].getAttribute('data-i18n');
            if (dict[key]) { nodes[i].textContent = dict[key]; }
        }

        var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
        for (var j = 0; j < ariaNodes.length; j++) {
            var ariaKey = ariaNodes[j].getAttribute('data-i18n-aria');
            if (dict[ariaKey]) { ariaNodes[j].setAttribute('aria-label', dict[ariaKey]); }
        }

        var altNodes = document.querySelectorAll('[data-i18n-alt]');
        for (var k = 0; k < altNodes.length; k++) {
            var altKey = altNodes[k].getAttribute('data-i18n-alt');
            if (dict[altKey]) { altNodes[k].setAttribute('alt', dict[altKey]); }
        }

        var menu = document.getElementById('menu');
        var navToggle = document.querySelector('.nav-toggle');
        if (navToggle) {
            var isOpen = menu && menu.classList.contains('open');
            navToggle.setAttribute('aria-label', isOpen ? dict.menuClose : dict.menuOpen);
        }

        try {
            localStorage.setItem('portfolio-lang', lang);
        } catch (e) {}

        updateThemeButtonLabel();
    }

    function updateThemeButtonLabel() {
        var btn = document.getElementById('theme-toggle');
        if (!btn) { return; }
        var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
        var isLight = document.documentElement.getAttribute('data-theme') === 'light';
        btn.setAttribute('aria-pressed', String(isLight));
        btn.setAttribute('aria-label', isLight ? dict.themeToDark : dict.themeToLight);
        btn.setAttribute('title', isLight ? dict.themeToDark : dict.themeToLight);
    }

    /* Theme toggle */
    function initTheme() {
        var toggle = document.getElementById('theme-toggle');
        var meta = document.getElementById('theme-color-meta');
        updateThemeButtonLabel();
        if (!toggle) { return; }

        toggle.addEventListener('click', function () {
            var isLight = document.documentElement.getAttribute('data-theme') === 'light';
            var next = isLight ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', next);
            if (meta) {
                meta.setAttribute('content', next === 'light' ? '#f6f8fb' : '#0b0d10');
            }
            try {
                localStorage.setItem('portfolio-theme', next);
            } catch (e) {}
            updateThemeButtonLabel();
        });
    }

    /* Language selector: native instant ES/EN + Google Translate for other languages */
    function initLanguage() {
        var select = document.getElementById('lang');
        var cookieLang = readTranslateCookie();
        var savedLang = null;

        try {
            savedLang = localStorage.getItem('portfolio-lang');
        } catch (e) {}

        if (cookieLang && cookieLang !== 'es' && cookieLang !== 'en') {
            if (selectHasOption(select, cookieLang)) {
                select.value = cookieLang;
            }
            loadGoogleTranslate();
        } else {
            if (cookieLang) {
                setTranslateCookie('', 0);
            }
            var initial = savedLang === 'en' ? 'en' : SOURCE;
            applyNativeLang(initial);
            if (select) { select.value = initial; }
        }

        if (!select) { return; }

        select.addEventListener('change', function () {
            var chosen = select.value;
            var activeCookie = readTranslateCookie();

            if (chosen === 'es' || chosen === 'en') {
                applyNativeLang(chosen);
                if (activeCookie) {
                    setTranslateCookie('', 0);
                    location.reload();
                }
                return;
            }

            setTranslateCookie('/' + SOURCE + '/' + chosen, 365);
            location.reload();
        });
    }

    function loadGoogleTranslate() {
        window.googleTranslateElementInit = function () {
            new google.translate.TranslateElement({
                pageLanguage: SOURCE,
                autoDisplay: false
            }, 'google_translate_element');
        };
        var s = document.createElement('script');
        s.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
        s.async = true;
        document.body.appendChild(s);
    }

    /* Navigation drawer, Scroll progress & Scroll Spy */
    function initNavigation() {
        var toggle = document.querySelector('.nav-toggle');
        var menu = document.getElementById('menu');
        var progress = document.getElementById('scroll-progress');
        var year = document.getElementById('year');
        var navLinks = document.querySelectorAll('.nav-menu a[data-nav]');
        var sections = document.querySelectorAll('main > section[id]');

        if (year) { year.textContent = String(new Date().getFullYear()); }

        if (toggle && menu) {
            function setOpen(open) {
                var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
                menu.classList.toggle('open', open);
                toggle.setAttribute('aria-expanded', String(open));
                toggle.setAttribute('aria-label', open ? dict.menuClose : dict.menuOpen);
            }

            toggle.addEventListener('click', function () {
                setOpen(!menu.classList.contains('open'));
            });

            menu.addEventListener('click', function (e) {
                if (e.target && e.target.closest && e.target.closest('a')) { setOpen(false); }
            });

            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && menu.classList.contains('open')) {
                    setOpen(false);
                    toggle.focus();
                }
            });

            document.addEventListener('click', function (e) {
                if (menu.classList.contains('open') && !menu.contains(e.target) && !toggle.contains(e.target)) {
                    setOpen(false);
                }
            });

            window.addEventListener('resize', function () {
                if (window.innerWidth > 960 && menu.classList.contains('open')) {
                    setOpen(false);
                }
            });
        }

        function setActiveNav(id) {
            for (var j = 0; j < navLinks.length; j++) {
                var match = navLinks[j].getAttribute('data-nav') === id;
                navLinks[j].classList.toggle('is-active', match);
                if (match) {
                    navLinks[j].setAttribute('aria-current', 'location');
                } else {
                    navLinks[j].removeAttribute('aria-current');
                }
            }
        }

        function updateScrollState() {
            var scrollTop = window.scrollY || document.documentElement.scrollTop;
            var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            if (progress) {
                var pct = maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
                progress.style.width = pct.toFixed(1) + '%';
            }
            if (maxScroll > 0 && scrollTop >= maxScroll - 4 && sections.length > 0) {
                setActiveNav(sections[sections.length - 1].id);
            }
        }

        window.addEventListener('scroll', updateScrollState, { passive: true });
        updateScrollState();

        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                var scrollTop = window.scrollY || document.documentElement.scrollTop;
                var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
                if (maxScroll > 0 && scrollTop >= maxScroll - 4) { return; }

                for (var i = 0; i < entries.length; i++) {
                    if (entries[i].isIntersecting) {
                        setActiveNav(entries[i].target.id);
                    }
                }
            }, { rootMargin: '-40% 0px -50% 0px' });

            for (var k = 0; k < sections.length; k++) {
                observer.observe(sections[k]);
            }
        }
    }

    /* Interactive Filters for Projects & Skills */
    function initFilters() {
        var projectBtns = document.querySelectorAll('[data-project-filter]');
        var projectCards = document.querySelectorAll('#project-grid .card');

        for (var i = 0; i < projectBtns.length; i++) {
            projectBtns[i].addEventListener('click', function () {
                var filter = this.getAttribute('data-project-filter');
                for (var b = 0; b < projectBtns.length; b++) {
                    var active = projectBtns[b] === this;
                    projectBtns[b].classList.toggle('is-active', active);
                    projectBtns[b].setAttribute('aria-pressed', String(active));
                }
                for (var c = 0; c < projectCards.length; c++) {
                    var cats = (projectCards[c].getAttribute('data-category') || '').split(' ');
                    var show = filter === 'all' || cats.indexOf(filter) !== -1;
                    projectCards[c].classList.toggle('is-hidden', !show);
                }
            });
        }

        var skillBtns = document.querySelectorAll('[data-skill-filter]');
        var skillGroups = document.querySelectorAll('[data-skill-group]');

        for (var s = 0; s < skillBtns.length; s++) {
            skillBtns[s].addEventListener('click', function () {
                var filter = this.getAttribute('data-skill-filter');
                for (var b = 0; b < skillBtns.length; b++) {
                    var active = skillBtns[b] === this;
                    skillBtns[b].classList.toggle('is-active', active);
                    skillBtns[b].setAttribute('aria-pressed', String(active));
                }
                for (var g = 0; g < skillGroups.length; g++) {
                    var group = skillGroups[g].getAttribute('data-skill-group');
                    skillGroups[g].classList.toggle('is-hidden', filter !== 'all' && group !== filter);
                }
            });
        }
    }

    /* Copy Email Action */
    function initCopyEmail() {
        var buttons = document.querySelectorAll('[data-copy-email]');
        var feedback = document.getElementById('copy-feedback');

        for (var i = 0; i < buttons.length; i++) {
            (function (btn) {
                var timerId = null;

                btn.addEventListener('click', function () {
                    var email = btn.getAttribute('data-copy-email');
                    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
                    var i18nKey = btn.getAttribute('data-i18n');

                    function scheduleRestore() {
                        if (timerId !== null) { clearTimeout(timerId); }
                        timerId = setTimeout(function () {
                            btn.classList.remove('is-copied');
                            var latest = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
                            btn.textContent = latest[i18nKey] || dict[i18nKey];
                            timerId = null;
                        }, 2200);
                        copyTimers.push(timerId);
                    }

                    function markCopied() {
                        btn.classList.add('is-copied');
                        btn.textContent = dict.copiedLabel;
                        if (feedback) { feedback.textContent = dict.copiedFeedback; }
                        scheduleRestore();
                    }

                    function markFallback() {
                        btn.textContent = dict.copyFallbackBtn;
                        if (feedback) { feedback.textContent = dict.copyFallback; }
                        scheduleRestore();
                    }

                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(email).then(markCopied, markFallback);
                    } else {
                        markFallback();
                    }
                });
            })(buttons[i]);
        }
    }

    /* Subtle scroll reveal */
    function initReveal() {
        if (!('IntersectionObserver' in window)) { return; }
        var targets = document.querySelectorAll('.pillar-card, .timeline-card, .card, .skill-group');
        var observer = new IntersectionObserver(function (entries) {
            for (var i = 0; i < entries.length; i++) {
                if (entries[i].isIntersecting) {
                    entries[i].target.classList.add('is-visible');
                    observer.unobserve(entries[i].target);
                }
            }
        }, { threshold: 0.08 });

        for (var j = 0; j < targets.length; j++) {
            targets[j].classList.add('reveal');
            observer.observe(targets[j]);
        }
    }

    initTheme();
    initLanguage();
    initNavigation();
    initFilters();
    initCopyEmail();
    initReveal();
})();
