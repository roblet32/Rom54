import { Server } from './Server.js';

export class ServerManager {
    constructor() {
        this.servers = new Map();
        this.initializeDefaultServers();
        this.startTick();
    }

    initializeDefaultServers() {
        const defaultServers = [
            new Server('srv-01', 'web-main', '192.168.1.10', 'Servidor Web Principal'),
            new Server('srv-02', 'db-main', '192.168.1.20', 'Base de Datos (Transacciones)'),
            new Server('srv-03', 'mail-sys', '192.168.1.30', 'Servidor de Correo Interno'),
            new Server('srv-04', 'auth-node', '192.168.1.40', 'Nodo de Autenticación')
        ];

        defaultServers.forEach(srv => {
            // Indexamos doblemente para facilitar búsqueda por nombre O por IP
            this.servers.set(srv.ip, srv);
            this.servers.set(srv.name, srv);
        });
    }

    startTick() {
        // Ejecutar simulación cada 3 segundos
        setInterval(() => {
            const uniqueServers = new Set(this.servers.values());
            uniqueServers.forEach(server => server.tick());
        }, 3000);
    }

    getServer(identifier) {
        return this.servers.get(identifier); // Puede ser IP o Nombre gracias a la doble indexación
    }

    getAllServers() {
        // Filter unique servers
        return Array.from(new Set(this.servers.values()));
    }
}
