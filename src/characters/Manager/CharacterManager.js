/**
 * Console-9: Gestor de Personajes (Placeholder)
 * Maneja personajes y NPCs del juego
 */

class CharacterManager {
    constructor() {
        this.characters = new Map();
        this.events = new Map();
    }

    init() {
        console.log('✅ CharacterManager inicializado');
        return Promise.resolve();
    }

    update() {
        // Lógica de actualización de personajes
    }

    on(eventName, callback) {
        if (!this.events.has(eventName)) {
            this.events.set(eventName, []);
        }
        this.events.get(eventName).push(callback);
    }

    trigger(eventName, data = null) {
        const callbacks = this.events.get(eventName);
        if (callbacks) {
            callbacks.forEach(callback => callback(data));
        }
    }

    processPlayerMessage(text) {
        console.log('💬 Mensaje del jugador procesado:', text);
        // Lógica de respuesta del NPC
    }

    destroy() {
        this.characters.clear();
        this.events.clear();
    }
}

// Exportar para uso en otros módulos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CharacterManager;
} else {
    window.CharacterManager = CharacterManager;
}
