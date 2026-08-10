export class ConsoleSystem {
    constructor() {
        this.commandHistory = [];
        this.historyIndex = -1;
        this.connectedServer = null;
        this.userLevel = 1;
        this.commands = {
            help: this.showHelp.bind(this),
            clear: this.clearConsole.bind(this),
            cls: this.clearConsole.bind(this), // Alias para clear
            date: this.showDate.bind(this),
            time: this.showTime.bind(this),
            echo: this.echo.bind(this),
            ls: this.listFiles.bind(this),
            whoami: this.whoami.bind(this),
            system: this.systemInfo.bind(this),
            messenger: this.openMessenger.bind(this),
            files: this.openFiles.bind(this),
            browser: this.openBrowser.bind(this),
            notepad: this.openNotepad.bind(this),
            fs: this.showFileSystemInfo.bind(this),
            filesystem: this.showFileSystemInfo.bind(this),
            stats: this.showFileSystemStats.bind(this),
            ping: this.pingServer.bind(this),
            'server-status': this.showServerStatus.bind(this),
            format: this.formatSystem.bind(this),
            scan: this.scanNetwork.bind(this),
            nmap: this.scanNetwork.bind(this),
            ssh: this.connectSSH.bind(this),
            connect: this.connectSSH.bind(this),
            exit: this.disconnectSSH.bind(this),
            logs: this.showLogs.bind(this),
            tail: this.showLogs.bind(this),
            su: this.switchUser.bind(this),
            shutdown: this.shutdownServer.bind(this),
            flush: this.flushServer.bind(this),
            defrag: this.defragServer.bind(this),
            reboot: this.rebootServer.bind(this),
            backup: this.backupServer.bind(this),
            explore: (args) => {
                if (args.length > 0) {
                    this.exploreFolder(args[0]);
                } else {
                    this.printLine('Uso: explore <ruta>', 'error');
                }
            },
            info: (args) => {
                if (args.length > 0) {
                    this.showFileInfo(args[0]);
                } else {
                    this.printLine('Uso: info <archivo>', 'error');
                }
            }
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.printWelcome();
    }

    setupEventListeners() {
        const input = document.getElementById('console-input');
        if (input) {
            input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.executeCommand(input.value);
                    input.value = '';
                }
            });
        }
    }

    printWelcome() {
        const asciiArt = `
 ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣤⣤⣤⣤⣤⣤⣤⣄⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠉⠉⠛⠻⠿⢿⣿⣿⣿⣿⣿⣶⣤⣀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⠻⣿⣿⣿⣿⣿⣿⣶⣄⡀⠀⠀⠀⠀           ==================================================
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣷⣤⣀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠙⢿⣿⣿⣿⣿⣿⣿⣦⡀⠀⠀⠀⠀           user@DESKTOP-LV0K4CL
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⣿⣿⣷⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣀⣀⣀⣀⣀⣙⢿⣿⣿⣿⣿⣿⣿⣦⡀⠀⠀⠀⠀⠀     --------------------------------------------------
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢿⣿⣿⣿⣿⣿⣿⣿⣿⣶⣶⣶⣶⣿⣿⣿⣿⣿⣿⣿⣿⣿⠀⠻⣿⣿⣿⣿⣿⣿⣿⣄⠀⠀⠀⠀     OS      : Misfactory larus 14 Pro
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠇⠀⠀⢹⣿⣿⣿⣿⣿⣿⣿⣆⠀⠀⠀     Host    : 789400398842
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣿⣿⣿⣿⡟⠹⠿⠟⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡏⠀⠀⠀⠀⢿⣿⣿⣿⣿⣿⣿⣿⡆⠀⠀     Kernel  : 20.0.56993
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡿⠋⡬⢿⣿⣷⣤⣤⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⠀⠀⠀⠀⠀⠸⣿⣿⣿⣿⣿⣿⣿⣿⡀⠀     Uptime  : 21d, 6h, 34m
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠰⡇⢸⡇⢸⣿⣿⣿⠟⠁⢀⣬⢽⣿⣿⣿⣿⣿⣿⠋⠀⠀⠀⠀⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⣿⣧⠀     Shell   : PowerShell 7.5.4
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣼⣧⣈⣛⣿⣿⣿⡇⠀⠀⣾⠁⢀⢻⣿⣿⣿⣿⠇⠀⠀⠀⠀⠀⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿       CPU     : Intel(R) Core(TM) i7-8650U CPU @ 1.90GHz
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢹⣿⣿⣿⣿⣿⣿⣧⣄⣀⠙⠷⢋⣼⣿⣿⣿⡟⠀⠀⠀⠀⠀⠀⠀⠀⢀⣿⣿⣿⣿⣿⣿⣿⣿⣿⡇     GPU     : Intel(R) UHD Graphics 620
⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣿⣿⣿⣿⡟⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⡇     Memory  : 13.09 GiB / 15.84 GiB (83%)
⣿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⠻⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡟⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠁     Disk    : 754.76 GiB / 952.9 GiB (79%)
⣿⣿⡄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠘⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⡀⠀⠀⠀⠀⠀⠀⢀⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠀    ==================================================
⠸⣿⣿⣄⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⡀⠀⠀⠀⢀⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠃⠀
⠀⢹⣿⣿⣧⡀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢸⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣷⣄⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠏⠀⠀
⠀⠀⠹⣿⣿⣿⣷⣄⠀⠀⠀⠀⠀⠀⠀⠀⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠏⠀⠀⠀
⠀⠀⠀⠙⣿⣿⣿⣿⣿⣶⣤⣀⠀⠀⠀⠀⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠋⠀⠀⠀⠀
⠀⠀⠀⠀⠈⠻⣿⣿⣿⣿⣿⣿⣿⣷⣶⣶⣾⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⠁⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠉⠻⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠟⠁⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠈⠛⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠿⠋⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠙⠻⠿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡿⠿⠛⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠈⠉⠉⠛⠛⠛⠛⠛⠛⠛⠋⠉⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀

Loading personal and system profiles took 2054ms.
`;

        // Print ascii art preserving spaces with a pre tag
        const output = document.getElementById('console-output');
        if (output) {
            const pre = document.createElement('pre');
            pre.innerHTML = asciiArt.substring(1); // Remove first newline
            output.appendChild(pre);
        }

        this.printLine('Bienvenido a la Consola de Comandos', 'info');
        this.printLine('Escribe "help" para ver los comandos disponibles', 'info');
        this.printLine('', 'normal');
        this.printPrompt();
    }

    executeCommand(input) {
        const trimmedInput = input.trim();
        if (!trimmedInput) {
            this.printPrompt();
            return;
        }

        this.commandHistory.push(trimmedInput);
        this.printLine(`PS C:\\Users\\rosblet> ${trimmedInput}`, 'command');

        const parts = trimmedInput.split(' ');
        const command = parts[0].toLowerCase();
        const args = parts.slice(1);

        let isAsync = false;

        if (this.commands[command]) {
            try {
                isAsync = this.commands[command](args) === true;
            } catch (error) {
                this.printLine(`Error: ${error.message}`, 'error');
            }
        } else {
            this.printLine(`Comando no encontrado: ${command}`, 'error');
            this.printLine('Escribe "help" para ver los comandos disponibles.', 'info');
        }

        if (!isAsync) {
            this.printPrompt();
        }

        // Forzar scroll después de ejecutar comando
        setTimeout(() => {
            const output = document.getElementById('console-output');
            if (output) {
                output.scrollTop = output.scrollHeight;
            }
        }, 100);
    }

    printLine(text, type = 'normal') {
        const output = document.getElementById('console-output');
        if (output) {
            const line = document.createElement('div');
            line.className = `console-line ${type}`;

            switch (type) {
                case 'error':
                    line.style.color = '#ff6b6b';
                    break;
                case 'success':
                    line.style.color = '#51cf66';
                    break;
                case 'info':
                    line.style.color = '#74c0fc';
                    break;
                case 'command':
                    line.style.color = '#ffd43b';
                    break;
                default:
                    line.style.color = '#ff6bdf'; /* Rosa claro */
            }

            line.textContent = text;
            output.appendChild(line);

            // Scroll simple y directo
            output.scrollTop = output.scrollHeight;

            // Limitar el número de líneas para evitar problemas de rendimiento
            this.limitConsoleLines(output);
        }
    }

    scrollToBottom(element) {
        // Scroll simple y directo
        element.scrollTop = element.scrollHeight;
    }

    limitConsoleLines(output) {
        const maxLines = 1000; // Máximo 1000 líneas
        const lines = output.querySelectorAll('.console-line');

        if (lines.length > maxLines) {
            // Eliminar las líneas más antiguas
            const linesToRemove = lines.length - maxLines;
            for (let i = 0; i < linesToRemove; i++) {
                if (lines[i]) {
                    lines[i].remove();
                }
            }
        }
    }

    printPrompt() {
        const output = document.getElementById('console-output');
        if (output) {
            const prompt = document.createElement('div');
            prompt.className = 'console-line prompt-line';

            let promptText = 'PS C:\\Users\\rosblet&gt;';
            if (this.connectedServer) {
                const user = this.userLevel >= 2 ? 'root' : 'admin';
                promptText = `${user}@${this.connectedServer.ip}&gt;`;
            }

            prompt.innerHTML = `<span style="color: #cccccc; font-family: 'Cascadia Code', 'Consolas', monospace;">${promptText}</span>`;
            output.appendChild(prompt);
            output.scrollTop = output.scrollHeight;
        }
    }

    showHelp() {
        this.printLine('Comandos disponibles:', 'info');
        this.printLine('  help        - Mostrar esta ayuda');
        this.printLine('  clear/cls   - Limpiar consola');
        this.printLine('  date        - Mostrar fecha actual');
        this.printLine('  time        - Mostrar hora actual');
        this.printLine('  echo [text] - Mostrar texto');
        this.printLine('  ls          - Listar archivos');
        this.printLine('  whoami      - Información del usuario');
        this.printLine('  system      - Información del sistema');
        this.printLine('  messenger   - Abrir aplicación de mensajería');
        this.printLine('  files       - Abrir gestor de archivos');
        this.printLine('  browser     - Abrir navegador web');
        this.printLine('  notepad     - Abrir bloc de notas');
        this.printLine('');
        this.printLine('Comandos de Servidores y Red:', 'info');
        this.printLine('  ping <host> - Verificar latencia de un servidor');
        this.printLine('  scan        - Escanear la red en busca de nodos vivos');
        this.printLine('  server-status <host|all> - Monitorear recursos de servidor(es)');
        this.printLine('  ssh <ip>    - Conectarse remotamente a un nodo');
        this.printLine('  exit        - Cerrar conexión remota');
        this.printLine('  logs <host> - Leer registros del sistema de un nodo');
        this.printLine('  su <user> <pass> - Escalar privilegios administrativos');
        this.printLine('  shutdown <host>  - Apagar un nodo remoto (Requiere Nivel 2)');
        this.printLine('');
        this.printLine('Comandos de Mantenimiento T.I.:', 'info');
        this.printLine('  flush <host>  - Vaciar memoria caché (reduce uso de RAM)');
        this.printLine('  defrag <host> - Optimizar sectores del disco duro');
        this.printLine('  reboot <host> - Encender un nodo que se encuentra OFFLINE');
        this.printLine('  backup <host> - Crear copia de seguridad en red');
        this.printLine('');
        this.printLine('Comandos del sistema de archivos:', 'info');
        this.printLine('  fs          - Mostrar información del sistema de archivos');
        this.printLine('  stats       - Mostrar estadísticas del sistema');
        this.printLine('  explore     - Explorar una carpeta específica');
        this.printLine('  info        - Mostrar información de un archivo');
        this.printLine('  format      - Formatear el PC (Borra todos los archivos guardados)');
        this.printLine('');
        this.printLine('Aplicaciones disponibles:', 'info');
        this.printLine('  📟 Consola de comandos');
        this.printLine('  💬 Mensajería');
        this.printLine('  📁 Gestor de archivos');
        this.printLine('  🌐 Navegador web');
        this.printLine('  📝 Bloc de notas');
        this.printLine('  🐍 Snake Game');
        this.printLine('  🏪 Almacén');
        this.printLine('');
        this.printLine('Consejos:', 'info');
        this.printLine('  - El scroll es automático, pero puedes usar la rueda del mouse');
        this.printLine('  - Los mensajes antiguos se eliminan automáticamente para mejor rendimiento');
        this.printLine('  - Usa "files" para explorar el sistema de archivos');
        this.printLine('  - Usa "fs" para ver la estructura completa del sistema');
        this.printLine('  - Usa "explore <ruta>" para explorar carpetas específicas');
    }

    clearConsole() {
        const output = document.getElementById('console-output');
        if (output) {
            output.innerHTML = '';
        }
    }

    showDate() {
        const date = new Date();
        this.printLine(`Fecha actual: ${date.toLocaleDateString('es-ES')}`, 'info');
    }

    showTime() {
        const time = new Date();
        this.printLine(`Hora actual: ${time.toLocaleTimeString('es-ES')}`, 'info');
    }

    echo(args) {
        if (args.length > 0) {
            this.printLine(args.join(' '), 'normal');
        } else {
            this.printLine('Uso: echo [texto]', 'error');
        }
    }

    listFiles() {
        this.printLine('📁 Estructura del Sistema de Archivos:', 'info');

        if (window.fileManager) {
            const structure = window.fileManager.getStructureTree();
            this.printLine(structure, 'normal');
        } else {
            this.printLine('  📁 archives/');
            this.printLine('    📁 mi-PC/');
            this.printLine('      📁 documents/');
            this.printLine('      📁 downloads/');
            this.printLine('      📁 music/');
            this.printLine('      📁 pictures/');
            this.printLine('      📁 videos/');
        }
    }

    whoami() {
        this.printLine('Información del usuario:', 'info');
        this.printLine('  Usuario: Usuario del Sistema');
        this.printLine('  Sistema: Simulador de Escritorio v1.0');
        this.printLine('  Navegador: ' + navigator.userAgent.split(' ')[0], 'normal');
    }

    systemInfo() {
        this.printLine('Información del sistema:', 'info');
        this.printLine(`  Plataforma: ${navigator.platform}`, 'normal');
        this.printLine(`  Resolución: ${screen.width}x${screen.height}`, 'normal');
        this.printLine(`  Color depth: ${screen.colorDepth} bits`, 'normal');
    }

    openMessenger() {
        this.printLine('Abriendo aplicación de mensajería...', 'info');
        if (window.desktopSystem) {
            window.desktopSystem.openApp('messenger');
        }
    }

    openFiles() {
        this.printLine('Abriendo gestor de archivos...', 'info');
        if (window.desktopSystem) {
            window.desktopSystem.openApp('files');
        }
    }

    openBrowser() {
        this.printLine('Abriendo navegador web...', 'info');
        if (window.desktopSystem) {
            window.desktopSystem.openApp('browser');
        }
    }

    showFileSystemInfo() {
        this.printLine('📁 Información del Sistema de Archivos', 'info');
        if (window.fileManager) {
            const info = window.fileManager.showFileSystemInfo();
            this.printLine(info, 'normal');
        } else {
            this.printLine('Sistema de archivos no disponible', 'error');
        }
    }

    showFileSystemStats() {
        this.printLine('📊 Estadísticas del Sistema de Archivos', 'info');
        if (window.fileManager) {
            const stats = window.fileManager.getFileSystemStats();
            this.printLine(`📂 Carpetas totales: ${stats.totalFolders}`, 'normal');
            this.printLine(`📄 Archivos totales: ${stats.totalFiles}`, 'normal');
            this.printLine(`🏆 Carpeta más poblada: ${stats.mostPopulatedFolder || 'N/A'}`, 'normal');
        } else {
            this.printLine('Sistema de archivos no disponible', 'error');
        }
    }

    exploreFolder(path) {
        this.printLine(`🔍 Explorando carpeta: ${path}`, 'info');
        if (window.fileManager) {
            const contents = window.fileManager.listFolderContents(path);
            if (contents.length > 0) {
                contents.forEach(item => {
                    if (item.type === 'folder') {
                        this.printLine(`  ${item.icon} ${item.name} (${item.itemCount} elementos)`, 'normal');
                    } else {
                        this.printLine(`  ${item.icon} ${item.name} [${item.size}]`, 'normal');
                    }
                });
            } else {
                this.printLine('  (carpeta vacía)', 'normal');
            }
        } else {
            this.printLine('Sistema de archivos no disponible', 'error');
        }
    }

    openNotepad() {
        this.printLine('Abriendo bloc de notas...', 'info');
        if (window.desktopSystem) {
            window.desktopSystem.openApp('notepad');
        }
    }

    showFileInfo(fileName) {
        this.printLine(`📄 Información del archivo: ${fileName}`, 'info');
        if (window.fileManager) {
            const fileInfo = window.fileManager.getFileInfo(fileName);
            this.printLine(`  ${fileInfo.icon} Nombre: ${fileInfo.name}`, 'normal');
            this.printLine(`  📊 Tipo: ${fileInfo.description}`, 'normal');
            this.printLine(`  📏 Tamaño: ${fileInfo.size}`, 'normal');
            this.printLine(`  🔗 Extensión: .${fileInfo.extension}`, 'normal');
        } else {
            this.printLine('Sistema de archivos no disponible', 'error');
        }
    }

    pingServer(args) {
        if (args.length === 0) {
            this.printLine('Uso: ping <ip o nombre>', 'error');
            return;
        }

        const target = args[0];
        this.printLine(`Haciendo ping a ${target} con 32 bytes de datos:`, 'info');

        let server = null;
        if (window.serverManager) {
            server = window.serverManager.getServer(target);
        }

        if (!server || server.status === 'offline') {
            for (let i = 0; i < 4; i++) {
                this.printLine('Tiempo de espera agotado para esta solicitud.', 'error');
            }
            this.printLine('');
            this.printLine(`Estadísticas de ping para ${target}:`, 'info');
            this.printLine('    Paquetes: enviados = 4, recibidos = 0, perdidos = 4 (100% perdidos)', 'normal');
        } else {
            for (let i = 0; i < 4; i++) {
                const time = Math.floor(Math.random() * 20) + 10;
                this.printLine(`Respuesta desde ${server.ip}: bytes=32 tiempo=${time}ms TTL=119`, 'normal');
            }
            this.printLine('');
            this.printLine(`Estadísticas de ping para ${server.ip}:`, 'info');
            this.printLine('    Paquetes: enviados = 4, recibidos = 4, perdidos = 0 (0% perdidos)', 'normal');
        }
    }

    showServerStatus(args) {
        if (args.length === 0) {
            this.printLine('Uso: server-status <ip o nombre> | server-status all', 'error');
            return;
        }

        if (!window.serverManager) {
            this.printLine('El módulo gestor de servidores no está activo.', 'error');
            return;
        }

        const target = args[0];

        if (target === 'all') {
            this.printLine('📊 Estado Global de Red Rom54', 'info');
            const servers = window.serverManager.getAllServers();
            servers.forEach(srv => {
                const statusColor = srv.status === 'online' ? 'success' : 'error';
                this.printLine(`[${srv.ip}] ${srv.name.padEnd(12)} - Estado: ${srv.status.toUpperCase()}`, statusColor);
            });
            return;
        }

        const server = window.serverManager.getServer(target);
        if (!server) {
            this.printLine(`Error: No se encontró un servidor en la red con el host o IP "${target}"`, 'error');
            return;
        }

        this.printLine(`🖥️ Información del Servidor: ${server.name} (${server.ip})`, 'info');
        this.printLine(`  Rol: ${server.role}`, 'normal');
        this.printLine(`  Estado: ${server.status.toUpperCase()}`, server.status === 'online' ? 'success' : 'error');
        this.printLine(`  Uptime (ciclos): ${server.uptime}`, 'normal');

        const cpuBar = this.createProgressBar(server.resources.cpu);
        this.printLine(`  CPU:   [${cpuBar}] ${Math.round(server.resources.cpu)}%`, 'normal');

        const ramBar = this.createProgressBar(server.resources.ram);
        this.printLine(`  RAM:   [${ramBar}] ${Math.round(server.resources.ram)}%`, 'normal');

        const diskBar = this.createProgressBar(server.resources.disk);
        this.printLine(`  Disco: [${diskBar}] ${Math.round(server.resources.disk)}%`, 'normal');
    }

    createProgressBar(percentage) {
        const width = 20;
        const filled = Math.round((percentage / 100) * width);
        const empty = width - filled;
        return '█'.repeat(Math.max(0, filled)) + '░'.repeat(Math.max(0, empty));
    }

    formatSystem() {
        this.printLine('⚠️ ADVERTENCIA: Esto borrará todos los archivos creados por el usuario y reiniciará el sistema.', 'error');
        this.printLine('Iniciando formateo del disco virtual...', 'info');

        localStorage.removeItem('rom54_disk');
        localStorage.removeItem('rom54_contents');
        localStorage.removeItem('rom54_notepad_content');
        localStorage.removeItem('rom54_notepad_doc_info');

        this.printLine('Formateo completado. Reiniciando en 3 segundos...', 'success');

        setTimeout(() => {
            window.location.reload();
        }, 3000);
    }

    // --- NUEVOS COMANDOS NARRATIVOS ---

    scanNetwork() {
        this.printLine('Iniciando rastreo de red en la subred 192.168.1.1/24...', 'info');

        let progress = 0;
        const scanObj = document.createElement('div');
        scanObj.className = 'console-line normal';
        scanObj.textContent = '[                    ] 0%';
        const output = document.getElementById('console-output');
        if (output) output.appendChild(scanObj);

        const interval = setInterval(() => {
            progress += 5;
            const filled = Math.floor(progress / 5);
            const empty = 20 - filled;
            scanObj.textContent = `[${'#'.repeat(filled)}${' '.repeat(empty)}] ${progress}%`;
            if (output) output.scrollTop = output.scrollHeight;

            if (progress >= 100) {
                clearInterval(interval);
                this.printLine('Escaneo completado. Nodos detectados:', 'success');

                if (window.serverManager) {
                    const servers = window.serverManager.getAllServers();
                    setTimeout(() => {
                        servers.forEach(srv => {
                            const stateFlag = srv.status === 'offline' ? '(OFFLINE)' : '';
                            this.printLine(`  [+] ${srv.ip} - ${srv.name} ${stateFlag}`, 'normal');
                        });
                        this.printLine(`  [?] 192.168.1.99 - ??? (Cifrado)`, 'error');

                        // Registro de Progreso: El usuario ha detectado la anomalía
                        if (window.progressSystem) {
                            window.progressSystem.unlockFlag('secret_ip_found');
                        }

                        this.printPrompt();
                    }, 500);
                } else {
                    this.printPrompt();
                }
            }
        }, 80);
        return true; // Ejecución asíncrona
    }

    connectSSH(args) {
        if (args.length === 0) {
            this.printLine('Uso: ssh <ip_o_nombre>', 'error');
            return false;
        }
        const target = args[0];

        if (target === '192.168.1.99') {
            this.printLine(`Conectando a ${target}...`, 'info');
            setTimeout(() => {
                this.printLine('CONEXIÓN RECHAZADA. EL HOST HA BLOQUEADO EL PROTOCOLO SSH.', 'error');
                this.printLine('>>> EL SISTEMA HA SIDO COMPROMETIDO <<<', 'error');

                // Registro de Progreso: Intento de hackeo detectado
                if (window.progressSystem) {
                    window.progressSystem.unlockFlag('hacker_lvl1_unlocked');
                }

                this.printPrompt();
            }, 1000);
            return true;
        }

        const server = window.serverManager ? window.serverManager.getServer(target) : null;
        if (!server) {
            this.printLine(`ssh: Could not resolve hostname ${target}: Name or service not known`, 'error');
            return false;
        }
        if (server.status === 'offline') {
            this.printLine(`ssh: connect to host ${server.ip} port 22: Connection refused`, 'error');
            return false;
        }

        this.printLine(`Negociando llaves criptográficas con ${server.ip}...`, 'info');
        setTimeout(() => {
            this.connectedServer = server;
            this.printLine(`Conexión segura establecida con ${server.name}.`, 'success');
            this.printPrompt();
        }, 800);
        return true;
    }

    disconnectSSH() {
        if (!this.connectedServer) {
            this.printLine('No hay ninguna conexión SSH activa.', 'error');
            return false;
        }
        this.printLine(`Conexión con ${this.connectedServer.ip} terminada.`, 'info');
        this.connectedServer = null;
        return false;
    }

    showLogs(args) {
        let targetSrv = this.connectedServer;

        if (args.length > 0) {
            const target = args[0];
            targetSrv = window.serverManager ? window.serverManager.getServer(target) : null;
        }

        if (!targetSrv) {
            this.printLine('Especifica un servidor (ej: logs srv-01) o conéctate primero usando ssh.', 'error');
            return false;
        }

        if (targetSrv.status === 'offline') {
            this.printLine(`Error: El servidor ${targetSrv.name} está offline. No se pueden recuperar logs.`, 'error');
            return false;
        }

        this.printLine(`=== ÚLTIMOS REGISTROS DEL SISTEMA: ${targetSrv.name.toUpperCase()} ===`, 'info');
        if (targetSrv.logs.length === 0) {
            this.printLine('(Sin registros)', 'normal');
        } else {
            targetSrv.logs.forEach(log => {
                let color = 'normal';
                if (log.includes('[WARN]')) color = 'command';
                if (log.includes('[ERROR]') || log.includes('[CRITICAL]')) color = 'error';
                if (log.includes('[SYSTEM]')) color = 'info';
                this.printLine(log, color);
            });
        }
        return false;
    }

    switchUser(args) {
        if (args.length < 2) {
            this.printLine('Uso: su <usuario> <contraseña>', 'error');
            this.printLine('Pista: Las credenciales pueden estar anotadas en documentos.', 'info');
            return false;
        }

        const user = args[0];
        const pass = args[1];

        if ((user === 'admin' || user === 'root') && pass === 'rom54') {
            this.userLevel = 2;
            this.printLine('✅ AUTENTICACIÓN EXITOSA. Privilegios de administrador Nivel 2 concedidos.', 'success');
        } else {
            this.printLine('❌ Fallo de autenticación. Incidente reportado.', 'error');
        }
        return false;
    }

    shutdownServer(args) {
        if (this.userLevel < 2) {
            this.printLine('Acceso denegado. Se requieren privilegios de administrador (Nivel 2). Usa el comando su.', 'error');
            return false;
        }

        if (args.length === 0) {
            this.printLine('Uso: shutdown <ip_o_nombre>', 'error');
            return false;
        }

        const target = args[0];
        const server = window.serverManager ? window.serverManager.getServer(target) : null;

        if (!server) {
            this.printLine(`Host no encontrado: ${target}`, 'error');
            return false;
        }

        if (server.status === 'offline') {
            this.printLine(`El servidor ${server.name} ya está apagado.`, 'info');
            return false;
        }

        this.printLine(`Iniciando secuencia de colapso en ${server.name}...`, 'error');
        setTimeout(() => {
            server.status = 'offline';
            server.resources.cpu = 0;
            server.resources.ram = 0;
            server.resources.disk = 0;
            this.printLine(`[SISTEMA] Conexión TCP perdida con ${server.ip}. NODO APAGADO.`, 'error');

            if (this.connectedServer && this.connectedServer.id === server.id) {
                this.connectedServer = null;
                this.printLine('Conexión SSH interrumpida abruptamente.', 'error');
            }
            this.printPrompt();
        }, 2000);
        return true;
    }

    // --- HERRAMIENTAS DE MANTENIMIENTO PURO ---

    getServerFromArgs(args) {
        const target = args[0];
        const server = window.serverManager ? window.serverManager.getServer(target) : null;
        if (!server) {
            this.printLine(`Host no encontrado en la red: ${target}`, 'error');
        }
        return server;
    }

    flushServer(args) {
        if (args.length === 0) { this.printLine('Uso: flush <ip_o_nombre>', 'error'); return false; }
        const server = this.getServerFromArgs(args);
        if (!server) return false;
        if (server.status === 'offline') { this.printLine(`Error: ${server.name} está OFFLINE. Usa reboot primero.`, 'error'); return false; }

        this.printLine(`Analizando colas de caché en ${server.name}...`, 'info');
        setTimeout(() => {
            if (server.status !== 'offline') {
                server.resources.ram = Math.floor(Math.random() * 10) + 15; // Set to ~20%
                this.printLine(`[ÉXITO] Memoria liberada. RAM optimizada al ${Math.round(server.resources.ram)}%`, 'success');
                server.addLog('Caché de sesiones vaciada manualmente.', 'SYSTEM');
            }
            this.printPrompt();
        }, 800);
        return true;
    }

    rebootServer(args) {
        if (args.length === 0) { this.printLine('Uso: reboot <ip_o_nombre>', 'error'); return false; }
        const server = this.getServerFromArgs(args);
        if (!server) return false;

        if (server.status === 'online') {
            this.printLine(`El servidor ${server.name} ya se encuentra encendido y operando.`, 'warn');
            return false;
        }

        this.printLine(`Arrancando sistemas en ${server.name}...`, 'info');
        setTimeout(() => {
            server.status = 'online';
            server.resources.cpu = 20;
            server.resources.ram = 25;
            server.resources.disk = 30;
            server.uptime = 0;
            this.printLine(`[ÉXITO] ${server.name} ha restablecido una conexión (ONLINE).`, 'success');
            server.addLog('Arranque manual del sistema completado.', 'SYSTEM');
            this.printPrompt();
        }, 1500);
        return true;
    }

    runProgressBarTask(title, completionMsg, updateServerResources, timeMs = 2000) {
        this.printLine(title, 'info');

        let progress = 0;
        const taskObj = document.createElement('div');
        taskObj.className = 'console-line normal';
        taskObj.textContent = '[                    ] 0%';
        const output = document.getElementById('console-output');
        if (output) output.appendChild(taskObj);

        const intervalTime = timeMs / 20;

        const interval = setInterval(() => {
            progress += 5;
            const filled = Math.floor(progress / 5);
            const empty = 20 - filled;
            taskObj.textContent = `[${'#'.repeat(filled)}${' '.repeat(empty)}] ${progress}%`;
            if (output) output.scrollTop = output.scrollHeight;

            if (progress >= 100) {
                clearInterval(interval);
                this.printLine(`[ÉXITO] ${completionMsg}`, 'success');
                updateServerResources();
                this.printPrompt();
            }
        }, intervalTime);
        return true;
    }

    defragServer(args) {
        if (args.length === 0) { this.printLine('Uso: defrag <ip_o_nombre>', 'error'); return false; }
        const server = this.getServerFromArgs(args);
        if (!server) return false;
        if (server.status === 'offline') { this.printLine(`Error: ${server.name} está OFFLINE. Usa reboot primero.`, 'error'); return false; }

        return this.runProgressBarTask(
            `Iniciando desfragmentación de disco en ${server.name}...`,
            'Estructura de índice reparada. Sectores contiguos.',
            () => {
                server.resources.disk = Math.floor(Math.random() * 15) + 20; // Reduce to ~25%
                server.addLog('Operación de disco completada: defragmentación.', 'SYSTEM');
            },
            2500 // Takes 2.5s
        );
    }

    backupServer(args) {
        if (args.length === 0) { this.printLine('Uso: backup <ip_o_nombre>', 'error'); return false; }
        const server = this.getServerFromArgs(args);
        if (!server) return false;
        if (server.status === 'offline') { this.printLine(`Error: ${server.name} está OFFLINE. Usa reboot primero.`, 'error'); return false; }

        return this.runProgressBarTask(
            `Empaquetando volúmenes de datos de ${server.name}...`,
            'Copia de seguridad encriptada correctamente.',
            () => {
                server.addLog('Copias de seguridad confirmadas y subidas a red.', 'SYSTEM');
            },
            3000 // Takes 3s
        );
    }
}
