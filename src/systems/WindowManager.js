export class WindowManager {
    constructor() {
        this.activeWindow = null;
        this.isDragging = false;
        this.dragOffset = { x: 0, y: 0 };
        this.init();
    }

    init() {
        this.setupWindowControls();
        this.setupDraggableWindows();
        this.setupWindowFocus();
    }

    setupWindowControls() {
        // Controles de ventana (minimizar, maximizar, cerrar)
        document.querySelectorAll('.window').forEach(window => {
            const closeBtn = window.querySelector('.close-btn');
            const minimizeBtn = window.querySelector('.minimize-btn');
            const maximizeBtn = window.querySelector('.maximize-btn');

            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.closeWindow(window);
                });
            }

            if (minimizeBtn) {
                minimizeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.minimizeWindow(window);
                });
            }

            if (maximizeBtn) {
                maximizeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.maximizeWindow(window);
                });
            }
        });
    }

    setupDraggableWindows() {
        document.querySelectorAll('.window-header').forEach(header => {
            header.addEventListener('mousedown', (e) => {
                this.startDragging(e, header.parentElement);
            });
        });

        document.addEventListener('mousemove', (e) => {
            if (this.isDragging && this.activeWindow) {
                this.dragWindow(e);
            }
        });

        document.addEventListener('mouseup', () => {
            this.stopDragging();
        });
    }

    setupWindowFocus() {
        document.querySelectorAll('.window').forEach(window => {
            window.addEventListener('mousedown', () => {
                this.focusWindow(window);
            });
        });
    }

    startDragging(e, window) {
        if (window.classList.contains('maximized')) return;

        this.isDragging = true;
        this.activeWindow = window;
        this.focusWindow(window);

        const rect = window.getBoundingClientRect();
        this.dragOffset = {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };

        window.style.cursor = 'grabbing';
    }

    dragWindow(e) {
        if (!this.activeWindow || !this.isDragging) return;

        const newX = e.clientX - this.dragOffset.x;
        const newY = e.clientY - this.dragOffset.y;

        // Limitar la ventana dentro de los límites de la pantalla
        const maxX = Math.max(0, window.innerWidth - this.activeWindow.offsetWidth);
        const maxY = Math.max(0, window.innerHeight - this.activeWindow.offsetHeight - 60);

        // Permitir arrastrar hacia valores negativos si la ventana es más grande que la pantalla
        const minX = Math.min(0, window.innerWidth - this.activeWindow.offsetWidth);
        const minY = 0; // No permitir que la barra de título se esconda arriba

        this.activeWindow.style.left = `${Math.max(minX, Math.min(newX, maxX))}px`;
        this.activeWindow.style.top = `${Math.max(minY, Math.min(newY, maxY))}px`;
    }

    stopDragging() {
        if (this.activeWindow) {
            this.activeWindow.style.cursor = 'default';
            this.savePosition(this.activeWindow); // Save position when dragging stops
        }
        this.isDragging = false;
        this.activeWindow = null;
    }

    savePosition(window) {
        const id = window.id;
        const position = {
            left: window.style.left,
            top: window.style.top
        };
        const positions = JSON.parse(localStorage.getItem('rom54_window_positions') || '{}');
        positions[id] = position;
        localStorage.setItem('rom54_window_positions', JSON.stringify(positions));
    }

    restorePosition(window) {
        const id = window.id;
        const positions = JSON.parse(localStorage.getItem('rom54_window_positions') || '{}');
        const pos = positions[id];

        if (pos) {
            window.style.left = pos.left;
            window.style.top = pos.top;
            return true;
        }
        return false;
    }

    focusWindow(window) {
        // Quitar el foco de todas las ventanas
        document.querySelectorAll('.window').forEach(w => {
            w.style.zIndex = '1';
        });

        // Dar foco a la ventana actual
        window.style.zIndex = '10';
        this.activeWindow = window;
    }

    closeWindow(windowElement) {
        const appName = this.getAppNameFromWindow(windowElement);
        if (appName && window.desktopSystem) {
            window.desktopSystem.closeApp(appName);
        }
    }

    minimizeWindow(windowElement) {
        const appName = this.getAppNameFromWindow(windowElement);
        if (appName && window.desktopSystem) {
            window.desktopSystem.minimizeApp(appName);
        }
    }

    maximizeWindow(windowElement) {
        const appName = this.getAppNameFromWindow(windowElement);
        if (appName && window.desktopSystem) {
            window.desktopSystem.maximizeApp(appName);
        }
    }

    getAppNameFromWindow(window) {
        const id = window.id;
        if (id.includes('-window')) {
            return id.replace('-window', '');
        }
        return null;
    }

    // Método para crear una nueva ventana dinámicamente
    createWindow(config) {
        const windowElement = document.createElement('div');
        windowElement.className = 'window';
        windowElement.id = `${config.id}-window`;
        windowElement.style.display = 'none';

        windowElement.innerHTML = `
            <div class="window-header">
                <div class="window-title">${config.title}</div>
                <div class="window-controls">
                    <button class="minimize-btn">─</button>
                    <button class="maximize-btn">□</button>
                    <button class="close-btn">×</button>
                </div>
            </div>
            <div class="window-content">
                ${config.content}
            </div>
        `;

        document.querySelector('.windows-container').appendChild(windowElement);

        // Configurar los controles de la nueva ventana
        this.setupWindowControls();
        this.setupDraggableWindows();
        this.setupWindowFocus();

        return windowElement;
    }

    // Método para centrar una ventana
    centerWindow(window) {
        const rect = window.getBoundingClientRect();
        const centerX = (window.innerWidth - rect.width) / 2;
        const centerY = (window.innerHeight - rect.height - 60) / 2; // Restar altura de la barra de tareas

        window.style.left = `${centerX}px`;
        window.style.top = `${centerY}px`;
    }

    // Método para obtener todas las ventanas abiertas
    getOpenWindows() {
        return Array.from(document.querySelectorAll('.window')).filter(window =>
            window.style.display !== 'none'
        );
    }

    // Método para cerrar todas las ventanas
    closeAllWindows() {
        document.querySelectorAll('.window').forEach(window => {
            this.closeWindow(window);
        });
    }
}
