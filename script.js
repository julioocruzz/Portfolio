/**
 * Portfolio GIS - Julio Cruz
 * Interactividad, Tema Claro/Oscuro y Globo Earth View (MapLibre GL JS v5)
 *
 * CÓMO AÑADIR O EDITAR PROYECTOS Y SALIDAS CARTOGRÁFICAS:
 * - Edita el array PROJECTS_MAP_DATA justo debajo.
 * - type: 'proyecto'    -> Abre el modal completo con toda la ficha técnica (modalId).
 * - type: 'cartografia' -> Abre el pop-up minimalista (solo imagen del mapa + breve descripción).
 * - coords: [longitud, latitud] (orden estándar GeoJSON / MapLibre).
 */

const PROJECTS_MAP_DATA = [
    // =========================================================================
    // PROYECTOS (6) — Mantienen toda la información técnica del portfolio
    // =========================================================================
    {
        id: 'idom',
        type: 'proyecto',
        title: 'Masterplan Territorial en Al Ahsa',
        place: 'Al Ahsa, Arabia Saudita',
        context: 'IDOM | Planificación Urbana',
        coords: [49.5861, 25.3833],
        zoom: 7.5,
        thumb: 'assets/project_idom.png',
        modalId: 'modal-idom'
    },
    {
        id: 'webgis',
        type: 'proyecto',
        title: 'Plataforma Web GIS Vías Verdes',
        place: 'Ojos Negros, Teruel · España',
        context: 'Fundación de Ferrocarriles Españoles',
        coords: [-1.1069, 40.3456],
        zoom: 8.2,
        thumb: 'assets/project_webgis.png',
        modalId: 'modal-webgis'
    },
    {
        id: 'boundaries',
        type: 'proyecto',
        title: 'Límites Administrativos Europeos',
        place: 'Bruselas, Bélgica',
        context: 'GeoPostcodes | Data Analysis',
        coords: [4.3517, 50.8503],
        zoom: 5.8,
        thumb: 'assets/project_boundaries.png',
        modalId: 'modal-boundaries'
    },
    {
        id: 'spatial',
        type: 'proyecto',
        title: 'Análisis Espaciales e Informes',
        place: "Delta de l'Ebre, Tarragona · España",
        context: 'FFE | Accesibilidad y Población',
        coords: [0.6134, 40.7429],
        zoom: 9.2,
        thumb: 'assets/project_spatial.png',
        modalId: 'modal-spatial'
    },
    {
        id: 'coastal',
        type: 'proyecto',
        title: 'Gestión Litoral y Análisis Urbano',
        place: 'Las Canteras, Las Palmas de GC',
        context: 'Ayuntamiento de Las Palmas de GC',
        coords: [-15.4368, 28.1380],
        zoom: 11.2,
        thumb: 'assets/project_coastal.png',
        modalId: 'modal-coastal'
    },
    {
        id: 'climate',
        type: 'proyecto',
        title: 'Análisis Climático Detallado',
        place: 'Gran Canaria, Islas Canarias',
        context: 'Instituto Oceanográfico de Canarias',
        coords: [-15.5919, 27.9586],
        zoom: 9.5,
        thumb: 'assets/project_climate.png',
        modalId: 'modal-climate'
    },

    // =========================================================================
    // CARTOGRAFÍA (3) — Pop-up sencillo: imagen del mapa + breve descripción
    // (Puedes añadir tus salidas cartográficas reales copiando uno de estos bloques)
    // =========================================================================
    {
        id: 'carto-madrid',
        type: 'cartografia',
        title: 'Mapa Urbano Vectorial de Madrid',
        place: 'Madrid, España',
        coords: [-3.7038, 40.4168],
        zoom: 11.0,
        image: 'assets/hero_map.png',
        thumb: 'assets/hero_map.png',
        description: 'Plano urbano minimalista del centro de Madrid generado a partir de datos vectoriales de OpenStreetMap, resaltando la trama viaria, manzanas edificadas y grandes parques.'
    },
    {
        id: 'carto-costa-3d',
        type: 'cartografia',
        title: 'Visualización 3D de Trazado Costero',
        place: 'Costa Mediterránea (Muestra)',
        coords: [2.6502, 39.5696],
        zoom: 8.8,
        image: 'assets/project_viasverdes.png',
        thumb: 'assets/project_viasverdes.png',
        description: 'Salida cartográfica de muestra en perspectiva 3D sobre imagen satelital para la representación de itinerarios y corredores litorales.'
    },
    {
        id: 'carto-masterplan',
        type: 'cartografia',
        title: 'Plano Temático de Zonificación Urbana',
        place: 'Ordenación de Distrito (Muestra)',
        coords: [-2.9350, 43.2630],
        zoom: 8.5,
        image: 'assets/project_masterplan.png',
        thumb: 'assets/project_masterplan.png',
        description: 'Ejemplo de maquetación cartográfica de un masterplan urbano con zonificación de usos, red peatonal, zonas verdes, leyenda técnica y escala gráfica.'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavigation();
    initScrollEffects();
    initContactHelpers();
    initProjectsGlobe();
});

/* =====================================================================
   Theme Toggle (Light "Paper Atlas" / Dark "Orbital Earth")
   ===================================================================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggle.querySelector('i');

    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
        htmlElement.setAttribute('data-theme', 'dark');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggle.addEventListener('click', () => {
        if (htmlElement.hasAttribute('data-theme')) {
            htmlElement.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeIcon.classList.replace('fa-sun', 'fa-moon');
        } else {
            htmlElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeIcon.classList.replace('fa-moon', 'fa-sun');
        }
    });
}

/* =====================================================================
   Navigation & Active Link Highlight
   ===================================================================== */
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const navbar = document.getElementById('navbar');

    hamburger.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('active');
        hamburger.setAttribute('aria-expanded', String(isOpen));
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars', !isOpen);
        icon.classList.toggle('fa-times', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
            const icon = hamburger.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    const sections = document.querySelectorAll('section[id]');
    const navItems = document.querySelectorAll('.nav-links a:not(.nav-cta)');
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navItems.forEach(a => {
                    a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { rootMargin: '-40% 0px -50% 0px' });

    sections.forEach(sec => sectionObserver.observe(sec));
}

/* =====================================================================
   Scroll Progress Bar & Reveal Animations
   ===================================================================== */
function initScrollEffects() {
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
        progressBar.style.width = `${pct}%`;
    }, { passive: true });

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
}

/* =====================================================================
   Contact Helpers (Copy Email + Secondary Service Link Prefill)
   ===================================================================== */
function initContactHelpers() {
    const copyBtn = document.getElementById('copy-email-btn');
    const toast = document.getElementById('toast');
    let toastTimer = null;

    const showToast = (msg) => {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    };

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const email = 'juliocruzalvarez2000@gmail.com';
            try {
                await navigator.clipboard.writeText(email);
                showToast('Correo copiado al portapapeles');
            } catch {
                showToast(email);
            }
        });
    }

    document.querySelectorAll('.service-link[data-service]').forEach(link => {
        link.addEventListener('click', () => {
            const serviceName = link.getAttribute('data-service');
            const subtitle = document.getElementById('contact-subtitle');
            const emailLink = document.getElementById('contact-email-link');
            const waLink = document.getElementById('whatsapp-link');

            if (subtitle) {
                subtitle.textContent = `Consulta sobre «${serviceName}». Cuéntame brevemente la zona de estudio y el objetivo para responderte.`;
            }
            if (emailLink) {
                emailLink.href = `mailto:juliocruzalvarez2000@gmail.com?subject=${encodeURIComponent('Consulta: ' + serviceName)}`;
            }
            if (waLink) {
                waLink.href = `https://api.whatsapp.com/send?phone=34645382308&text=${encodeURIComponent('Hola Julio, me interesa información sobre: ' + serviceName + '.')}`;
            }
            showToast(`Consulta enfocada en: ${serviceName}`);
        });
    });
}

/* =====================================================================
   Projects & Cartography 3D Globe (Orthophoto Only)
   - Restored styled HTML pin markers (.map-pin) with icon & pulsing halo
   - Exact spherical horizon occlusion so markers vanish cleanly behind Earth
   - Subtle orbital arrival rotation + gentle sway keeping all points visible
   ===================================================================== */
function initProjectsGlobe() {
    const locationList = document.getElementById('location-list');
    const sidebarLabel = document.getElementById('sidebar-label');
    const coordsText = document.getElementById('coords-text');
    const fallbackEl = document.getElementById('map-fallback');
    const filterButtons = document.querySelectorAll('.selector-btn');
    const orbitalBtn = document.getElementById('btn-orbital-motion');
    const resetBtn = document.getElementById('btn-reset-globe');
    const fitAllBtn = document.getElementById('btn-fit-all');
    const zoomInBtn = document.getElementById('btn-zoom-in');
    const zoomOutBtn = document.getElementById('btn-zoom-out');
    const projectsSection = document.getElementById('projects');

    // Dynamic counters
    document.getElementById('count-all').textContent = PROJECTS_MAP_DATA.length;
    document.getElementById('count-proyecto').textContent = PROJECTS_MAP_DATA.filter(d => d.type === 'proyecto').length;
    document.getElementById('count-cartografia').textContent = PROJECTS_MAP_DATA.filter(d => d.type === 'cartografia').length;

    let currentFilter = 'all';
    let activeItemId = null;
    let map = null;
    let markers = [];
    let pendingPopupItem = null;
    let popupFallbackTimer = null;

    // Gentle orbital motion state
    let orbitalEnabled = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let userInteracting = false;
    let hasPlayedArrival = false;
    let swayRafId = null;
    let swayStartTime = null;

    // Base framing keeping Canary Islands <-> Spain <-> Brussels <-> Al Ahsa on the front side
    const BASE_CENTER = [11, 36.5];
    const BASE_ZOOM = 2.22;
    const ARRIVAL_CENTER = [-14, 31];
    const ARRIVAL_ZOOM = 1.9;
    const globeStage = document.querySelector('.globe-stage');

    const updateZoomFrameMode = () => {
        if (!map || !globeStage) return;
        globeStage.classList.toggle('is-zoomed', map.getZoom() > 4.2);
    };

    const getFilteredItems = () => {
        if (currentFilter === 'all') return PROJECTS_MAP_DATA;
        return PROJECTS_MAP_DATA.filter(item => item.type === currentFilter);
    };

    // Convert [lng, lat] to unit 3D vector on sphere for exact horizon occlusion
    const toUnitVector = (lng, lat) => {
        const rad = Math.PI / 180;
        const phi = lat * rad;
        const lam = lng * rad;
        const cosPhi = Math.cos(phi);
        return [
            cosPhi * Math.cos(lam),
            cosPhi * Math.sin(lam),
            Math.sin(phi)
        ];
    };

    // Hide/fade markers gracefully as they rotate behind the curved limb of Earth
    const updateMarkerOcclusion = () => {
        if (!map || markers.length === 0) return;
        const zoom = map.getZoom();
        const center = map.getCenter();
        const camVec = toUnitVector(center.lng, center.lat);

        // At closer zoom (>5.2), everything in view is safely on the front hemisphere
        if (zoom > 5.2) {
            markers.forEach(({ wrapEl, innerEl }) => {
                wrapEl.classList.remove('is-occluded');
                innerEl.style.opacity = '1';
                innerEl.style.visibility = 'visible';
            });
            return;
        }

        markers.forEach(({ coords, wrapEl, innerEl }) => {
            const ptVec = toUnitVector(coords[0], coords[1]);
            const dot = ptVec[0] * camVec[0] + ptVec[1] * camVec[1] + ptVec[2] * camVec[2];

            // Smooth fade window right before the mathematical horizon (dot: 0.24 -> 0.08)
            if (dot <= 0.08) {
                wrapEl.classList.add('is-occluded');
                innerEl.style.opacity = '0';
                innerEl.style.visibility = 'hidden';
            } else {
                wrapEl.classList.remove('is-occluded');
                innerEl.style.visibility = 'visible';
                const alpha = dot >= 0.26 ? 1 : (dot - 0.08) / (0.26 - 0.08);
                innerEl.style.opacity = alpha.toFixed(2);
            }
        });
    };

    // Orbital sway animation (keeps all Europe/Canaries/Al Ahsa points visible while giving subtle life)
    const stopOrbitalMotion = () => {
        orbitalEnabled = false;
        if (orbitalBtn) orbitalBtn.classList.remove('active');
        if (swayRafId) {
            cancelAnimationFrame(swayRafId);
            swayRafId = null;
        }
    };

    const runSwayFrame = (timestamp) => {
        if (!map || !orbitalEnabled || userInteracting) {
            swayRafId = null;
            return;
        }
        if (map.getZoom() > 3.6) {
            swayRafId = null;
            return;
        }
        if (swayStartTime === null) swayStartTime = timestamp;
        const elapsed = (timestamp - swayStartTime) / 1000;

        // Smooth slow figure-drift: ±11° longitude, ±2.5° latitude around the focal region
        const lng = BASE_CENTER[0] + Math.sin(elapsed * 0.28) * 11;
        const lat = BASE_CENTER[1] + Math.sin(elapsed * 0.19) * 2.5;
        map.jumpTo({ center: [lng, lat] });

        swayRafId = requestAnimationFrame(runSwayFrame);
    };

    const startOrbitalSway = () => {
        if (!map || !orbitalEnabled || userInteracting) return;
        if (swayRafId) cancelAnimationFrame(swayRafId);
        swayStartTime = null;
        swayRafId = requestAnimationFrame(runSwayFrame);
    };

    const renderSidebar = () => {
        const filtered = getFilteredItems();
        const labelMap = {
            all: 'CAPA ACTIVA · TODOS',
            proyecto: 'CAPA ACTIVA · PROYECTOS',
            cartografia: 'CAPA ACTIVA · CARTOGRAFÍA'
        };
        sidebarLabel.textContent = labelMap[currentFilter];
        locationList.innerHTML = '';

        filtered.forEach(item => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `loc-item is-${item.type}${item.id === activeItemId ? ' active' : ''}`;
            btn.dataset.id = item.id;

            const typeLabel = item.type === 'proyecto' ? 'Proyecto' : 'Cartografía';
            const typeIcon = item.type === 'proyecto' ? 'fa-layer-group' : 'fa-map';

            btn.innerHTML = `
                <img src="${item.thumb}" alt="${item.title}" class="loc-thumb" loading="lazy">
                <div class="loc-meta">
                    <span class="loc-type ${item.type}"><i class="fas ${typeIcon}" aria-hidden="true"></i> ${typeLabel}</span>
                    <div class="loc-title">${item.title}</div>
                    <div class="loc-place">${item.place}</div>
                </div>
                <i class="fas fa-chevron-right loc-arrow" aria-hidden="true"></i>
            `;

            btn.addEventListener('click', () => focusAndOpenItem(item));
            locationList.appendChild(btn);
        });
    };

    const renderMarkers = () => {
        markers.forEach(({ marker }) => marker.remove());
        markers = [];
        if (!map) return;

        const filtered = getFilteredItems();
        filtered.forEach(item => {
            // Outer wrapper is controlled exclusively by MapLibre positioning
            const wrapEl = document.createElement('div');
            wrapEl.className = `map-pin-wrap${item.id === activeItemId ? ' is-active' : ''}`;
            wrapEl.setAttribute('role', 'button');
            wrapEl.setAttribute('tabindex', '0');
            wrapEl.setAttribute('aria-label', `${item.type === 'proyecto' ? 'Proyecto' : 'Cartografía'}: ${item.title}`);

            // Inner badge carries the exact visual style & opacity occlusion without fighting MapLibre's transform
            const innerEl = document.createElement('div');
            innerEl.className = `map-pin pin-${item.type}`;

            const iconClass = item.type === 'proyecto' ? 'fa-layer-group' : 'fa-map';
            const tagText = item.type === 'proyecto' ? 'Proyecto' : 'Mapa';

            innerEl.innerHTML = `
                <i class="fas ${iconClass}" aria-hidden="true"></i>
                <div class="pin-tooltip">
                    <span class="tt-tag">${tagText}</span>
                    <span>${item.title}</span>
                </div>
            `;

            wrapEl.appendChild(innerEl);

            wrapEl.addEventListener('click', (e) => {
                e.stopPropagation();
                if (wrapEl.classList.contains('is-occluded')) return;
                focusAndOpenItem(item);
            });

            wrapEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (wrapEl.classList.contains('is-occluded')) return;
                    focusAndOpenItem(item);
                }
            });

            const marker = new maplibregl.Marker({ element: wrapEl, anchor: 'center' })
                .setLngLat(item.coords)
                .addTo(map);

            markers.push({ id: item.id, coords: item.coords, wrapEl, innerEl, marker });
        });

        updateMarkerOcclusion();
    };

    const formatCoords = (lng, lat, zoom) => {
        const latDir = lat >= 0 ? 'N' : 'S';
        const lngDir = lng >= 0 ? 'E' : 'W';
        return `${Math.abs(lat).toFixed(2)}° ${latDir}, ${Math.abs(lng).toFixed(2)}° ${lngDir} · Z ${zoom.toFixed(1)}`;
    };

    const openItemPopup = (item) => {
        if (item.type === 'proyecto') {
            openModal(item.modalId);
        } else {
            openCartografiaModal(item);
        }
    };

    const setActiveHighlight = (id) => {
        activeItemId = id;
        document.querySelectorAll('.loc-item').forEach(el => {
            el.classList.toggle('active', el.dataset.id === id);
        });
        markers.forEach(({ id: markerId, wrapEl }) => {
            wrapEl.classList.toggle('is-active', markerId === id);
        });
    };

    const focusAndOpenItem = (item) => {
        setActiveHighlight(item.id);
        stopOrbitalMotion();

        if (!map) {
            openItemPopup(item);
            return;
        }

        clearTimeout(popupFallbackTimer);
        pendingPopupItem = item;

        map.flyTo({
            center: item.coords,
            zoom: item.zoom || 7.5,
            pitch: 14,
            speed: 1.25,
            curve: 1.35,
            essential: true
        });

        popupFallbackTimer = setTimeout(() => {
            if (pendingPopupItem && pendingPopupItem.id === item.id) {
                const toOpen = pendingPopupItem;
                pendingPopupItem = null;
                openItemPopup(toOpen);
            }
        }, 900);
    };

    const fitToItems = (items) => {
        if (!map || items.length === 0) return;
        stopOrbitalMotion();
        if (items.length === 1) {
            map.flyTo({ center: items[0].coords, zoom: items[0].zoom || 6, pitch: 0, speed: 1.1 });
            return;
        }
        const bounds = new maplibregl.LngLatBounds();
        items.forEach(item => bounds.extend(item.coords));
        map.fitBounds(bounds, {
            padding: { top: 85, bottom: 85, left: 75, right: 75 },
            maxZoom: 6.2,
            duration: 1100
        });
    };

    // Always render sidebar first so UI works even offline
    renderSidebar();

    // Filter selector buttons
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterButtons.forEach(b => {
                const isActive = b === btn;
                b.classList.toggle('active', isActive);
                b.setAttribute('aria-selected', String(isActive));
            });
            renderSidebar();
            renderMarkers();

            if (currentFilter === 'all') {
                stopOrbitalMotion();
                map && map.flyTo({ center: BASE_CENTER, zoom: BASE_ZOOM, pitch: 0, bearing: 0, speed: 1.1 });
            } else {
                fitToItems(getFilteredItems());
            }
        });
    });

    if (typeof window.maplibregl === 'undefined') {
        fallbackEl.hidden = false;
        return;
    }

    try {
        map = new maplibregl.Map({
            container: 'earth-map',
            center: orbitalEnabled ? ARRIVAL_CENTER : BASE_CENTER,
            zoom: orbitalEnabled ? ARRIVAL_ZOOM : BASE_ZOOM,
            minZoom: 1.5,
            maxZoom: 16,
            pitch: 0,
            antialias: true,
            attributionControl: { compact: true },
            style: {
                version: 8,
                projection: { type: 'globe' },
                sky: {
                    'atmosphere-blend': [
                        'interpolate',
                        ['linear'],
                        ['zoom'],
                        0, 1,
                        5, 1,
                        7, 0
                    ]
                },
                sources: {
                    orthophoto: {
                        type: 'raster',
                        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
                        tileSize: 256,
                        attribution: 'Ortofoto &copy; Esri'
                    },
                    labels: {
                        type: 'raster',
                        tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
                        tileSize: 256
                    }
                },
                layers: [
                    {
                        id: 'layer-orthophoto',
                        type: 'raster',
                        source: 'orthophoto'
                    },
                    {
                        id: 'layer-labels',
                        type: 'raster',
                        source: 'labels',
                        paint: { 'raster-opacity': 0.7 }
                    }
                ]
            }
        });
    } catch {
        fallbackEl.hidden = false;
        return;
    }

    if (!orbitalEnabled && orbitalBtn) {
        orbitalBtn.classList.remove('active');
    }

    const playArrivalAndSway = () => {
        if (!map || hasPlayedArrival || !orbitalEnabled) return;
        hasPlayedArrival = true;
        map.flyTo({
            center: BASE_CENTER,
            zoom: BASE_ZOOM,
            pitch: 0,
            bearing: 0,
            duration: 2100,
            essential: true
        });
        map.once('moveend', () => {
            if (orbitalEnabled && !userInteracting && !pendingPopupItem) {
                startOrbitalSway();
            }
        });
    };

    map.on('style.load', () => {
        try {
            map.setProjection({ type: 'globe' });
            map.setSky({
                'atmosphere-blend': ['interpolate', ['linear'], ['zoom'], 0, 1, 5, 1, 7, 0]
            });
        } catch {
            // Silently fallback if older GPU doesn't support globe projection
        }

        renderMarkers();
        updateZoomFrameMode();
        const startC = map.getCenter();
        coordsText.textContent = formatCoords(startC.lng, startC.lat, map.getZoom());

        // Trigger smooth arrival rotation when user scrolls into the Projects section
        if (projectsSection && 'IntersectionObserver' in window) {
            const viewObs = new IntersectionObserver((entries, obs) => {
                if (entries.some(e => e.isIntersecting)) {
                    playArrivalAndSway();
                    obs.disconnect();
                }
            }, { threshold: 0.2 });
            viewObs.observe(projectsSection);
        } else {
            playArrivalAndSway();
        }
    });

    // Update live coordinates HUD, zoom blend mode, and horizon occlusion continuously
    map.on('move', () => {
        const c = map.getCenter();
        coordsText.textContent = formatCoords(c.lng, c.lat, map.getZoom());
        updateZoomFrameMode();
        updateMarkerOcclusion();
    });

    map.on('resize', updateMarkerOcclusion);

    // Open popup cleanly after flyTo finishes
    map.on('moveend', () => {
        updateMarkerOcclusion();
        if (pendingPopupItem) {
            clearTimeout(popupFallbackTimer);
            const toOpen = pendingPopupItem;
            pendingPopupItem = null;
            openItemPopup(toOpen);
        }
    });

    // Stop gentle orbital motion immediately when user takes control
    map.on('mousedown', () => { userInteracting = true; stopOrbitalMotion(); });
    map.on('touchstart', () => { userInteracting = true; stopOrbitalMotion(); });
    map.on('mouseup', () => { userInteracting = false; });
    map.on('touchend', () => { userInteracting = false; });
    map.on('wheel', () => { stopOrbitalMotion(); });

    // Orbital Motion Toggle Button
    if (orbitalBtn) {
        orbitalBtn.addEventListener('click', () => {
            if (orbitalEnabled) {
                stopOrbitalMotion();
            } else {
                orbitalEnabled = true;
                userInteracting = false;
                orbitalBtn.classList.add('active');
                if (map.getZoom() > 3.6) {
                    map.flyTo({ center: BASE_CENTER, zoom: BASE_ZOOM, pitch: 0, bearing: 0, duration: 1100 });
                    map.once('moveend', startOrbitalSway);
                } else {
                    startOrbitalSway();
                }
            }
        });
    }

    // Globe Controls
    resetBtn.addEventListener('click', () => {
        setActiveHighlight(null);
        stopOrbitalMotion();
        map.flyTo({ center: BASE_CENTER, zoom: BASE_ZOOM, pitch: 0, bearing: 0, speed: 1.15 });
    });

    fitAllBtn.addEventListener('click', () => {
        fitToItems(getFilteredItems());
    });

    zoomInBtn.addEventListener('click', () => {
        stopOrbitalMotion();
        map.zoomIn({ duration: 300 });
    });

    zoomOutBtn.addEventListener('click', () => {
        stopOrbitalMotion();
        map.zoomOut({ duration: 300 });
    });

    // Track fatal source errors only for primary orthophoto layer
    let orthoErrors = 0;
    map.on('error', (e) => {
        if (e && e.sourceId === 'orthophoto') {
            orthoErrors += 1;
            if (orthoErrors >= 6 && !map.isSourceLoaded('orthophoto')) {
                fallbackEl.hidden = false;
            }
        }
    });
}

/* =====================================================================
   Modal Functions (Global Scope)
   ===================================================================== */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }
}

// Minimal popup specifically for Salidas Cartográficas (Image + Brief Description)
function openCartografiaModal(item) {
    const img = document.getElementById('carto-modal-img');
    const title = document.getElementById('carto-modal-title');
    const desc = document.getElementById('carto-modal-desc');
    const meta = document.getElementById('carto-modal-meta');
    const fullLink = document.getElementById('carto-open-full');

    img.src = item.image;
    img.alt = item.title;
    title.textContent = item.title;
    desc.textContent = item.description;
    meta.innerHTML = `<i class="fas fa-map" aria-hidden="true"></i> Cartografía · ${item.place}`;
    fullLink.href = item.image;

    openModal('modal-cartografia');
}

window.addEventListener('click', (event) => {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
        document.body.style.overflow = '';
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        const activeModal = document.querySelector('.modal.show');
        if (activeModal) {
            activeModal.classList.remove('show');
            document.body.style.overflow = '';
        }
    }
});
