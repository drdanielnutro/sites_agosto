/**
 * Service Worker Premium - Dr. Daniel Araújo Site (Masculino)
 * Cache Strategy Premium para Performance Mundial
 * Otimizado para Core Web Vitals e Experiência Offline
 * Seguindo Plano de Otimização Mobile Premium
 */

const CACHE_NAME = 'dr-daniel-masculino-v1.0.0';
const CACHE_VERSION = '1.0.0';

// Assets críticos para cache imediato
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/css/styles.css',
    '/css/mobile.css',
    '/js/main.js',
    '/js/form-validation.js',
    '/js/mobile-enhancements.js',
    // Fontes críticas
    'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Montserrat:wght@600;700;800&display=swap',
    // Imagens críticas (logo e hero)
    '/assets/img/m_logo-header.webp',
    '/assets/img/m_hero.webp'
];

// Assets para cache sob demanda
const RUNTIME_CACHE_URLS = [
    '/assets/img/',
    'https://fonts.gstatic.com/',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/'
];

// URLs que devem sempre buscar da rede
const NETWORK_ONLY_URLS = [
    '/api/',
    'https://www.googletagmanager.com/',
    'https://www.google-analytics.com/',
    'https://wa.me/'
];

// ===== INSTALL EVENT =====
self.addEventListener('install', event => {
    console.log('[SW] Installing Service Worker v' + CACHE_VERSION);
    
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('[SW] Caching static assets');
                return cache.addAll(STATIC_ASSETS);
            })
            .then(() => {
                console.log('[SW] Static assets cached successfully');
                // Força a ativação imediata do novo SW
                return self.skipWaiting();
            })
            .catch(error => {
                console.error('[SW] Failed to cache static assets:', error);
            })
    );
});

// ===== ACTIVATE EVENT =====
self.addEventListener('activate', event => {
    console.log('[SW] Activating Service Worker v' + CACHE_VERSION);
    
    event.waitUntil(
        Promise.all([
            // Limpa caches antigos
            caches.keys().then(cacheNames => {
                return Promise.all(
                    cacheNames.map(cacheName => {
                        if (cacheName !== CACHE_NAME) {
                            console.log('[SW] Deleting old cache:', cacheName);
                            return caches.delete(cacheName);
                        }
                    })
                );
            }),
            // Assume controle de todas as abas
            self.clients.claim()
        ])
    );
});

// ===== FETCH EVENT - ESTRATÉGIA PREMIUM =====
self.addEventListener('fetch', event => {
    const request = event.request;
    const url = new URL(request.url);
    
    // Ignora requests não-GET
    if (request.method !== 'GET') {
        return;
    }
    
    // Ignora requests para URLs específicas
    if (shouldIgnoreRequest(url)) {
        return;
    }
    
    // Estratégia baseada no tipo de recurso
    if (isHTMLRequest(request)) {
        event.respondWith(handleHTMLRequest(request));
    } else if (isImageRequest(request)) {
        event.respondWith(handleImageRequest(request));
    } else if (isFontRequest(request)) {
        event.respondWith(handleFontRequest(request));
    } else if (isCSSOrJSRequest(request)) {
        event.respondWith(handleCSSOrJSRequest(request));
    } else {
        event.respondWith(handleGenericRequest(request));
    }
});

// ===== ESTRATÉGIAS DE CACHE =====

// Network First para HTML (sempre conteúdo fresco)
async function handleHTMLRequest(request) {
    try {
        console.log('[SW] Network First strategy for HTML:', request.url);
        
        // Tenta buscar da rede primeiro
        const networkResponse = await fetch(request);
        
        // Se sucesso, atualiza o cache
        if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('[SW] Network failed, trying cache for HTML:', request.url);
        
        // Se falha na rede, busca do cache
        const cachedResponse = await caches.match(request);
        if (cachedResponse) {
            return cachedResponse;
        }
        
        // Fallback para página offline
        return caches.match('/index.html');
    }
}

// Cache First para imagens (performance)
async function handleImageRequest(request) {
    console.log('[SW] Cache First strategy for image:', request.url);
    
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('[SW] Failed to fetch image:', request.url);
        // Retorna imagem placeholder se disponível
        return caches.match('/assets/img/placeholder.webp') || new Response('', { status: 404 });
    }
}

// Stale While Revalidate para fontes
async function handleFontRequest(request) {
    console.log('[SW] Stale While Revalidate strategy for font:', request.url);
    
    const cachedResponse = await caches.match(request);
    
    const fetchPromise = fetch(request).then(networkResponse => {
        if (networkResponse && networkResponse.status === 200) {
            const cache = caches.open(CACHE_NAME);
            cache.then(c => c.put(request, networkResponse.clone()));
        }
        return networkResponse;
    }).catch(() => cachedResponse);
    
    return cachedResponse || fetchPromise;
}

// Cache First para CSS/JS (performance)
async function handleCSSOrJSRequest(request) {
    console.log('[SW] Cache First strategy for CSS/JS:', request.url);
    
    const cachedResponse = await caches.match(request);
    if (cachedResponse) {
        return cachedResponse;
    }
    
    try {
        const networkResponse = await fetch(request);
        
        if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkResponse.clone());
        }
        
        return networkResponse;
    } catch (error) {
        console.log('[SW] Failed to fetch CSS/JS:', request.url);
        return new Response('', { status: 404 });
    }
}

// Network First para outros recursos
async function handleGenericRequest(request) {
    try {
        const networkResponse = await fetch(request);
        return networkResponse;
    } catch (error) {
        const cachedResponse = await caches.match(request);
        return cachedResponse || new Response('', { status: 404 });
    }
}

// ===== UTILITY FUNCTIONS =====

function shouldIgnoreRequest(url) {
    // Ignora URLs específicas
    return NETWORK_ONLY_URLS.some(pattern => url.href.includes(pattern)) ||
           url.protocol === 'chrome-extension:' ||
           url.protocol === 'moz-extension:' ||
           url.href.includes('browser-sync') ||
           url.href.includes('livereload');
}

function isHTMLRequest(request) {
    return request.destination === 'document' ||
           request.headers.get('Accept')?.includes('text/html');
}

function isImageRequest(request) {
    return request.destination === 'image' ||
           /\.(jpg|jpeg|png|gif|webp|svg|ico)$/i.test(new URL(request.url).pathname);
}

function isFontRequest(request) {
    return request.destination === 'font' ||
           /\.(woff|woff2|ttf|eot)$/i.test(new URL(request.url).pathname) ||
           request.url.includes('fonts.gstatic.com');
}

function isCSSOrJSRequest(request) {
    return request.destination === 'style' ||
           request.destination === 'script' ||
           /\.(css|js)$/i.test(new URL(request.url).pathname);
}

// ===== BACKGROUND SYNC =====
self.addEventListener('sync', event => {
    console.log('[SW] Background sync event:', event.tag);
    
    if (event.tag === 'background-sync') {
        event.waitUntil(doBackgroundSync());
    }
});

async function doBackgroundSync() {
    try {
        // Aqui você pode implementar sincronização de dados
        // Por exemplo, enviar formulários offline
        console.log('[SW] Performing background sync');
    } catch (error) {
        console.error('[SW] Background sync failed:', error);
    }
}

// ===== PUSH NOTIFICATIONS =====
self.addEventListener('push', event => {
    console.log('[SW] Push notification received');
    
    const options = {
        body: event.data ? event.data.text() : 'Nova mensagem do Dr. Daniel Araújo',
        icon: '/assets/img/m_logo-header.webp',
        badge: '/assets/img/m_logo-header.webp',
        vibrate: [100, 50, 100],
        data: {
            dateOfArrival: Date.now(),
            primaryKey: 1
        },
        actions: [
            {
                action: 'explore',
                title: 'Ver detalhes',
                icon: '/assets/img/checkmark.png'
            },
            {
                action: 'close',
                title: 'Fechar',
                icon: '/assets/img/xmark.png'
            }
        ]
    };
    
    event.waitUntil(
        self.registration.showNotification('Dr. Daniel Araújo', options)
    );
});

// ===== NOTIFICATION CLICK =====
self.addEventListener('notificationclick', event => {
    console.log('[SW] Notification click received');
    
    event.notification.close();
    
    if (event.action === 'explore') {
        event.waitUntil(
            clients.openWindow('/')
        );
    }
});

// ===== MESSAGE HANDLING =====
self.addEventListener('message', event => {
    console.log('[SW] Message received:', event.data);
    
    if (event.data && event.data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    }
    
    if (event.data && event.data.type === 'GET_VERSION') {
        event.ports[0].postMessage({ version: CACHE_VERSION });
    }
    
    if (event.data && event.data.type === 'CACHE_URLS') {
        event.waitUntil(
            cacheUrls(event.data.urls)
        );
    }
});

async function cacheUrls(urls) {
    const cache = await caches.open(CACHE_NAME);
    return cache.addAll(urls);
}

// ===== ERROR HANDLING =====
self.addEventListener('error', event => {
    console.error('[SW] Service Worker error:', event.error);
});

self.addEventListener('unhandledrejection', event => {
    console.error('[SW] Unhandled promise rejection:', event.reason);
});

// ===== CACHE MANAGEMENT =====
async function cleanupOldCaches() {
    const cacheNames = await caches.keys();
    const oldCaches = cacheNames.filter(name => name !== CACHE_NAME);
    
    return Promise.all(
        oldCaches.map(name => {
            console.log('[SW] Deleting old cache:', name);
            return caches.delete(name);
        })
    );
}

// ===== PERFORMANCE MONITORING =====
self.addEventListener('fetch', event => {
    // Monitor performance de requests críticos
    if (event.request.url.includes('/api/') || 
        event.request.url.includes('critical')) {
        
        const startTime = performance.now();
        
        event.respondWith(
            fetch(event.request).then(response => {
                const endTime = performance.now();
                const duration = endTime - startTime;
                
                console.log(`[SW] Request to ${event.request.url} took ${duration}ms`);
                
                // Envia métricas para analytics se necessário
                if (duration > 3000) { // Requests lentos > 3s
                    console.warn('[SW] Slow request detected:', event.request.url, duration);
                }
                
                return response;
            })
        );
    }
});

console.log('[SW] Service Worker loaded successfully v' + CACHE_VERSION);
