export class ProgressSystem {
    constructor() {
        this.STORAGE_KEY = 'rom54_progress';
        this.PROGRESS_VERSION = '1.0';
        this.data = this.load();
        
        this.isLoggedIn = false;
        this.init();
    }

    init() {
        // Al instanciar, verificamos si ya existe una sesión activa
        if (this.data && this.data.user && this.data.user.email) {
            this.isLoggedIn = true;
        }
    }

    load() {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error('Error parsing progress data:', e);
                return this.getInitialData();
            }
        }
        return null; // No hay progreso previo
    }

    getInitialData(email, name) {
        return {
            version: this.PROGRESS_VERSION,
            user: {
                email: email || '',
                name: name || 'Invitado',
                employeeId: 'EMP-' + Math.floor(Math.random() * 9000 + 1000),
                level: 1,
                created: new Date().toISOString()
            },
            storyFlags: {
                first_login: true,
                tutorial_completed: false,
                hacker_lvl1_unlocked: false,
                secret_ip_found: false,
                manager_alert_received: false
            },
            stats: {
                commandsRun: 0,
                serversMaintenance: 0,
                puzzlesSolved: 0
            },
            settings: {
                wallpaper: 0
            },
            lastActive: new Date().toISOString()
        };
    }

    login(email, name) {
        if (!email || !name) return false;
        
        this.data = this.getInitialData(email, name);
        this.save();
        this.isLoggedIn = true;
        
        // Disparar evento de éxito para que main.js sepa que debe ocultar el login
        const event = new CustomEvent('progress:login', { detail: this.data.user });
        window.dispatchEvent(event);
        
        console.log(`Usuario ${name} registrado con éxito.`);
        return true;
    }

    unlockFlag(flagName) {
        if (!this.data || !this.data.storyFlags) return;
        
        if (!this.data.storyFlags[flagName]) {
            this.data.storyFlags[flagName] = true;
            this.save();
            
            // Disparar evento para que otros sistemas (Email/Chat) reaccionen
            const event = new CustomEvent('progress:flag_unlocked', { 
                detail: { flag: flagName, data: this.data } 
            });
            window.dispatchEvent(event);
            
            console.log(`[HISTORIA] Flag desbloqueada: ${flagName}`);
        }
    }

    isUnlocked(flagName) {
        return this.data && this.data.storyFlags && this.data.storyFlags[flagName];
    }

    incrementStat(statName) {
        if (this.data && this.data.stats && this.data.stats[statName] !== undefined) {
            this.data.stats[statName]++;
            this.save();
        }
    }

    save() {
        if (this.data) {
            this.data.lastActive = new Date().toISOString();
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.data));
        }
    }

    logout() {
        localStorage.removeItem(this.STORAGE_KEY);
        this.data = null;
        this.isLoggedIn = false;
        window.location.reload(); // Recargar para volver al login
    }
}
