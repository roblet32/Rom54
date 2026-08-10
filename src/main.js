import { DesktopSystem } from './systems/DesktopSystem.js';
import { WindowManager } from './systems/WindowManager.js';
import { ResizeManager } from './systems/ResizeManager.js';
import { FileManager } from './systems/FileManager.js';
import { ConsoleSystem } from './systems/ConsoleSystem.js';
import { BrowserSystem } from './systems/BrowserSystem.js';
import { NotepadSystem } from './systems/NotepadSystem.js';
import { MessengerSystem } from './systems/MessengerSystem.js';
import { ChatPersonalSystem } from './systems/ChatPersonalSystem.js';
import { SnakeGameSystem } from './systems/SnakeGameSystem.js';
import { AlmacenSystem } from './systems/AlmacenSystem.js';
import { ServerManager } from './systems/servers/ServerManager.js';
import { ServerManagerApp } from './systems/ServerManagerApp.js';
import { ITMissionManager } from './systems/ITMissionManager.js';
import { EmailSystem } from './systems/EmailSystem.js';
import { ProgressSystem } from './systems/ProgressSystem.js';
import { QuickSettingsSystem } from './systems/QuickSettingsSystem.js';

document.addEventListener('DOMContentLoaded', () => {
    // 0. Progression System (Must be first to check session)
    window.progressSystem = new ProgressSystem();

    // 1. Core Systems Initialization
    // DesktopSystem should be first as others might depend on its existence (though usually via window.desktopSystem)
    window.desktopSystem = new DesktopSystem();
    window.windowManager = new WindowManager();
    window.resizeManager = new ResizeManager();
    window.fileManager = new FileManager();

    // 2. Application Systems Initialization
    window.consoleSystem = new ConsoleSystem();
    window.browserSystem = new BrowserSystem();
    window.notepadSystem = new NotepadSystem();
    window.messengerSystem = new MessengerSystem();
    window.chatPersonalSystem = new ChatPersonalSystem();
    window.snakeGameSystem = new SnakeGameSystem();
    window.almacenSystem = new AlmacenSystem();

    // 2.5 Logic/Background Systems Initialization
    window.serverManager = new ServerManager();
    window.serverManagerApp = new ServerManagerApp();
    window.itMissionManager = new ITMissionManager();
    window.emailSystem = new EmailSystem();
    window.quickSettingsSystem = new QuickSettingsSystem();

    // 3. Post-Initialization Setup
    setupLoginScreen();

    // ResizeManager logic from original file
    // Hacer redimensionables todas las ventanas que tengan la clase 'resizable'
    document.querySelectorAll('.window.resizable').forEach(win => {
        window.resizeManager.makeResizable(win);
    });

    console.log('Rom54 OS Systems Initialized via Vite');
});

function setupLoginScreen() {
    const loginScreen = document.getElementById('login-screen');
    const lockScreenInfo = document.getElementById('lock-screen-info');
    const loginFormContainer = document.getElementById('login-form-container');
    const loginSubmitBtn = document.getElementById('login-submit-btn');
    const lockTime = document.getElementById('lock-time');
    const lockDate = document.getElementById('lock-date');

    const usernameInput = document.getElementById('login-username');
    const emailInput = document.getElementById('login-email');
    const passwordInput = document.getElementById('login-password');
    const userDisplay = document.getElementById('login-user-display');

    // 1. Reloj de Pantalla de Bloqueo
    const updateTime = () => {
        const now = new Date();
        if (lockTime) lockTime.textContent = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        if (lockDate) lockDate.textContent = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    };
    updateTime();
    setInterval(updateTime, 60000);

    // 2. Transición Pantalla de Bloqueo -> Formulario
    if (lockScreenInfo) {
        lockScreenInfo.addEventListener('click', () => {
            lockScreenInfo.style.display = 'none';
            loginFormContainer.style.display = 'flex';
            if (window.progressSystem.isLoggedIn) {
                userDisplay.textContent = `Hola, ${window.progressSystem.data.user.name}`;
                document.getElementById('email-input-group').style.display = 'none';
                usernameInput.style.display = 'none';
                passwordInput.focus();
            }
        });
    }

    // 3. Manejo de Login Automático o Manual
    if (window.progressSystem.isLoggedIn) {
        // Podríamos saltar el login, pero Windows 11 suele pedir el PIN/Pass
        // Para fluidez, si ya regresó, solo mostramos el botón de entrar o pedimos pass
    }

    if (loginSubmitBtn) {
        loginSubmitBtn.addEventListener('click', () => {
            const user = usernameInput.value;
            const email = emailInput.value;
            
            if (window.progressSystem.isLoggedIn) {
                // Simplemente entramos si ya hay cuenta (en el futuro validaríamos password)
                loginScreen.classList.add('hidden');
            } else {
                if (user && email) {
                    window.progressSystem.login(email, user);
                } else {
                    alert('Por favor inserta tus credenciales de empleado.');
                }
            }
        });
    }

    // Escuchar el evento de login exitoso
    window.addEventListener('progress:login', () => {
        loginScreen.classList.add('hidden');
    });

    // Si ya está logueado y el usuario quiere una experiencia rápida, ocultamos login tras 1s
    if (window.progressSystem.isLoggedIn) {
        setTimeout(() => {
            loginScreen.classList.add('hidden');
        }, 1500);
    }
}
