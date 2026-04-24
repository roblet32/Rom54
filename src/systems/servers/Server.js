export class Server {
    constructor(id, name, ip, role) {
        this.id = id;
        this.name = name;
        this.ip = ip;
        this.role = role;
        this.status = 'online'; // online, offline, warning
        this.resources = {
            cpu: Math.floor(Math.random() * 20) + 10, // Base 10-30%
            ram: Math.floor(Math.random() * 40) + 20, // Base 20-60%
            disk: Math.floor(Math.random() * 50) + 30 // Base 30-80%
        };
        this.uptime = 0;
        this.logs = [];
    }

    tick() {
        if (this.status === 'offline') return;

        this.uptime++;

        // Simular fluctuación de recursos en cada tick
        this.resources.cpu += (Math.random() * 10) - 5;
        this.resources.ram += (Math.random() * 4) - 2;

        // Mantener límites naturales (1% a 100%)
        this.resources.cpu = Math.max(1, Math.min(100, this.resources.cpu));
        this.resources.ram = Math.max(5, Math.min(100, this.resources.ram));

        // Generar logs aleatorios para ambientación y gameplay
        if (Math.random() < 0.3) {
            const types = ['INFO', 'INFO', 'WARN', 'SYSTEM'];
            const type = types[Math.floor(Math.random() * types.length)];
            const msgs = [
                'Sincronización de subsistema completada.',
                'Pico de uso de memoria gestionado correctamente.',
                'Limpiando caché de sesiones en memoria.',
                'Ping de mantenimiento recibido.',
                'Intento de conexión en puerto bloqueado.',
                'Rutas de red optimizadas.',
                'Actualización de paquetes de datos exitosa.'
            ];

            if (this.id === 'srv-03' && Math.random() < 0.1) {
                this.addLog('ANOMALÍA: Extracción de datos cifrada no autorizada en progreso...', 'CRITICAL');
            } else {
                this.addLog(msgs[Math.floor(Math.random() * msgs.length)], type);
            }
        }
    }

    addLog(message, type = 'INFO') {
        const timestamp = new Date().toISOString().substring(11, 19);
        this.logs.push(`[${timestamp}] [${type}] ${message}`);
        if (this.logs.length > 50) this.logs.shift(); // Mantener solo los últimos 50 logs para memoria
    }
}
