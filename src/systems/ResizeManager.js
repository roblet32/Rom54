export class ResizeManager {
    constructor() {
        this.isResizing = false;
        this.currentHandle = null;
        this.startX = 0;
        this.startY = 0;
        this.startWidth = 0;
        this.startHeight = 0;
        this.startLeft = 0;
        this.startTop = 0;
        this.minWidth = 400;
        this.minHeight = 300;
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Event listeners para el mouse
        document.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mouseup', (e) => this.handleMouseUp(e));

        // Event listeners para el touch (dispositivos móviles)
        document.addEventListener('touchstart', (e) => this.handleTouchStart(e));
        document.addEventListener('touchmove', (e) => this.handleTouchMove(e));
        document.addEventListener('touchend', (e) => this.handleTouchEnd(e));
    }

    handleMouseDown(e) {
        const handle = e.target.closest('.resize-handle');
        if (!handle) return;

        e.preventDefault();
        this.startResize(handle, e.clientX, e.clientY);
    }

    handleMouseMove(e) {
        if (!this.isResizing) return;
        e.preventDefault();
        this.updateResize(e.clientX, e.clientY);
    }

    handleMouseUp(e) {
        if (this.isResizing) {
            this.stopResize();
        }
    }

    handleTouchStart(e) {
        const handle = e.target.closest('.resize-handle');
        if (!handle) return;

        e.preventDefault();
        const touch = e.touches[0];
        this.startResize(handle, touch.clientX, touch.clientY);
    }

    handleTouchMove(e) {
        if (!this.isResizing) return;
        e.preventDefault();
        const touch = e.touches[0];
        this.updateResize(touch.clientX, touch.clientY);
    }

    handleTouchEnd(e) {
        if (this.isResizing) {
            this.stopResize();
        }
    }

    startResize(handle, clientX, clientY) {
        this.isResizing = true;
        this.currentHandle = handle;
        this.startX = clientX;
        this.startY = clientY;

        const window = handle.closest('.window');
        if (!window) return;

        // Obtener dimensiones y posición inicial
        const rect = window.getBoundingClientRect();
        this.startWidth = rect.width;
        this.startHeight = rect.height;
        this.startLeft = rect.left;
        this.startTop = rect.top;

        // Agregar clase para indicar que se está redimensionando
        window.classList.add('resizing');

        // Cambiar cursor del body
        document.body.style.cursor = handle.style.cursor;

        // Prevenir selección de texto
        document.body.style.userSelect = 'none';
    }

    updateResize(clientX, clientY) {
        if (!this.isResizing || !this.currentHandle) return;

        const window = this.currentHandle.closest('.window');
        if (!window) return;

        const deltaX = clientX - this.startX;
        const deltaY = clientY - this.startY;
        const direction = this.currentHandle.dataset.direction;

        let newWidth = this.startWidth;
        let newHeight = this.startHeight;
        let newLeft = this.startLeft;
        let newTop = this.startTop;

        // Calcular nuevas dimensiones según la dirección
        switch (direction) {
            case 'e': // Este - solo ancho
                newWidth = Math.max(this.startWidth + deltaX, this.minWidth);
                break;

            case 'w': // Oeste - ancho y posición X
                const maxDeltaX = this.startWidth - this.minWidth;
                const actualDeltaX = Math.min(deltaX, maxDeltaX);
                newWidth = this.startWidth - actualDeltaX;
                newLeft = this.startLeft + actualDeltaX;
                break;

            case 's': // Sur - solo altura
                newHeight = Math.max(this.startHeight + deltaY, this.minHeight);
                break;

            case 'n': // Norte - altura y posición Y
                const maxDeltaY = this.startHeight - this.minHeight;
                const actualDeltaY = Math.min(deltaY, maxDeltaY);
                newHeight = this.startHeight - actualDeltaY;
                newTop = this.startTop + actualDeltaY;
                break;

            case 'se': // Sureste - ancho y altura
                newWidth = Math.max(this.startWidth + deltaX, this.minWidth);
                newHeight = Math.max(this.startHeight + deltaY, this.minHeight);
                break;

            case 'sw': // Suroeste - ancho, altura y posición X
                const maxDeltaXSW = this.startWidth - this.minWidth;
                const actualDeltaXSW = Math.min(deltaX, maxDeltaXSW);
                newWidth = this.startWidth - actualDeltaXSW;
                newLeft = this.startLeft + actualDeltaXSW;
                newHeight = Math.max(this.startHeight + deltaY, this.minHeight);
                break;

            case 'ne': // Noreste - ancho, altura y posición Y
                newWidth = Math.max(this.startWidth + deltaX, this.minWidth);
                const maxDeltaYNE = this.startHeight - this.minHeight;
                const actualDeltaYNE = Math.min(deltaY, maxDeltaYNE);
                newHeight = this.startHeight - actualDeltaYNE;
                newTop = this.startTop + actualDeltaYNE;
                break;

            case 'nw': // Noroeste - ancho, altura, posición X e Y
                const maxDeltaXNW = this.startWidth - this.minWidth;
                const actualDeltaXNW = Math.min(deltaX, maxDeltaXNW);
                newWidth = this.startWidth - actualDeltaXNW;
                newLeft = this.startLeft + actualDeltaXNW;
                const maxDeltaYNW = this.startHeight - this.minHeight;
                const actualDeltaYNW = Math.min(deltaY, maxDeltaYNW);
                newHeight = this.startHeight - actualDeltaYNW;
                newTop = this.startTop + actualDeltaYNW;
                break;
        }

        // Aplicar nuevas dimensiones y posición
        window.style.width = `${newWidth}px`;
        window.style.height = `${newHeight}px`;
        window.style.left = `${newLeft}px`;
        window.style.top = `${newTop}px`;

        // Emitir evento de redimensionamiento
        this.emitResizeEvent(window, newWidth, newHeight);
    }

    stopResize() {
        if (!this.isResizing) return;

        this.isResizing = false;
        this.currentHandle = null;

        // Remover clase de redimensionamiento
        const windows = document.querySelectorAll('.window.resizing');
        windows.forEach(window => {
            window.classList.remove('resizing');
        });

        // Restaurar cursor y selección
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    }

    emitResizeEvent(window, width, height) {
        // Crear evento personalizado
        const resizeEvent = new CustomEvent('windowResize', {
            detail: {
                window: window,
                width: width,
                height: height,
                id: window.id
            }
        });

        // Emitir evento en la ventana
        window.dispatchEvent(resizeEvent);

        // Emitir evento global
        document.dispatchEvent(resizeEvent);
    }

    // Método para hacer una ventana redimensionable
    makeResizable(windowElement) {
        if (!windowElement || !windowElement.classList.contains('window')) return;

        windowElement.classList.add('resizable');

        // Agregar handles de redimensionamiento si no existen
        if (!windowElement.querySelector('.resize-handle')) {
            const handles = [
                'n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'
            ];

            handles.forEach(direction => {
                const handle = document.createElement('div');
                handle.className = `resize-handle resize-${direction}`;
                handle.dataset.direction = direction;
                windowElement.appendChild(handle);
            });
        }
    }

    // Método para hacer una ventana no redimensionable
    makeNonResizable(windowElement) {
        if (!windowElement) return;

        windowElement.classList.remove('resizable');

        // Remover handles de redimensionamiento
        const handles = windowElement.querySelectorAll('.resize-handle');
        handles.forEach(handle => handle.remove());
    }

    // Método para establecer dimensiones mínimas
    setMinDimensions(windowElement, minWidth, minHeight) {
        if (!windowElement) return;

        windowElement.dataset.minWidth = minWidth;
        windowElement.dataset.minHeight = minHeight;

        // Actualizar dimensiones mínimas para esta ventana
        if (windowElement === this.currentHandle?.closest('.window')) {
            this.minWidth = minWidth;
            this.minHeight = minHeight;
        }
    }

    // Método para obtener dimensiones actuales de una ventana
    getWindowDimensions(windowElement) {
        if (!windowElement) return null;

        const rect = windowElement.getBoundingClientRect();
        return {
            width: rect.width,
            height: rect.height,
            left: rect.left,
            top: rect.top
        };
    }

    // Método para establecer dimensiones específicas
    setWindowDimensions(windowElement, width, height, left = null, top = null) {
        if (!windowElement) return;

        if (width) windowElement.style.width = `${width}px`;
        if (height) windowElement.style.height = `${height}px`;
        if (left !== null) windowElement.style.left = `${left}px`;
        if (top !== null) windowElement.style.top = `${top}px`;

        // Emitir evento de redimensionamiento
        this.emitResizeEvent(windowElement, width || windowElement.offsetWidth, height || windowElement.offsetHeight);
    }
}


