export class ServerManagerApp {
    constructor() {
        this.updateInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Al abrir la app, iniciar el loop de actualización
        const nocIcons = document.querySelectorAll('[data-app="servermanager"]');
        nocIcons.forEach(icon => {
            icon.addEventListener('click', () => {
                if (window.desktopSystem) {
                    window.desktopSystem.openApp('servermanager');
                    this.startMonitoring();
                }
            });
        });

        // Al cerrar o minimizar, podríamos detener el loop si quisiéramos ahorrar recursos,
        // pero por ahora lo dejamos corriendo mientras la ventana esté activa.
        
        const refreshBtn = document.getElementById('noc-refresh-btn');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.renderServers());
        }
    }

    startMonitoring() {
        this.renderServers();
        if (this.updateInterval) clearInterval(this.updateInterval);
        this.updateInterval = setInterval(() => {
            if (document.getElementById('servermanager-window').style.display !== 'none') {
                this.renderServers();
            }
        }, 2000); // Actualiza cada 2 segundos
    }

    renderServers() {
        if (!window.serverManager) return;
        const servers = window.serverManager.getAllServers();
        const grid = document.getElementById('noc-server-grid');
        if (!grid) return;

        grid.innerHTML = '';

        servers.forEach(server => {
            const card = document.createElement('div');
            card.className = 'server-card';
            
            const statusClass = server.status === 'online' ? 'status-online' : 'status-offline';
            const statusText = server.status.toUpperCase();
            
            card.innerHTML = `
                <div class="server-card-header">
                    <div class="server-title">🖥️ ${server.name} <span style="font-size: 12px; color: #888;">(${server.ip})</span></div>
                    <div class="status-badge ${statusClass}">${statusText}</div>
                </div>
                
                ${this.createResourceBar('CPU', server.resources.cpu)}
                ${this.createResourceBar('RAM', server.resources.ram)}
                ${this.createResourceBar('Disco', server.resources.disk)}
                
                <div class="server-actions">
                    <button class="action-btn" onclick="window.serverManagerApp.runAction('${server.ip}', 'flush')">Flush Caché</button>
                    <button class="action-btn" onclick="window.serverManagerApp.runAction('${server.ip}', 'reboot')">Reboot</button>
                    <button class="action-btn danger" onclick="window.serverManagerApp.runAction('${server.ip}', 'shutdown')">Shutdown</button>
                </div>
            `;
            grid.appendChild(card);
        });
    }

    createResourceBar(label, value) {
        const val = Math.round(value);
        let colorClass = 'fill-safe';
        if (val > 70) colorClass = 'fill-warn';
        if (val > 90) colorClass = 'fill-danger';

        return `
            <div class="resource-bar-container">
                <div class="resource-label">
                    <span>${label}</span>
                    <span>${val}%</span>
                </div>
                <div class="resource-bar-bg">
                    <div class="resource-bar-fill ${colorClass}" style="width: ${val}%"></div>
                </div>
            </div>
        `;
    }

    runAction(serverIp, action) {
        const server = window.serverManager.getServer(serverIp);
        if (!server) return;

        // Simulamos el comando en la consola global si existe
        if (window.consoleSystem) {
            window.consoleSystem.printLine(`[NOC] Ejecutando ${action} en ${server.ip}...`, 'command');
            
            if (action === 'flush') {
                window.consoleSystem.flushServer([server.ip]);
            } else if (action === 'reboot') {
                window.consoleSystem.rebootServer([server.ip]);
            } else if (action === 'shutdown') {
                window.consoleSystem.shutdownServer([server.ip]);
            }
            
            setTimeout(() => this.renderServers(), 1500);
        }
    }
}
