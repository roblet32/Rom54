export class DesktopSystem {
    constructor() {
        this.currentTime = new Date();
        this.init();
    }

    init() {
        this.updateTime();
        this.setupEventListeners();
        this.startClock();
    }

    updateTime() {
        const timeElement = document.getElementById('current-time');
        if (timeElement) {
            this.currentTime = new Date();
            const timeString = this.currentTime.toLocaleTimeString('es-ES', {
                hour: '2-digit',
                minute: '2-digit'
            });
            timeElement.textContent = timeString;
        }
    }

    startClock() {
        setInterval(() => {
            this.updateTime();
        }, 1000);
    }

    setupEventListeners() {
        // Iconos de escritorio
        document.querySelectorAll('.desktop-icon').forEach(icon => {
            icon.addEventListener('click', (e) => {
                const appName = e.currentTarget.dataset.app;
                this.openApp(appName);
            });
        });

        // Botones de la barra de tareas
        document.querySelectorAll('.taskbar-app').forEach(app => {
            app.addEventListener('click', (e) => {
                const appName = e.currentTarget.dataset.app;
                this.toggleApp(appName);
            });
        });

        // Botón de inicio
        document.querySelector('.start-button').addEventListener('click', () => {
            this.showStartMenu();
        });
    }

    openApp(appName) {
        const window = document.getElementById(`${appName}-window`);
        if (window) {
            window.style.display = 'flex';
            this.positionWindow(window);
            this.updateTaskbar(appName, true);

            // Inicializar aplicaciones específicas si es necesario
            if (appName === 'files' && window.fileManager) {
                window.fileManager.loadCurrentDirectory();
            } else if (appName === 'browser' && window.browserSystem) {
                // Activar responsividad del navegador
                window.browserSystem.makeResponsive();
            } else if (appName === 'snake' && window.snakeGameSystem) {
                // Inicializar el juego de snake
                window.snakeGameSystem.createCanvas();
                window.snakeGameSystem.resetGame();
            } else if (appName === 'notepad' && window.notepadSystem) {
                // Inicializar el bloc de notas
                window.notepadSystem.newDocument();
            } else if (appName === 'almacen' && window.almacenSystem) {
                // Inicializar el sistema de almacén
                window.almacenSystem.loadCamiones();
                window.almacenSystem.loadEmpleados();
                window.almacenSystem.loadSistemas();
                window.almacenSystem.updateCounter();
            }
        }
    }

    toggleApp(appName) {
        const window = document.getElementById(`${appName}-window`);
        if (window) {
            if (window.style.display === 'none' || window.style.display === '') {
                window.style.display = 'flex';
                this.positionWindow(window);
                this.updateTaskbar(appName, true);
            } else {
                window.style.display = 'none';
                this.updateTaskbar(appName, false);
            }
        }
    }

    positionWindow(window) {
        // Intentar restaurar la posición guardada
        if (window.windowManager && window.windowManager.restorePosition(window)) {
            return;
        }

        // Posición aleatoria para evitar superposición (fallback)
        const maxX = Math.max(0, window.innerWidth - 500);
        const maxY = Math.max(0, window.innerHeight - 400);
        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        window.style.left = `${x}px`;
        window.style.top = `${y}px`;
    }

    updateTaskbar(appName, isActive) {
        const taskbarApp = document.querySelector(`[data-app="${appName}"]`);
        if (taskbarApp) {
            if (isActive) {
                taskbarApp.classList.add('active');
            } else {
                taskbarApp.classList.remove('active');
            }
        }
    }

    showStartMenu() {
        // Simulación de menú de inicio
        console.log('Menú de inicio abierto');
        // Aquí se podría implementar un menú desplegable
    }

    closeApp(appName) {
        const window = document.getElementById(`${appName}-window`);
        if (window) {
            window.style.display = 'none';
            this.updateTaskbar(appName, false);
        }
    }

    minimizeApp(appName) {
        const window = document.getElementById(`${appName}-window`);
        if (window) {
            window.style.display = 'none';
            this.updateTaskbar(appName, false);
        }
    }

    maximizeApp(appName) {
        const window = document.getElementById(`${appName}-window`);
        if (window) {
            if (window.classList.contains('maximized')) {
                window.classList.remove('maximized');
                
                // Restaurar tamaño y posición anterior si existe
                if (window.dataset.prevWidth) {
                    window.style.width = window.dataset.prevWidth;
                    window.style.height = window.dataset.prevHeight;
                    window.style.left = window.dataset.prevLeft;
                    window.style.top = window.dataset.prevTop;
                } else {
                    // Fallback si no había estado guardado
                    window.style.width = '';
                    window.style.height = '';
                    this.positionWindow(window);
                }
            } else {
                // Guardar estado actual antes de maximizar
                window.dataset.prevWidth = window.style.width;
                window.dataset.prevHeight = window.style.height;
                window.dataset.prevLeft = window.style.left;
                window.dataset.prevTop = window.style.top;

                window.classList.add('maximized');
                window.style.left = '0';
                window.style.top = '0';
                window.style.width = '100%';
                window.style.height = 'calc(100% - 60px)';
            }
        }
    }
}
