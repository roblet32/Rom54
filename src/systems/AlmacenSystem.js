export class AlmacenSystem {
    constructor() {
        this.currentSection = 'camiones';
        this.camiones = [
            {
                id: 1,
                numero: 'CAM-001',
                conductor: 'Pepe',
                ruta: 'Zona Norte',
                estado: 'En ruta',
                horaSalida: '08:00',
                horaLlegada: '18:30',
                llegado: false,
                esperando: false
            },
            {
                id: 2,
                numero: 'CAM-002',
                conductor: 'Dorl',
                ruta: 'Zona Sur',
                estado: 'En ruta',
                horaSalida: '08:15',
                horaLlegada: '18:45',
                llegado: false,
                esperando: false
            },
            {
                id: 3,
                numero: 'CAM-003',
                conductor: 'Carlos',
                ruta: 'Zona Este',
                estado: 'En ruta',
                horaSalida: '08:30',
                horaLlegada: '19:00',
                llegado: false,
                esperando: false
            },
            {
                id: 4,
                numero: 'CAM-004',
                conductor: 'María',
                ruta: 'Zona Oeste',
                estado: 'En ruta',
                horaSalida: '08:45',
                horaLlegada: '19:15',
                llegado: false,
                esperando: false
            },
            {
                id: 5,
                numero: 'CAM-005',
                conductor: 'Luis',
                ruta: 'Centro',
                estado: 'En ruta',
                horaSalida: '09:00',
                horaLlegada: '19:30',
                llegado: false,
                esperando: false
            },
            {
                id: 6,
                numero: 'CAM-006',
                conductor: 'Ana',
                ruta: 'Zona Industrial',
                estado: 'En ruta',
                horaSalida: '09:15',
                horaLlegada: '19:45',
                llegado: false,
                esperando: false
            },
            {
                id: 7,
                numero: 'CAM-007',
                conductor: 'Roberto',
                ruta: 'Zona Residencial',
                estado: 'En ruta',
                horaSalida: '09:30',
                horaLlegada: '20:00',
                llegado: false,
                esperando: false
            },
            {
                id: 8,
                numero: 'CAM-008',
                conductor: 'Elena',
                ruta: 'Zona Comercial',
                estado: 'En ruta',
                horaSalida: '09:45',
                horaLlegada: '20:15',
                llegado: false,
                esperando: false
            }
        ];

        this.empleados = [
            {
                id: 1,
                nombre: 'Tú',
                cargo: 'Control Nocturno',
                estado: 'En línea',
                ubicacion: 'Oficina',
                turno: '17:00 - 00:00',
                avatar: '👤'
            },
            {
                id: 2,
                nombre: 'Dorl',
                cargo: 'Conductor Senior',
                estado: 'En ruta',
                ubicacion: 'CAM-002',
                turno: '08:00 - 20:00',
                avatar: '👴'
            },
            {
                id: 3,
                nombre: 'Pepe',
                cargo: 'Conductor',
                estado: 'En ruta',
                ubicacion: 'CAM-001',
                turno: '08:00 - 20:00',
                avatar: '👥'
            },
            {
                id: 4,
                nombre: 'Manager',
                cargo: 'Supervisor',
                estado: 'En línea',
                ubicacion: 'Remoto',
                turno: '24/7',
                avatar: '👔'
            }
        ];

        this.sistemas = {
            puertas: { estado: 'Cerradas', activo: false },
            luces: { estado: 'Encendidas', activo: true },
            camaras: { estado: 'Activas', activo: true },
            alarmas: { estado: 'Desactivado', activo: false }
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadCamiones();
        this.loadEmpleados();
        this.loadSistemas();
        this.updateCounter();
        // this.startSimulation(); // Deshabilitado para no mostrar notificaciones en modo TI
    }

    setupEventListeners() {
        // Navegación entre secciones - Selectores específicos
        const navItems = document.querySelectorAll('#almacen-window .almacen-nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                const section = item.dataset.section;
                this.switchSection(section);
            });
        });

        // Event listeners específicos para botones de camiones
        this.setupCamionesEventListeners();

        // Event listeners específicos para controles de sistemas
        this.setupSistemasEventListeners();
    }

    setupCamionesEventListeners() {
        // Usar delegación específica dentro de la ventana del almacén
        const almacenWindow = document.getElementById('almacen-window');
        if (almacenWindow) {
            almacenWindow.addEventListener('click', (e) => {
                if (e.target.classList.contains('btn-abrir-puerta')) {
                    const camionId = parseInt(e.target.dataset.camionId);
                    this.abrirPuerta(camionId);
                }
            });
        }
    }

    setupSistemasEventListeners() {
        // Usar delegación específica dentro de la ventana del almacén
        const almacenWindow = document.getElementById('almacen-window');
        if (almacenWindow) {
            almacenWindow.addEventListener('click', (e) => {
                if (e.target.classList.contains('sistema-btn')) {
                    const action = e.target.dataset.action;
                    this.handleSystemControl(action);
                }
            });
        }
    }

    switchSection(section) {
        // Actualizar navegación - Selectores específicos
        const navItems = document.querySelectorAll('#almacen-window .almacen-nav-item');
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.section === section) {
                item.classList.add('active');
            }
        });

        // Mostrar sección correspondiente - Selectores específicos
        const sections = document.querySelectorAll('#almacen-window .almacen-section');
        sections.forEach(sec => {
            sec.classList.remove('active');
            if (sec.id === `${section}-section`) {
                sec.classList.add('active');
            }
        });

        this.currentSection = section;
    }

    loadCamiones() {
        const grid = document.getElementById('camiones-grid');
        if (!grid) return;

        grid.innerHTML = '';

        this.camiones.forEach(camion => {
            const camionElement = document.createElement('div');
            let cardClass = 'camion-card';

            if (camion.llegado) {
                cardClass += ' llegado';
            } else if (camion.esperando) {
                cardClass += ' esperando';
            }

            camionElement.className = cardClass;

            let statusClass = 'status-ruta';
            let statusText = 'En ruta';

            if (camion.llegado) {
                statusClass = 'status-llegado';
                statusText = 'Llegado';
            } else if (camion.esperando) {
                statusClass = 'status-esperando';
                statusText = 'Esperando';
            }

            let actionButton = '';
            if (camion.esperando) {
                actionButton = `<button class="almacen-btn btn-success btn-abrir-puerta" data-camion-id="${camion.id}">🚪 Abrir Puerta</button>`;
            } else if (!camion.llegado) {
                actionButton = `<button class="almacen-btn btn-primary" disabled>⏳ En ruta...</button>`;
            } else {
                actionButton = `<button class="almacen-btn btn-success" disabled>✅ Completado</button>`;
            }

            camionElement.innerHTML = `
                <div class="camion-header">
                    <div class="camion-numero">${camion.numero}</div>
                    <div class="camion-status ${statusClass}">${statusText}</div>
                </div>
                <div class="camion-info">
                    <div class="camion-info-row">
                        <span class="camion-label">Conductor:</span>
                        <span class="camion-value">${camion.conductor}</span>
                    </div>
                    <div class="camion-info-row">
                        <span class="camion-label">Ruta:</span>
                        <span class="camion-value">${camion.ruta}</span>
                    </div>
                    <div class="camion-info-row">
                        <span class="camion-label">Salida:</span>
                        <span class="camion-value">${camion.horaSalida}</span>
                    </div>
                    <div class="camion-info-row">
                        <span class="camion-label">Llegada:</span>
                        <span class="camion-value">${camion.horaLlegada}</span>
                    </div>
                </div>
                <div class="camion-actions">
                    ${actionButton}
                </div>
            `;

            grid.appendChild(camionElement);
        });
    }

    loadEmpleados() {
        const list = document.getElementById('empleados-list');
        if (!list) return;

        list.innerHTML = '';

        this.empleados.forEach(empleado => {
            const empleadoElement = document.createElement('div');
            empleadoElement.className = 'empleado-card';

            let statusClass = 'status-online';
            if (empleado.estado === 'En ruta') {
                statusClass = 'status-ruta';
            } else if (empleado.estado === 'Offline') {
                statusClass = 'status-offline';
            }

            empleadoElement.innerHTML = `
                <div class="empleado-avatar">${empleado.avatar}</div>
                <div class="empleado-info">
                    <div class="empleado-nombre">${empleado.nombre}</div>
                    <div class="empleado-cargo">${empleado.cargo}</div>
                    <div class="empleado-ubicacion">📍 ${empleado.ubicacion}</div>
                </div>
                <div class="empleado-status">
                    <div class="status-indicator ${statusClass}"></div>
                    <div class="empleado-estado">${empleado.estado}</div>
                    <div class="empleado-turno">${empleado.turno}</div>
                </div>
            `;

            list.appendChild(empleadoElement);
        });
    }

    loadSistemas() {
        const grid = document.getElementById('sistemas-grid');
        if (!grid) return;

        grid.innerHTML = '';

        const sistemasData = [
            {
                id: 'puertas',
                nombre: 'Puertas Estacionamiento',
                icono: '🚪',
                controles: [
                    { action: 'abrir-puertas', texto: 'Abrir', clase: 'btn-success' },
                    { action: 'cerrar-puertas', texto: 'Cerrar', clase: 'btn-danger' }
                ]
            },
            {
                id: 'luces',
                nombre: 'Luces Estacionamiento',
                icono: '💡',
                controles: [
                    { action: 'encender-luces', texto: 'Encender', clase: 'btn-success' },
                    { action: 'apagar-luces', texto: 'Apagar', clase: 'btn-warning' }
                ]
            },
            {
                id: 'camaras',
                nombre: 'Cámaras de Seguridad',
                icono: '📹',
                controles: [
                    { action: 'ver-camaras', texto: 'Ver', clase: 'btn-primary' }
                ]
            },
            {
                id: 'alarmas',
                nombre: 'Sistema de Alarmas',
                icono: '🚨',
                controles: [
                    { action: 'activar-alarma', texto: 'Activar', clase: 'btn-danger' },
                    { action: 'desactivar-alarma', texto: 'Desactivar', clase: 'btn-success' }
                ]
            }
        ];

        sistemasData.forEach(sistema => {
            const sistemaData = this.sistemas[sistema.id];
            const statusClass = sistemaData.activo ? 'status-activo' : 'status-inactivo';

            const controlesHTML = sistema.controles.map(control =>
                `<button class="almacen-btn ${control.clase} sistema-btn" data-action="${control.action}">${control.texto}</button>`
            ).join('');

            const sistemaElement = document.createElement('div');
            sistemaElement.className = 'sistema-card';
            sistemaElement.innerHTML = `
                <div class="sistema-header">
                    <div class="sistema-icon">${sistema.icono}</div>
                    <div class="sistema-name">${sistema.nombre}</div>
                </div>
                <div class="sistema-controls">
                    ${controlesHTML}
                </div>
                <div class="sistema-status ${statusClass}">${sistemaData.estado}</div>
            `;

            grid.appendChild(sistemaElement);
        });
    }

    updateCounter() {
        const llegados = this.camiones.filter(c => c.llegado).length;
        const total = this.camiones.length;

        const llegadosElement = document.getElementById('camiones-llegados');
        const totalElement = document.getElementById('camiones-totales');

        if (llegadosElement) llegadosElement.textContent = llegados;
        if (totalElement) totalElement.textContent = total;

        // Verificar si todos los camiones han llegado
        if (llegados === total && total > 0) {
            this.turnoCompletado();
        }
    }

    startSimulation() {
        // Simular llegada de camiones
        this.camiones.forEach((camion, index) => {
            const delay = (index + 1) * 30000 + Math.random() * 60000; // Entre 30-90 segundos
            setTimeout(() => {
                this.camionLlega(camion.id);
            }, delay);
        });
    }

    camionLlega(camionId) {
        const camion = this.camiones.find(c => c.id === camionId);
        if (camion && !camion.llegado) {
            camion.esperando = true;
            camion.estado = 'Esperando';

            this.loadCamiones();
            this.showNotification(`🚛 ${camion.numero} ha llegado al almacén. ¡Abre la puerta!`);
        }
    }

    abrirPuerta(camionId) {
        const camion = this.camiones.find(c => c.id === camionId);
        if (camion && camion.esperando) {
            camion.esperando = false;
            camion.llegado = true;
            camion.estado = 'Llegado';
            camion.horaLlegada = this.getCurrentTime();

            this.loadCamiones();
            this.updateCounter();

            this.showNotification(`✅ ${camion.numero} ha entrado al almacén`);

            // Actualizar estado de las puertas
            this.sistemas.puertas.estado = 'Abiertas';
            this.sistemas.puertas.activo = true;
            this.loadSistemas();

            // Cerrar puertas después de 5 segundos
            setTimeout(() => {
                this.sistemas.puertas.estado = 'Cerradas';
                this.sistemas.puertas.activo = false;
                this.loadSistemas();
                this.showNotification('🚪 Puertas cerradas automáticamente');
            }, 5000);
        }
    }

    handleSystemControl(action) {
        switch (action) {
            case 'abrir-puertas':
                this.sistemas.puertas.estado = 'Abiertas';
                this.sistemas.puertas.activo = true;
                this.showNotification('🚪 Puertas del estacionamiento abiertas');
                break;
            case 'cerrar-puertas':
                this.sistemas.puertas.estado = 'Cerradas';
                this.sistemas.puertas.activo = false;
                this.showNotification('🚪 Puertas del estacionamiento cerradas');
                break;
            case 'encender-luces':
                this.sistemas.luces.estado = 'Encendidas';
                this.sistemas.luces.activo = true;
                this.showNotification('💡 Luces del estacionamiento encendidas');
                break;
            case 'apagar-luces':
                this.sistemas.luces.estado = 'Apagadas';
                this.sistemas.luces.activo = false;
                this.showNotification('💡 Luces del estacionamiento apagadas');
                break;
            case 'ver-camaras':
                this.showNotification('📹 Accediendo a cámaras de seguridad...');
                break;
            case 'activar-alarma':
                this.sistemas.alarmas.estado = 'Activado';
                this.sistemas.alarmas.activo = true;
                this.showNotification('🚨 Sistema de alarmas activado');
                break;
            case 'desactivar-alarma':
                this.sistemas.alarmas.estado = 'Desactivado';
                this.sistemas.alarmas.activo = false;
                this.showNotification('🚨 Sistema de alarmas desactivado');
                break;
        }

        this.loadSistemas();
    }

    turnoCompletado() {
        this.showNotification('🎉 ¡Turno completado! Todos los camiones han llegado al almacén.');

        // Mensaje del Manager
        setTimeout(() => {
            this.showNotification('👔 Manager: Excelente trabajo. Has completado tu turno nocturno exitosamente.');
        }, 3000);
    }

    showNotification(message) {
        // Crear notificación temporal
        const notification = document.createElement('div');
        notification.className = 'almacen-notification';
        notification.textContent = message;

        document.body.appendChild(notification);

        // Remover después de 4 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 4000);
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}
