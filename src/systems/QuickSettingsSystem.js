export class QuickSettingsSystem {
    constructor() {
        this.isOpen = false;
        this.wallpapers = [
            { id: 0, name: 'Default Grid', url: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>', type: 'svg' },
            { id: 1, name: 'Windows 11 Bloom', url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', type: 'image' },
            { id: 2, name: 'Abstract Blue', url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', type: 'image' },
            { id: 3, name: 'Dark Mountain', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', type: 'image' },
            { id: 4, name: 'Neon City', url: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', type: 'image' },
            { id: 5, name: 'Minimalist Wave', url: 'https://images.unsplash.com/photo-1477346611705-65d1883cee1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', type: 'image' }
        ];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderWallpapers();
        this.applySavedSettings();
    }

    setupEventListeners() {
        const trigger = document.getElementById('quick-settings-trigger');
        const panel = document.getElementById('quick-settings');
        const logoutBtn = document.getElementById('qs-logout-btn');

        if (trigger && panel) {
            trigger.addEventListener('click', (e) => {
                e.stopPropagation();
                this.togglePanel();
            });

            // Cerrar al hacer clic fuera
            document.addEventListener('click', (e) => {
                if (this.isOpen && !panel.contains(e.target) && !trigger.contains(e.target)) {
                    this.togglePanel(false);
                }
            });
        }

        if (logoutBtn && window.progressSystem) {
            logoutBtn.addEventListener('click', () => {
                if (confirm('¿Cerrar sesión y reiniciar sistema?')) {
                    window.progressSystem.logout();
                }
            });
        }

        // Actualizar nombre de usuario en el panel cuando haya login
        window.addEventListener('progress:login', (e) => {
            const qsUsername = document.getElementById('qs-username');
            if (qsUsername) qsUsername.textContent = e.detail.name;
        });
    }

    togglePanel(force) {
        const panel = document.getElementById('quick-settings');
        if (!panel) return;

        this.isOpen = force !== undefined ? force : !this.isOpen;
        
        if (this.isOpen) {
            panel.classList.add('show');
            // Actualizar nombre por si acaso
            if (window.progressSystem && window.progressSystem.data) {
                const qsUsername = document.getElementById('qs-username');
                if (qsUsername) qsUsername.textContent = window.progressSystem.data.user.name;
            }
        } else {
            panel.classList.remove('show');
        }
    }

    renderWallpapers() {
        const grid = document.getElementById('wallpaper-grid');
        if (!grid) return;

        grid.innerHTML = '';
        this.wallpapers.forEach(wp => {
            const thumb = document.createElement('div');
            thumb.className = 'wp-thumb';
            thumb.title = wp.name;
            thumb.style.backgroundImage = wp.type === 'svg' ? `url('${wp.url}')` : `url('${wp.url}')`;
            
            // Si es el actual, marcar como activo
            const currentWpId = window.progressSystem?.data?.settings?.wallpaper || 0;
            if (wp.id === currentWpId) thumb.classList.add('active');

            thumb.addEventListener('click', () => {
                this.setWallpaper(wp.id);
            });

            grid.appendChild(thumb);
        });
    }

    setWallpaper(id) {
        const wp = this.wallpapers.find(w => w.id === id);
        if (!wp) return;

        const desktop = document.querySelector('.desktop');
        if (desktop) {
            desktop.style.backgroundImage = `url('${wp.url}')`;
            desktop.style.backgroundSize = wp.type === 'image' ? 'cover' : '';
            desktop.style.backgroundPosition = 'center';
            
            // Persistencia
            if (window.progressSystem && window.progressSystem.data) {
                window.progressSystem.data.settings.wallpaper = id;
                window.progressSystem.save();
            }

            // Actualizar UI
            document.querySelectorAll('.wp-thumb').forEach((t, index) => {
                t.classList.toggle('active', index === id);
            });

            console.log(`Fondo cambiado a: ${wp.name}`);
        }
    }

    applySavedSettings() {
        if (window.progressSystem && window.progressSystem.data && window.progressSystem.data.settings) {
            const savedWpId = window.progressSystem.data.settings.wallpaper || 0;
            setTimeout(() => this.setWallpaper(savedWpId), 100);
        }
    }
}
