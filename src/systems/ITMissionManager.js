export class ITMissionManager {
    constructor() {
        this.activeMissions = [];
        this.missionIdCounter = 1;
        this.init();
    }

    init() {
        // Retrasar el inicio para asegurarse de que todos los sistemas estén cargados
        setTimeout(() => {
            this.startMissionLoop();
        }, 5000); // Empezar a generar misiones después de 5 segundos
    }

    startMissionLoop() {
        // Bucle de comprobación (cada 5 segundos)
        setInterval(() => {
            this.checkActiveMissions();
        }, 5000);

        // Bucle de generación (cada 30 a 60 segundos si hay menos de 3 misiones)
        const generateMission = () => {
            if (this.activeMissions.length < 1) {
                this.createNewMission();
            }
            const nextDelay = 30000 + Math.random() * 30000;
            setTimeout(generateMission, nextDelay);
        };

        generateMission();
    }

    createNewMission() {
        if (!window.serverManager || !window.messengerSystem) return;

        const servers = window.serverManager.getAllServers();
        // Filtrar servidores que ya tengan una misión activa
        const availableServers = servers.filter(s => !this.activeMissions.some(m => m.serverId === s.id));
        
        if (availableServers.length === 0) return;

        const server = availableServers[Math.floor(Math.random() * availableServers.length)];
        const missionType = Math.random() > 0.5 ? 'high_ram' : 'offline';
        
        const mission = {
            id: this.missionIdCounter++,
            serverId: server.id,
            serverIp: server.ip,
            serverName: server.name,
            type: missionType,
            status: 'open'
        };

        this.activeMissions.push(mission);
        this.applyMissionEffect(mission);
        this.notifyUser(mission);
    }

    applyMissionEffect(mission) {
        const server = window.serverManager.getServer(mission.serverIp);
        if (!server) return;

        if (mission.type === 'high_ram') {
            server.resources.ram = 99;
        } else if (mission.type === 'offline') {
            server.status = 'offline';
        }
        
        // Refrescar NOC UI si está abierto
        if (window.serverManagerApp) {
            window.serverManagerApp.renderServers();
        }
    }

    notifyUser(mission) {
        if (!window.messengerSystem) return;

        const contactOriginal = window.messengerSystem.currentContact;
        window.messengerSystem.currentContact = 'sistema'; // Simulamos enviar por el contacto de sistema
        
        let message = '';
        if (mission.type === 'high_ram') {
            message = `[ALERTA TICKET #${mission.id}] El servidor ${mission.serverName} (${mission.serverIp}) reporta un uso de RAM del 99%. Por favor, ingresa al NOC o la consola y realiza un Flush de caché.`;
        } else if (mission.type === 'offline') {
            message = `[ALERTA TICKET #${mission.id}] El servidor ${mission.serverName} (${mission.serverIp}) ha dejado de responder (OFFLINE). Se requiere un Reboot inmediato.`;
        }

        window.messengerSystem.addMessage('received', message);
        window.messengerSystem.currentContact = contactOriginal; // Restauramos
        
        // Notificación del sistema web
        window.messengerSystem.showNotification('Nuevo Ticket de Soporte TI');
        
        // Resaltar en la barra de tareas
        if (window.desktopSystem) {
            const taskbarIcon = document.querySelector('[data-app="messenger"]');
            if (taskbarIcon && taskbarIcon.style.display !== 'none') {
                taskbarIcon.style.color = '#ff4444';
                setTimeout(() => { taskbarIcon.style.color = ''; }, 3000);
            }
        }
    }

    checkActiveMissions() {
        if (!window.serverManager || !window.messengerSystem) return;

        for (let i = this.activeMissions.length - 1; i >= 0; i--) {
            const mission = this.activeMissions[i];
            const server = window.serverManager.getServer(mission.serverIp);
            
            if (!server) continue;

            let isResolved = false;

            if (mission.type === 'high_ram' && server.resources.ram < 80) {
                isResolved = true;
            } else if (mission.type === 'offline' && server.status === 'online') {
                isResolved = true;
            }

            if (isResolved) {
                this.resolveMission(mission);
                this.activeMissions.splice(i, 1);
            }
        }
    }

    resolveMission(mission) {
        const contactOriginal = window.messengerSystem.currentContact;
        window.messengerSystem.currentContact = 'sistema';
        
        const message = `[TICKET #${mission.id} RESUELTO] Confirmado. El servidor ${mission.serverName} ha vuelto a parámetros normales. ¡Buen trabajo!`;
        window.messengerSystem.addMessage('received', message);
        
        window.messengerSystem.currentContact = contactOriginal;
        
        if (window.consoleSystem) {
            window.consoleSystem.printLine(`[SISTEMA] Ticket #${mission.id} resuelto satisfactoriamente.`, 'success');
        }
    }
}
