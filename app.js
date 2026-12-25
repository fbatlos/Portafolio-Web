(function () {
    'use strict';

    var TRANSLATIONS = {
        es: {
            docTitle: 'Francisco José Batista de los Santos | Desarrollador Backend Junior',
            skip: 'Saltar al contenido',
            'nav.homeAria': 'Inicio',
            'nav.menuAria': 'Principal',
            'nav.home': 'Inicio',
            'nav.cases': 'Casos de estudio',
            'nav.projects': 'Proyectos',
            'nav.stack': 'Stack',
            'nav.journey': 'Trayectoria',
            'nav.contact': 'Contacto',
            'hero.badge': 'Disponible para Backend Junior · Java / Kotlin / C#',
            'hero.eyebrow': 'Desarrollador backend junior · DAM',
            'hero.lead': 'Diseño APIs REST seguras con Spring Boot y Kotlin: autenticación JWT, pagos con Stripe, pruebas automatizadas y despliegue con Docker.',
            'hero.ctaCases': 'Ver casos de estudio',
            'hero.ctaCv': 'Descargar CV',
            'hero.ctaContact': 'Contactar',
            'hero.socialAria': 'Redes',
            'hero.emailAria': 'Enviar correo',
            'hero.photoAlt': 'Foto de Francisco José Batista de los Santos',
            'hero.avatarRole': 'Backend · Cádiz, España',
            'hero.codeNote': 'Ejemplo ilustrativo basado en mi API de librería.',
            'proof.aria': 'Datos clave',
            'proof.tests': 'tests automáticos (JUnit 5 + Mockito) en la API',
            'proof.repos': 'repositorios públicos en GitHub',
            'proof.stacks': 'áreas: backend, multiplataforma e IA',
            'proof.security': 'autenticación y pagos con Stripe',
            'cases.title': 'Casos de estudio',
            'cases.intro': 'Tres proyectos explicados: el problema, las decisiones técnicas y lo que aprendí.',
            'cases.problem': 'Problema',
            'cases.decisions': 'Decisiones',
            'cases.result': 'Resultado',
            'cases.learned': 'Aprendí',
            'cases.code': 'Ver código',
            'cases.swagger': 'Documentación de la API',
            'cases.c1Tag': 'Backend · TFG',
            'cases.c1Title': 'LeafRead API · librería online',
            'cases.c1Problem': 'Un backend completo para vender libros: usuarios con roles, catálogo con stock, carrito, pago real con Stripe, valoraciones y soporte.',
            'cases.c1D0': 'Kotlin sobre la JVM (Java 17), con librerías del ecosistema Java: Spring Boot, Spring Security y el SDK de Stripe.',
            'cases.c1D1': 'JWT firmado con claves RSA y Spring Security como Resource Server.',
            'cases.c1D2': 'Capas controller, service y repository, con manejador global de errores.',
            'cases.c1D3': 'Reglas de negocio explícitas: solo valora quien compró el libro, una vez por libro.',
            'cases.c1D4': 'Docker y despliegue en Render (plan gratuito: la primera petición puede tardar).',
            'cases.c1Result': '68 tests con JUnit 5 y Mockito y documentación interactiva con Swagger.',
            'cases.c2Tag': 'Multiplataforma · TFG',
            'cases.c2Title': 'LeafRead · app Android y escritorio',
            'cases.c2Problem': 'Ofrecer la misma tienda en Android y en escritorio sin duplicar el código.',
            'cases.c2D1': 'Compose Multiplatform con MVVM y ViewModels compartidos en commonMain.',
            'cases.c2D2': 'Ktor Client con kotlinx.serialization y autenticación JWT contra mi propia API.',
            'cases.c2D3': 'expect/actual para lo específico de cada plataforma, que mantiene casi toda la app compartida.',
            'cases.c2D4': 'Diseño propio adaptable, con modo claro y oscuro, y 28 tests sobre la lógica compartida.',
            'cases.c2Shot': 'Las mismas pantallas en escritorio y en tamaño móvil.',
            'cases.c2Result': 'A decidir qué se comparte y qué va por plataforma, y a convivir con un backend en plan gratuito.',
            'cases.c3Tag': 'Backend · IA',
            'cases.c3Title': 'Motor de IA con Spring AI y Gemini',
            'cases.c3Problem': 'Procesar texto y audio con un modelo de IA sin bloquear al cliente durante tareas largas.',
            'cases.c3D1': 'Corrutinas de Kotlin (Dispatchers.IO) y respuesta 202 Accepted inmediata.',
            'cases.c3D2': 'Ciclo de vida de cada tarea persistido: PENDING, PROCESSING, COMPLETED, FAILED.',
            'cases.c3D3': 'Gemini multimodal: el audio se procesa directamente, sin motor de voz a texto externo.',
            'cases.c3D4': 'Control de temperatura y de tokens de salida para respuestas concisas.',
            'cases.c3Result': 'API reactiva y documentada con Swagger, lista para ejecutar en local con tu propia clave.',
            'projects.title': 'Más proyectos',
            'projects.p4Title': 'Launch Kit from Repo · CLI',
            'projects.p4Desc': 'Herramienta CLI local en TypeScript que transforma un repositorio en assets de lanzamiento: imagen Open Graph, galería y borradores para Show HN, Reddit y Product Hunt. Sin servidor ni claves.',
            'projects.p5Title': 'Cofrelandia · Juego 3D Interactivo',
            'projects.p5Desc': 'Pueblo de Cofres: experiencia 3D en JavaScript impulsada en tiempo real por comandos y comentarios en directos de TikTok.',
            'projects.p6Title': 'Telegram Inline AI Bot',
            'projects.p6Desc': 'Bot de Telegram en TypeScript con consultas inline asistidas por inteligencia artificial desde cualquier chat.',
            'projects.viewRepo': 'Ver código en GitHub',
            'projects.viewAll': 'Ver todos mis repositorios en GitHub',
            'skills.title': 'Stack',
            'skills.g1': 'Backend',
            'skills.g2': 'Datos',
            'skills.g3': 'Calidad y APIs',
            'skills.g4': 'Multiplataforma y web',
            'skills.g5': 'Herramientas y despliegue',
            'journey.title': 'Trayectoria',
            'journey.about': 'Desarrollador backend junior (DAM) y estudiante de Ingeniería Informática en la Universidad de Huelva. Busco incorporarme a un equipo backend (Java, Kotlin o C#) donde aportar APIs REST seguras y buenas prácticas, y seguir creciendo.',
            'journey.item1Tag': 'Formación universitaria',
            'journey.item1Date': 'En curso',
            'journey.item1Title': 'Grado en Ingeniería Informática',
            'journey.item1Org': 'Universidad de Huelva (UHU)',
            'journey.item1Desc': 'Arquitectura de computadores, algorítmica, ingeniería del software y sistemas distribuidos.',
            'journey.item2Tag': 'Prácticas profesionales',
            'journey.item2Date': 'Abr – Jun 2025',
            'journey.item2Title': 'Prácticas en Desarrollo de Software · Robótica',
            'journey.item2Org': 'Universidad de Cádiz · Departamento de Robótica',
            'journey.item2Desc': 'Scripts en Python para el control de robots y dispositivos embebidos, trabajo con Git en equipo y documentación de los módulos para futuros estudiantes.',
            'journey.item3Tag': 'Ciclo superior',
            'journey.item3Date': '2023 – 2025',
            'journey.item3Title': 'Desarrollo de Aplicaciones Multiplataforma',
            'journey.item3Org': 'Proyecto final (TFG): librería online full-stack',
            'journey.item3Desc': 'Backend en Kotlin, Spring Boot 3, MongoDB y Stripe, y cliente Android y escritorio en Kotlin Multiplatform.',
            'journey.cv': 'Descargar CV en PDF',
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
            'nav.cases': 'Case studies',
            'nav.projects': 'Projects',
            'nav.stack': 'Stack',
            'nav.journey': 'Experience',
            'nav.contact': 'Contact',
            'hero.badge': 'Open to Junior Backend roles · Java / Kotlin / C#',
            'hero.eyebrow': 'Junior Backend Developer · DAM',
            'hero.lead': 'I design secure REST APIs with Spring Boot and Kotlin: JWT authentication, Stripe payments, automated tests and Docker deployment.',
            'hero.ctaCases': 'View case studies',
            'hero.ctaCv': 'Download CV',
            'hero.ctaContact': 'Get in touch',
            'hero.socialAria': 'Social links',
            'hero.emailAria': 'Send email',
            'hero.photoAlt': 'Portrait of Francisco José Batista de los Santos',
            'hero.avatarRole': 'Backend · Cádiz, Spain',
            'hero.codeNote': 'Illustrative example based on my bookstore API.',
            'proof.aria': 'Key facts',
            'proof.tests': 'automated tests (JUnit 5 + Mockito) in the API',
            'proof.repos': 'public repositories on GitHub',
            'proof.stacks': 'areas: backend, cross-platform and AI',
            'proof.security': 'authentication and Stripe payments',
            'cases.title': 'Case studies',
            'cases.intro': 'Three projects explained: the problem, the technical decisions and what I learned.',
            'cases.problem': 'Problem',
            'cases.decisions': 'Decisions',
            'cases.result': 'Outcome',
            'cases.learned': 'What I learned',
            'cases.code': 'View code',
            'cases.swagger': 'API documentation',
            'cases.c1Tag': 'Backend · Capstone',
            'cases.c1Title': 'LeafRead API · online bookstore',
            'cases.c1Problem': 'A complete backend to sell books: role-based users, catalog with stock, cart, real Stripe payments, reviews and support.',
            'cases.c1D0': 'Kotlin on the JVM (Java 17), using Java ecosystem libraries: Spring Boot, Spring Security and the Stripe SDK.',
            'cases.c1D1': 'JWT signed with RSA keys and Spring Security as a Resource Server.',
            'cases.c1D2': 'Controller, service and repository layers with a global error handler.',
            'cases.c1D3': 'Explicit business rules: only buyers can review a book, once per book.',
            'cases.c1D4': 'Docker and deployment on Render (free tier: the first request may be slow).',
            'cases.c1Result': '68 tests with JUnit 5 and Mockito, and interactive Swagger documentation.',
            'cases.c2Tag': 'Cross-platform · Capstone',
            'cases.c2Title': 'LeafRead · Android and desktop app',
            'cases.c2Problem': 'Offer the same store on Android and desktop without duplicating code.',
            'cases.c2D1': 'Compose Multiplatform with MVVM and shared ViewModels in commonMain.',
            'cases.c2D2': 'Ktor Client with kotlinx.serialization and JWT authentication against my own API.',
            'cases.c2D3': 'expect/actual for platform-specific parts, keeping almost the whole app shared.',
            'cases.c2D4': 'Custom responsive design with light and dark modes, and 28 tests on the shared logic.',
            'cases.c2Shot': 'The same screens on desktop and at phone size.',
            'cases.c2Result': 'How to decide what to share versus what stays per platform, and how to live with a free-tier backend.',
            'cases.c3Tag': 'Backend · AI',
            'cases.c3Title': 'AI engine with Spring AI and Gemini',
            'cases.c3Problem': 'Process text and audio with an AI model without blocking the client during long tasks.',
            'cases.c3D1': 'Kotlin coroutines (Dispatchers.IO) and an immediate 202 Accepted response.',
            'cases.c3D2': 'Persisted task lifecycle: PENDING, PROCESSING, COMPLETED, FAILED.',
            'cases.c3D3': 'Multimodal Gemini: audio is processed directly, with no external speech-to-text engine.',
            'cases.c3D4': 'Temperature and output-token limits for concise answers.',
            'cases.c3Result': 'A reactive API documented with Swagger, ready to run locally with your own key.',
            'projects.title': 'More projects',
            'projects.p4Title': 'Launch Kit from Repo · CLI',
            'projects.p4Desc': 'Local TypeScript CLI that turns a repository into launch assets: Open Graph image, gallery, and Show HN, Reddit and Product Hunt drafts. No server, no keys.',
            'projects.p5Title': 'Cofrelandia · Interactive 3D Game',
            'projects.p5Desc': 'Chest Village: a 3D JavaScript web experience driven in real time by TikTok Live viewer comments and commands.',
            'projects.p6Title': 'Telegram Inline AI Bot',
            'projects.p6Desc': 'TypeScript Telegram bot with inline AI-assisted queries from any chat.',
            'projects.viewRepo': 'View code on GitHub',
            'projects.viewAll': 'View all repositories on GitHub',
            'skills.title': 'Stack',
            'skills.g1': 'Backend',
            'skills.g2': 'Data',
            'skills.g3': 'Quality & APIs',
            'skills.g4': 'Cross-platform & web',
            'skills.g5': 'Tooling & deployment',
            'journey.title': 'Experience',
            'journey.about': 'Junior Backend Developer (DAM) and Computer Science undergraduate at the University of Huelva. I am looking to join a backend team (Java, Kotlin or C#) where I can contribute secure REST APIs and good practices while I keep growing.',
            'journey.item1Tag': 'University degree',
            'journey.item1Date': 'In progress',
            'journey.item1Title': 'B.Sc. in Computer Engineering',
            'journey.item1Org': 'University of Huelva (UHU)',
            'journey.item1Desc': 'Computer architecture, algorithms, software engineering and distributed systems.',
            'journey.item2Tag': 'Internship',
            'journey.item2Date': 'Apr – Jun 2025',
            'journey.item2Title': 'Software Development Internship · Robotics',
            'journey.item2Org': 'University of Cádiz · Robotics Department',
            'journey.item2Desc': 'Python scripts to control robots and embedded devices, teamwork with Git, and documentation of the modules for future interns.',
            'journey.item3Tag': 'Higher vocational diploma',
            'journey.item3Date': '2023 – 2025',
            'journey.item3Title': 'Cross-Platform Application Development (DAM)',
            'journey.item3Org': 'Capstone project: full-stack online bookstore',
            'journey.item3Desc': 'Backend in Kotlin, Spring Boot 3, MongoDB and Stripe, plus an Android and desktop client in Kotlin Multiplatform.',
            'journey.cv': 'Download CV (PDF)',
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
    var repoRender = null;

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
        if (repoRender) { repoRender(); }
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
        var targets = document.querySelectorAll('.case, .proof-item, .bento-tile, .timeline-card, .card');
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

    /* Live repo metadata from the public GitHub API (cached 1h, silent fallback) */
    function initRepoMeta() {
        var nodes = document.querySelectorAll('[data-repo]');
        if (!nodes.length || !window.fetch) { return; }
        var KEY = 'portfolio-repos-v1';

        var lastRepos = null;
        repoRender = function () { if (lastRepos) { render(lastRepos); } };

        function render(repos) {
            lastRepos = repos;
            var lang = currentLang === 'en' ? 'en' : 'es';
            var fmt = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'es-ES', { month: 'short', year: 'numeric' });
            for (var i = 0; i < nodes.length; i++) {
                var r = repos[nodes[i].getAttribute('data-repo')];
                if (!r) { continue; }
                nodes[i].textContent = '';
                if (r.language) {
                    var l = document.createElement('span');
                    l.textContent = r.language;
                    nodes[i].appendChild(l);
                }
                var u = document.createElement('span');
                u.textContent = (lang === 'en' ? 'Updated ' : 'Actualizado ') + fmt.format(new Date(r.pushed_at));
                nodes[i].appendChild(u);
                nodes[i].hidden = false;
            }
        }

        var cached = null;
        try { cached = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
        if (cached && Date.now() - cached.t < 3600000) {
            var savedPub = null;
            try { savedPub = localStorage.getItem('portfolio-pub'); } catch (e) {}
            var stat = document.getElementById('stat-repos');
            if (stat && savedPub) { stat.textContent = savedPub; }
            render(cached.d);
            return;
        }

        fetch('https://api.github.com/users/fbatlos/repos?per_page=100&sort=pushed', { headers: { Accept: 'application/vnd.github+json' } })
            .then(function (res) { return res.ok ? res.json() : Promise.reject(res.status); })
            .then(function (list) {
                var map = {};
                var statEl = document.getElementById('stat-repos');
                var pub = 0;
                for (var i = 0; i < list.length; i++) {
                    map[list[i].name] = { language: list[i].language, pushed_at: list[i].pushed_at };
                    if (!list[i].private && !list[i].fork) { pub++; }
                }
                if (statEl && pub > 0) { statEl.textContent = String(pub); try { localStorage.setItem('portfolio-pub', String(pub)); } catch (e) {} }
                try { localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: map })); } catch (e) {}
                render(map);
            })
            .catch(function () { /* offline or rate-limited: leave the cards as they are */ });
    }

    initTheme();
    initLanguage();
    initNavigation();
    initCopyEmail();
    initReveal();
    initRepoMeta();
})();
