export class BrowserSystem {
    constructor() {
        this.currentUrl = 'about:blank';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupResizeListener();
        this.setupMessageListener();
        this.showHomePage();
    }

    setupEventListeners() {
        // Botones de navegación
        const homeBtn = document.getElementById('home-browser-btn');
        const backBtn = document.getElementById('back-browser-btn');
        const forwardBtn = document.getElementById('forward-browser-btn');
        const refreshBtn = document.getElementById('refresh-browser-btn');
        const goBtn = document.getElementById('go-btn');
        const urlInput = document.getElementById('url-input');

        // Settings 
        const settingsBtn = document.getElementById('browser-settings-btn');
        const closeSettingsBtn = document.getElementById('close-settings-btn');
        const themeToggle = document.getElementById('browser-theme-toggle');
        const consoleBtn = document.getElementById('browser-console-btn');

        if (homeBtn) homeBtn.addEventListener('click', () => this.goHome());
        if (backBtn) backBtn.addEventListener('click', () => this.goBack());
        if (forwardBtn) forwardBtn.addEventListener('click', () => this.goForward());
        if (refreshBtn) refreshBtn.addEventListener('click', () => this.refresh());
        if (goBtn) goBtn.addEventListener('click', () => this.navigate());

        if (settingsBtn) settingsBtn.addEventListener('click', () => this.toggleSettings());
        if (closeSettingsBtn) closeSettingsBtn.addEventListener('click', () => this.toggleSettings(false));
        if (themeToggle) themeToggle.addEventListener('change', (e) => this.toggleTheme(e.target.checked));
        if (consoleBtn) consoleBtn.addEventListener('click', () => this.openConsole());

        if (urlInput) {
            urlInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.navigate();
                }
            });
        }
    }

    navigate() {
        const urlInput = document.getElementById('url-input');
        if (!urlInput) return;

        let url = urlInput.value.trim();

        if (!url) return;
        this.processUrl(url);
    }

    processUrl(url) {
        // Actualizar el input con la URL que estamos procesando
        const urlInput = document.getElementById('url-input');
        if (urlInput && urlInput.value !== url && !url.startsWith('../assets')) {
            urlInput.value = url;
        }

        // Si ya es una ruta simulada, cargarla directamente
        if (url.startsWith('home://')) {
            this.goHome();
            return;
        }

        // Simular navegación a páginas locales del proyecto
        // Convertir la entrada del usuario en una ruta local
        if (url.includes('.com') || url.includes('.org') || url.includes('.net')) {
            // Simular sitios web populares como páginas locales
            const siteMap = {
                'amazon.com': '../assets/webs/amazon/amazon-clone.html',
                'github.com': '../assets/webs/github/index.html',
                'youtube.com': '../assets/webs/youtube/youtube-clone.html',
                'stackoverflow.com': '../assets/webs/stackoverflow/index.html',
                'facebook.com': '../assets/webs/facebook/index.html',
                'twitter.com': '../assets/webs/togbook/twitter-clone.html',
                'instagram.com': '../assets/webs/instagram/index.html',
                'linkedin.com': '../assets/webs/linkedin/index.html',
                'cronosmundial.com': '../assets/webs/cronomundial/guerra-ficticia.html',
                'voidboard.com': '../assets/webs/4void/voidboard-forum.html',
                'baharicove.com': '../assets/webs/bahari/bahari-cove-resort.html',
                'cronos-empresario.com': '../assets/webs/cronomundial/cronos-empresario.html',
                'cronos-mosen.com': '../assets/webs/cronomundial/cronos-mosen.html',
                'cronos-niobio.com': '../assets/webs/cronomundial/cronos-niobio.html',
                'cronos-opinion.com': '../assets/webs/cronomundial/cronos-opinion-kethara.html',
                'deepsea.com': '../assets/webs/deep/fenomeno_marino.html',
                'pages5.com': '../assets/webs/pages5/index.html',
                'papas.com': '../assets/webs/papas/papas-articulo.html',
                'sqlite-tutorial.com': '../assets/webs/sqlite/tutorial_sqlite_servidor.html',
                'relatos.com': '../assets/webs/stories/archivo_relatos.html',
                'togbook.com': '../assets/webs/togbook/twitter-clone.html'
            };

            const localPath = siteMap[url.toLowerCase()];
            if (localPath) {
                this.navigateToLocalPage(localPath);
                return;
            }
        }

        // Si no es un sitio conocido, buscar en páginas locales
        this.searchLocalPages(url);
    }

    navigateTo(url) {
        if (url === this.currentUrl) return;

        this.currentUrl = url;
        this.loadUrl(url);
        this.updateUrlDisplay();
    }

    navigateToLocalPage(localPath) {
        // Simular carga de página local
        this.currentUrl = localPath;
        this.loadLocalPage(localPath);
        this.updateUrlDisplay();
    }

    searchLocalPages(query) {
        // Buscar páginas locales que coincidan con la consulta
        const availablePages = [
            { name: 'Amazon', path: '../assets/webs/amazon/amazon-clone.html', description: 'Buscador web' },
            { name: 'GitHub', path: '../assets/webs/github/index.html', description: 'Desarrollo de software' },
            { name: 'YouTube', path: '../assets/webs/youtube/youtube-clone.html', description: 'Videos y entretenimiento' },
            { name: 'Stack Overflow', path: '../assets/webs/stackoverflow/index.html', description: 'Preguntas y respuestas' },
            { name: 'Facebook', path: '../assets/webs/facebook/index.html', description: 'Red social' },
            { name: 'Twitter', path: '../assets/webs/togbook/twitter-clone.html', description: 'Microblogging' },
            { name: 'Instagram', path: '../assets/webs/instagram/index.html', description: 'Fotos y videos' },
            { name: 'LinkedIn', path: '../assets/webs/linkedin/index.html', description: 'Red profesional' },
            { name: 'CronosMundial', path: '../assets/webs/cronomundial/guerra-ficticia.html', description: 'Guerra ficticia' },
            { name: 'VoidBoard', path: '../assets/webs/4void/voidboard-forum.html', description: 'Foro anónimo' },
            { name: 'Bahari Cove Resort', path: '../assets/webs/bahari/bahari-cove-resort.html', description: 'Resort y vacaciones' },
            { name: 'Cronos Empresario', path: '../assets/webs/cronomundial/cronos-empresario.html', description: 'Noticias empresariales' },
            { name: 'Cronos Mosen', path: '../assets/webs/cronomundial/cronos-mosen.html', description: 'Noticias Mosen' },
            { name: 'Cronos Niobio', path: '../assets/webs/cronomundial/cronos-niobio.html', description: 'Mineria Niobio' },
            { name: 'Cronos Opinión', path: '../assets/webs/cronomundial/cronos-opinion-kethara.html', description: 'Opinión Kethara' },
            { name: 'Deep Sea', path: '../assets/webs/deep/fenomeno_marino.html', description: 'Investigación de fenómenos marinos' },
            { name: 'Pages5', path: '../assets/webs/pages5/index.html', description: 'Portal Pages5' },
            { name: 'Artículo sobre Papas', path: '../assets/webs/papas/papas-articulo.html', description: 'Artículo informativo' },
            { name: 'SQLite Tutorial', path: '../assets/webs/sqlite/tutorial_sqlite_servidor.html', description: 'Tutorial de Base de Datos' },
            { name: 'Archivo Relatos', path: '../assets/webs/stories/archivo_relatos.html', description: 'Archivo de historias y relatos' },
            { name: 'Togbook', path: '../assets/webs/togbook/twitter-clone.html', description: 'Red social Togbook' }
        ];

        const results = availablePages.filter(page =>
            page.name.toLowerCase().includes(query.toLowerCase()) ||
            page.description.toLowerCase().includes(query.toLowerCase())
        );

        if (results.length > 0) {
            this.showSearchResults(results, query);
        } else {
            this.showErrorPage(`No se encontraron páginas que coincidan con "${query}"`);
        }
    }

    loadLocalPage(localPath) {
        const iframe = document.getElementById('browser-frame');
        if (!iframe) return;

        // Validar si la página realmente existe o si Vite está devolviendo el fallback (index.html)
        fetch(localPath)
            .then(response => response.text())
            .then(html => {
                // Si el HTML recibido es el del simulador de escritorio (fallback a index.html)
                if (html.includes('<title>Simulador de Escritorio</title>')) {
                    this.showSimulatedPage(localPath);
                } else {
                    iframe.src = localPath;
                }
            })
            .catch(error => {
                console.error('Error loading local page:', error);
                this.showSimulatedPage(localPath);
            });
    }

    showSimulatedPage(pagePath) {
        const iframe = document.getElementById('browser-frame');
        if (!iframe) return;

        // Extraer el nombre del sitio de la ruta
        const siteName = pagePath.split('/').pop().replace('.html', '').replace('index', '');
        const fullSiteName = pagePath.split('/')[2]; // assets/webs/sitename/

        const simulatedHtml = `
            <html>
            <head>
                <title>${fullSiteName} - Simulado</title>
                <style>
                    body { 
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
                        margin: 0;
                        padding: 0;
                        background: #f6f8fa;
                        color: #24292e;
                        min-height: 100vh;
                    }
                    .page-container { 
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 40px 20px;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 40px;
                        padding: 20px;
                        background: white;
                        border-radius: 12px;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                    }
                    .site-logo {
                        font-size: 3rem;
                        margin-bottom: 10px;
                    }
                    .site-title {
                        font-size: 2rem;
                        margin-bottom: 10px;
                        color: #24292e;
                        font-weight: 600;
                    }
                    .site-description {
                        font-size: 1.1rem;
                        color: #586069;
                    }
                    .content {
                        background: white;
                        padding: 30px;
                        border-radius: 12px;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                        margin-bottom: 20px;
                    }
                    .simulation-notice {
                        background: #fff3cd;
                        border: 1px solid #ffeaa7;
                        border-radius: 8px;
                        padding: 15px;
                        margin-bottom: 20px;
                        color: #856404;
                    }
                    .feature-grid {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                        gap: 20px;
                        margin-top: 30px;
                    }
                    .feature-card {
                        background: #f8f9fa;
                        padding: 20px;
                        border-radius: 8px;
                        border: 1px solid #e1e4e8;
                    }
                    .feature-title {
                        font-weight: 600;
                        margin-bottom: 10px;
                        color: #24292e;
                    }
                    .feature-desc {
                        color: #586069;
                        font-size: 0.9rem;
                    }
                </style>
            </head>
            <body>
                <div class="page-container">
                    <div class="header">
                        <div class="site-logo">🌐</div>
                        <div class="site-title">${fullSiteName}</div>
                        <div class="site-description">Página simulada del navegador AppleBox</div>
                    </div>
                    
                    <div class="simulation-notice">
                        <strong>⚠️ Simulación:</strong> Esta es una página simulada del sitio ${fullSiteName}. En un navegador real, verías el contenido real del sitio web.
                    </div>
                    
                    <div class="content">
                        <h2>Bienvenido a ${fullSiteName}</h2>
                        <p>Esta es una simulación de cómo se vería ${fullSiteName} en el navegador AppleBox. El contenido real del sitio web se mostraría aquí.</p>
                        
                        <div class="feature-grid">
                            <div class="feature-card">
                                <div class="feature-title">Característica 1</div>
                                <div class="feature-desc">Descripción de la primera característica del sitio.</div>
                            </div>
                            <div class="feature-card">
                                <div class="feature-title">Característica 2</div>
                                <div class="feature-desc">Descripción de la segunda característica del sitio.</div>
                            </div>
                            <div class="feature-card">
                                <div class="feature-title">Característica 3</div>
                                <div class="feature-desc">Descripción de la tercera característica del sitio.</div>
                            </div>
                        </div>
                    </div>
                </div>
            </body>
            </html>
        `;

        const blob = new Blob([simulatedHtml], { type: 'text/html' });
        iframe.src = URL.createObjectURL(blob);
    }

    showSearchResults(results, query) {
        const iframe = document.getElementById('browser-frame');
        if (!iframe) return;

        const resultsHtml = `
            <html>
            <head>
                <title>Resultados de búsqueda - ${query}</title>
                <style>
                    body { 
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
                        margin: 0;
                        padding: 0;
                        background: #f6f8fa;
                        color: #24292e;
                        min-height: 100vh;
                    }
                    .results-container { 
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 40px 20px;
                    }
                    .search-header {
                        text-align: center;
                        margin-bottom: 40px;
                        padding: 20px;
                        background: white;
                        border-radius: 12px;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                    }
                    .search-query {
                        font-size: 1.5rem;
                        margin-bottom: 10px;
                        color: #24292e;
                    }
                    .results-count {
                        color: #586069;
                    }
                    .results-list {
                        display: flex;
                        flex-direction: column;
                        gap: 15px;
                    }
                    .result-item {
                        background: white;
                        padding: 20px;
                        border-radius: 12px;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                        cursor: pointer;
                        transition: all 0.3s ease;
                        text-decoration: none;
                        color: inherit;
                    }
                    .result-item:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
                    }
                    .result-title {
                        font-size: 1.2rem;
                        font-weight: 600;
                        margin-bottom: 5px;
                        color: #0366d6;
                    }
                    .result-description {
                        color: #586069;
                        font-size: 0.9rem;
                    }
                    .result-url {
                        color: #28a745;
                        font-size: 0.8rem;
                        margin-top: 5px;
                    }
                </style>
            </head>
            <body>
                <div class="results-container">
                    <div class="search-header">
                        <div class="search-query">Resultados para: "${query}"</div>
                        <div class="results-count">Se encontraron ${results.length} páginas</div>
                    </div>
                    
                    <div class="results-list">
                        ${results.map(page => `
                            <a href="#" class="result-item" onclick="navigateToPage('${page.path}')">
                                <div class="result-title">${page.name}</div>
                                <div class="result-description">${page.description}</div>
                                <div class="result-url">${page.path}</div>
                            </a>
                        `).join('')}
                    </div>
                </div>
                
                <script>
                    function navigateToPage(path) {
                        if (window.parent && window.parent.postMessage) {
                            window.parent.postMessage({
                                type: 'navigateToLocalPage',
                                path: path
                            }, '*');
                        }
                    }
                </script>
            </body>
            </html>
        `;

        const blob = new Blob([resultsHtml], { type: 'text/html' });
        iframe.src = URL.createObjectURL(blob);
    }

    goHome() {
        this.currentUrl = 'home://';
        this.showHomePage();
        this.updateUrlDisplay();
    }

    goBack() {
        // Implementación básica - por ahora no hace nada
        console.log('Go back clicked');
    }

    goForward() {
        // Implementación básica - por ahora no hace nada
        console.log('Go forward clicked');
    }

    refresh() {
        this.loadUrl(this.currentUrl);
    }

    loadUrl(url) {
        const iframe = document.getElementById('browser-frame');
        if (!iframe) return;

        try {
            iframe.src = url;
        } catch (error) {
            console.error('Error loading URL:', error);
            this.showErrorPage();
        }
    }

    showErrorPage(message = 'No se pudo cargar la página') {
        const iframe = document.getElementById('browser-frame');
        if (!iframe) return;

        const errorHtml = `
            <html>
            <head>
                <title>Error de Navegación</title>
                <style>
                    body { 
                        font-family: Arial, sans-serif; 
                        text-align: center; 
                        padding: 50px; 
                        background: #f5f5f5; 
                    }
                    .error-container { 
                        background: white; 
                        padding: 30px; 
                        border-radius: 10px; 
                        box-shadow: 0 2px 10px rgba(0,0,0,0.1); 
                    }
                    .error-icon { font-size: 64px; margin-bottom: 20px; }
                    .error-title { color: #d32f2f; font-size: 24px; margin-bottom: 15px; }
                    .error-message { color: #666; margin-bottom: 20px; }
                </style>
            </head>
            <body>
                <div class="error-container">
                    <div class="error-icon">⚠️</div>
                    <div class="error-title">Error de Navegación</div>
                    <div class="error-message">
                        ${message}
                    </div>
                </div>
            </body>
            </html>
        `;

        const blob = new Blob([errorHtml], { type: 'text/html' });
        iframe.src = URL.createObjectURL(blob);
    }

    toggleSettings(forceState) {
        const sidebar = document.getElementById('browser-settings-panel');
        if (!sidebar) return;

        if (forceState !== undefined) {
            if (forceState) {
                sidebar.classList.add('show');
            } else {
                sidebar.classList.remove('show');
            }
        } else {
            sidebar.classList.toggle('show');
        }
    }

    toggleTheme(isDark) {
        const browserWindow = document.getElementById('browser-window');
        if (!browserWindow) return;

        if (isDark) {
            browserWindow.classList.add('browser-dark-theme');
            // Optional: Store preference in localStorage
            // localStorage.setItem('applebox-theme', 'dark');
        } else {
            browserWindow.classList.remove('browser-dark-theme');
            // localStorage.setItem('applebox-theme', 'light');
        }
    }

    openConsole() {
        // Enviar evento de sistema para abrir la aplicación `console-window`
        const sysEvent = new CustomEvent('appClick', {
            detail: { appId: 'console-window' },
            bubbles: true
        });
        document.body.dispatchEvent(sysEvent);

        // Informar al usuario en un tooltip falso o alert simulado temporal
        console.log("Abriendo Consola...");
        this.toggleSettings(false); // Cerramos las opciones al abrir
    }

    showHomePage() {
        const iframe = document.getElementById('browser-frame');
        if (!iframe) return;

        const homeHtml = `
            <html>
            <head>
                <title>AppleBox Browser - Nueva Pestaña</title>
                <style>
                    body { 
                        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
                        margin: 0;
                        padding: 0;
                        background: #f6f8fa;
                        color: #24292e;
                        min-height: 100vh;
                    }
                    .home-container { 
                        max-width: 800px;
                        margin: 0 auto;
                        padding: 60px 20px;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 60px;
                    }
                    .logo {
                        font-size: 3.5rem;
                        margin-bottom: 20px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: transparent;
                        background-clip: text;
                        font-weight: 700;
                    }
                    .header h1 {
                        font-size: 2.5rem;
                        margin-bottom: 10px;
                        color: #24292e;
                        font-weight: 600;
                    }
                    .header p {
                        font-size: 1.1rem;
                        color: #586069;
                        margin-bottom: 40px;
                    }
                    .search-container {
                        position: relative;
                        max-width: 600px;
                        margin: 0 auto 40px;
                    }
                    .search-box {
                        width: 100%;
                        padding: 16px 20px;
                        border: 2px solid #e1e4e8;
                        border-radius: 12px;
                        font-size: 16px;
                        outline: none;
                        background: white;
                        color: #24292e;
                        transition: all 0.3s ease;
                        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                    }
                    .search-box::placeholder {
                        color: #6a737d;
                    }
                    .search-box:focus {
                        border-color: #0366d6;
                        box-shadow: 0 0 0 3px rgba(3, 102, 214, 0.1), 0 4px 12px rgba(0, 0, 0, 0.15);
                    }
                    .search-icon {
                        position: absolute;
                        right: 16px;
                        top: 50%;
                        transform: translateY(-50%);
                        color: #6a737d;
                        font-size: 18px;
                    }
                    .quick-links {
                        display: grid;
                        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                        gap: 20px;
                        margin-top: 40px;
                    }
                    .quick-link {
                        background: white;
                        padding: 20px;
                        border-radius: 12px;
                        text-decoration: none;
                        color: #24292e;
                        border: 1px solid #e1e4e8;
                        transition: all 0.3s ease;
                        text-align: center;
                    }
                    .quick-link:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
                        border-color: #0366d6;
                    }
                    .quick-link-icon {
                        font-size: 2rem;
                        margin-bottom: 10px;
                        display: block;
                    }
                    .quick-link-title {
                        font-weight: 600;
                        margin-bottom: 5px;
                    }
                    .quick-link-desc {
                        font-size: 0.9rem;
                        color: #586069;
                    }
                    .footer {
                        text-align: center;
                        margin-top: 60px;
                        padding-top: 30px;
                        border-top: 1px solid #e1e4e8;
                        color: #586069;
                    }
                    .footer p {
                        margin: 5px 0;
                        font-size: 0.9rem;
                    }
                </style>
            </head>
            <body>
                <div class="home-container">
                    <div class="header">
                        <div class="logo">🍎</div>
                        <h1>AppleBox Browser</h1>
                        <p>Simulador de navegación web</p>
                        <div class="search-container">
                            <input type="text" class="search-box" placeholder="🔍 Buscar sitios web simulados (ej: google.com)" 
                                   onkeypress="handleSearch(event)">
                            <div class="search-icon">🔍</div>
                        </div>
                    </div>
                    
                    <div class="quick-links">
                        <a href="#" class="quick-link" onclick="navigateTo('google.com')">
                            <span class="quick-link-icon">🔍</span>
                            <div class="quick-link-title">Amazon</div>
                            <div class="quick-link-desc">Tienda en linea</div>
                        </a>
                        <a href="#" class="quick-link" onclick="navigateTo('github.com')">
                            <span class="quick-link-icon">💻</span>
                            <div class="quick-link-title">GitHub</div>
                            <div class="quick-link-desc">Desarrollo de software</div>
                        </a>
                        <a href="#" class="quick-link" onclick="navigateTo('youtube.com')">
                            <span class="quick-link-icon">📺</span>
                            <div class="quick-link-title">YouTube</div>
                            <div class="quick-link-desc">Videos y entretenimiento</div>
                        </a>
                        <a href="#" class="quick-link" onclick="navigateTo('stackoverflow.com')">
                            <span class="quick-link-icon">❓</span>
                            <div class="quick-link-title">Stack Overflow</div>
                            <div class="quick-link-desc">Preguntas y respuestas</div>
                        </a>
                    </div>
                    
                    <div class="footer">
                        <p>💡 <strong>Consejos de navegación:</strong></p>
                        <p>• Escribe nombres de sitios como "google.com" o "github.com"</p>
                        <p>• Los sitios web son simulados dentro del proyecto</p>
                        <p>• AppleBox Browser - Simulador de navegación</p>
                    </div>
                </div>
                
                <script>
                    function handleSearch(event) {
                        if (event.key === 'Enter') {
                            const searchBox = event.target;
                            const query = searchBox.value.trim();
                            
                            if (query) {
                                navigateTo(query);
                                searchBox.value = '';
                            }
                        }
                    }
                    
                    function navigateTo(url) {
                        if (window.parent && window.parent.postMessage) {
                            window.parent.postMessage({
                                type: 'navigate',
                                url: url
                            }, '*');
                        }
                    }
                </script>
            </body>
            </html>
        `;

        const blob = new Blob([homeHtml], { type: 'text/html' });
        iframe.src = URL.createObjectURL(blob);
    }

    updateUrlDisplay() {
        const urlInput = document.getElementById('url-input');
        if (urlInput) {
            urlInput.value = this.currentUrl;
        }
    }

    // Configurar listener para mensajes del iframe
    setupMessageListener() {
        window.addEventListener('message', (event) => {
            if (event.data && event.data.type === 'navigate') {
                this.processUrl(event.data.url);
            }
            if (event.data && event.data.type === 'navigateToLocalPage') {
                this.navigateToLocalPage(event.data.path);
            }
        });
    }

    // Configurar listener para cambios de tamaño de ventana
    setupResizeListener() {
        const browserWindow = document.getElementById('browser-window');
        if (browserWindow) {
            browserWindow.addEventListener('windowResize', (e) => {
                this.handleWindowResize(e.detail);
            });
        }
    }

    // Manejar cambios de tamaño de la ventana
    handleWindowResize(detail) {
        if (detail.id === 'browser-window') {
            // Ajustar el iframe al nuevo tamaño
            const iframe = document.getElementById('browser-frame');
            if (iframe) {
                // El iframe se ajusta automáticamente
                iframe.style.width = '100%';
                iframe.style.height = '100%';
            }
        }
    }

    // Método para hacer la ventana responsive
    makeResponsive() {
        const browserWindow = document.getElementById('browser-window');
        if (!browserWindow) return;

        // Establecer dimensiones mínimas apropiadas para el navegador
        if (window.resizeManager) {
            window.resizeManager.setMinDimensions(browserWindow, 500, 400);
        }

        // Agregar clase para estilos responsivos
        browserWindow.classList.add('browser-responsive');
    }
}
