import { DEFAULT_FILE_SYSTEM, DEFAULT_FILE_CONTENTS } from './data/FileSystemData.js';

export class FileManager {
    constructor() {
        this.currentPath = '/archives/mi-PC';
        this.history = [];
        this.historyIndex = -1;
        this.fileSystem = {};
        this.contentMap = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeFileSystem();
        this.loadCurrentDirectory();
        this.updatePathDisplay();
    }

    setupEventListeners() {
        const backBtn = document.getElementById('back-btn');
        const forwardBtn = document.getElementById('forward-btn');
        const upBtn = document.getElementById('up-btn');
        const refreshBtn = document.getElementById('refresh-btn');

        if (backBtn) backBtn.addEventListener('click', () => this.goBack());
        if (forwardBtn) forwardBtn.addEventListener('click', () => this.goForward());
        if (upBtn) upBtn.addEventListener('click', () => this.goUp());
        if (refreshBtn) refreshBtn.addEventListener('click', () => this.refresh());

        document.querySelectorAll('.drive-item').forEach(drive => {
            drive.addEventListener('click', (e) => {
                const path = e.currentTarget.dataset.path;
                this.navigateTo(path);
            });
        });
    }

    async initializeFileSystem() {
        try {
            const savedDisk = localStorage.getItem('rom54_disk');
            const savedContents = localStorage.getItem('rom54_contents');

            if (savedDisk && savedContents) {
                this.fileSystem = JSON.parse(savedDisk);
                this.contentMap = JSON.parse(savedContents);

                // MIGRACIÓN AUTOMÁTICA: Si hay archivos por defecto nuevos en código que no están en el localStorage del usuario
                let changed = false;
                for (const [fileName, content] of Object.entries(DEFAULT_FILE_CONTENTS)) {
                    if (!this.contentMap[fileName]) {
                        this.contentMap[fileName] = content;

                        // Encontrar la carpeta correcta según DEFAULT_FILE_SYSTEM
                        let targetFolder = '/archives/mi-PC/documents';
                        for (const [folderPath, folderData] of Object.entries(DEFAULT_FILE_SYSTEM)) {
                            if (folderData.items && folderData.items.includes(fileName)) {
                                targetFolder = folderPath;
                                break;
                            }
                        }
                        
                        if (this.fileSystem[targetFolder] && !this.fileSystem[targetFolder].items.includes(fileName)) {
                            this.fileSystem[targetFolder].items.push(fileName);
                        }
                        changed = true;
                    }
                }

                // CORRECCIÓN AUTOMÁTICA: Asegurar que los archivos por defecto estén en la carpeta correcta
                // Esto soluciona el problema si la versión anterior los guardó todos en Documentos.
                for (const [folderPath, folderData] of Object.entries(DEFAULT_FILE_SYSTEM)) {
                    folderData.items.forEach(fileName => {
                        if (this.contentMap[fileName]) {
                            // Añadir a la carpeta correcta si no está
                            if (this.fileSystem[folderPath] && !this.fileSystem[folderPath].items.includes(fileName)) {
                                this.fileSystem[folderPath].items.push(fileName);
                                changed = true;
                            }
                            // Eliminar de las carpetas incorrectas
                            Object.keys(this.fileSystem).forEach(otherPath => {
                                if (otherPath !== folderPath && this.fileSystem[otherPath].type === 'folder') {
                                    const index = this.fileSystem[otherPath].items.indexOf(fileName);
                                    if (index !== -1) {
                                        this.fileSystem[otherPath].items.splice(index, 1);
                                        changed = true;
                                    }
                                }
                            });
                        }
                    });
                }

                if (changed) {
                    this.saveDiskState();
                }
            } else {
                this.fileSystem = JSON.parse(JSON.stringify(DEFAULT_FILE_SYSTEM));
                this.contentMap = JSON.parse(JSON.stringify(DEFAULT_FILE_CONTENTS));
                this.saveDiskState();
            }
        } catch (error) {
            console.error('Error inicializando sistema de archivos:', error);
            this.fileSystem = JSON.parse(JSON.stringify(DEFAULT_FILE_SYSTEM));
            this.contentMap = JSON.parse(JSON.stringify(DEFAULT_FILE_CONTENTS));
            this.saveDiskState();
        }
    }

    saveDiskState() {
        localStorage.setItem('rom54_disk', JSON.stringify(this.fileSystem));
        localStorage.setItem('rom54_contents', JSON.stringify(this.contentMap));
    }

    navigateTo(path) {
        if (path === this.currentPath) return;
        this.addToHistory(this.currentPath);
        this.currentPath = path;
        this.loadCurrentDirectory();
        this.updatePathDisplay();
    }

    goBack() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            this.currentPath = this.history[this.historyIndex];
            this.loadCurrentDirectory();
            this.updatePathDisplay();
        }
    }

    goForward() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            this.currentPath = this.history[this.historyIndex];
            this.loadCurrentDirectory();
            this.updatePathDisplay();
        }
    }

    goUp() {
        if (this.currentPath !== '/') {
            const parentPath = this.currentPath.split('/').slice(0, -1).join('/') || '/';
            this.navigateTo(parentPath);
        }
    }

    refresh() {
        this.loadCurrentDirectory();
    }

    addToHistory(path) {
        this.history = this.history.slice(0, this.historyIndex + 1);
        this.history.push(path);
        this.historyIndex = this.history.length - 1;
    }

    loadCurrentDirectory() {
        const filesList = document.getElementById('files-list');
        if (!filesList) return;

        filesList.innerHTML = '';

        const currentDir = this.fileSystem[this.currentPath];
        if (!currentDir) return;

        currentDir.items.forEach(item => {
            const itemElement = this.createFileItem(item);
            filesList.appendChild(itemElement);
        });
    }

    createFileItem(itemName) {
        const itemElement = document.createElement('div');
        itemElement.className = 'file-item';

        const isFolder = this.isFolder(itemName);
        const icon = isFolder ? '📁' : this.getFileIcon(itemName);
        const isDefaultFile = Object.keys(DEFAULT_FILE_CONTENTS).includes(itemName);

        itemElement.innerHTML = `
            <div class="file-icon">${icon}</div>
            <div class="file-name">${itemName}</div>
            <div class="file-info" style="display: flex; justify-content: space-between; align-items: center;">
                <span>${isFolder ? 'Carpeta' : this.getFileSize(itemName)}</span>
                ${!isFolder && !isDefaultFile ? `<button class="delete-file-btn" style="background:none; border:none; cursor:pointer; font-size:1.1em; color:#ff4d4d;" title="Eliminar archivo">🗑️</button>` : ''}
            </div>
        `;

        if (isFolder) {
            itemElement.addEventListener('click', () => {
                const newPath = this.currentPath === '/' ? `/${itemName}` : `${this.currentPath}/${itemName}`;
                this.navigateTo(newPath);
            });
        } else {
            itemElement.addEventListener('click', (e) => {
                // Ignore if clicked on delete
                if (e.target.closest('.delete-file-btn')) return;
                this.openFile(itemName);
            });

            const delBtn = itemElement.querySelector('.delete-file-btn');
            if (delBtn) {
                delBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.deleteFile(itemName);
                });
            }
        }

        return itemElement;
    }

    deleteFile(fileName) {
        const currentDir = this.fileSystem[this.currentPath];
        if (currentDir) {
            currentDir.items = currentDir.items.filter(item => item !== fileName);
        }
        delete this.contentMap[fileName];
        this.saveDiskState();
        this.loadCurrentDirectory();
    }

    isFolder(itemName) {
        const path = this.currentPath === '/' ? `/${itemName}` : `${this.currentPath}/${itemName}`;
        return this.fileSystem[path] && this.fileSystem[path].type === 'folder';
    }

    getFileIcon(fileName) {
        const fileType = this.getFileType(fileName);
        const iconMap = {
            'text': '📄',
            'markdown': '📝',
            'html': '🌐',
            'css': '🎨',
            'javascript': '⚡',
            'json': '📋',
            'image': '🖼️',
            'audio': '🎵',
            'video': '🎬',
            'document': '📚',
            'archive': '📦',
            'unknown': '📄'
        };
        return iconMap[fileType] || '📄';
    }

    getFileSize(fileName) {
        const specificSizes = {
            'instrucciones_rom54.txt': '1.2 KB',
            'registro_servidores.md': '2.4 KB',
            'nota_misteriosa.txt': '0.5 KB'
        };

        if (specificSizes[fileName]) return specificSizes[fileName];

        const fileType = this.getFileType(fileName);
        const sizeMap = {
            'text': '2.5 KB',
            'markdown': '1.8 KB',
            'image': '350 KB',
            'audio': '2.1 MB',
            'video': '15.2 MB',
            'document': '125 KB',
            'archive': '45.7 MB'
        };
        return sizeMap[fileType] || '1.2 KB';
    }

    openFile(fileName) {
        const extension = this.getFileExtension(fileName);
        const fileType = this.getFileType(fileName);

        if (fileType === 'image' || extension === 'gif') {
            this.showImage(fileName);
        } else if (extension === 'html') {
            if (window.desktopSystem) {
                window.desktopSystem.openApp('browser');
                setTimeout(() => {
                    const urlInput = document.getElementById('url-input');
                    if (urlInput) {
                        const fileContent = this.getFileContent(fileName);
                        if (fileContent && fileContent !== 'Contenido del archivo no disponible.') {
                            const blob = new Blob([fileContent], { type: 'text/html' });
                            const url = URL.createObjectURL(blob);
                            urlInput.value = url;
                            document.getElementById('go-btn').click();
                        } else {
                            this.showSystemMessage(`Archivo ${fileName} no encontrado o sin contenido.`);
                        }
                    }
                }, 100);
            }
        } else if (extension === 'txt' || extension === 'md' || extension === '') {
            this.showFileContent(fileName);
        } else {
            this.showSystemMessage(`No hay ninguna aplicación instalada para abrir archivos .${extension}`);
        }
    }

    showSystemMessage(message) {
        const modal = document.createElement('div');
        modal.className = 'file-modal';
        modal.innerHTML = `
            <div class="file-modal-content" style="max-width: 400px;">
                <div class="file-modal-header">
                    <h3>Aviso del Sistema</h3>
                    <button class="close-modal">×</button>
                </div>
                <div class="file-modal-body" style="text-align: center; padding: 20px;">
                    <p>${message}</p>
                    <button class="ok-btn" style="margin-top: 15px; padding: 5px 15px; background: #0078d7; color: white; border: none; border-radius: 4px; cursor: pointer;">Aceptar</button>
                </div>
            </div>
        `;

        modal.querySelector('.close-modal').addEventListener('click', () => modal.remove());
        modal.querySelector('.ok-btn').addEventListener('click', () => modal.remove());
        document.body.appendChild(modal);
    }

    showFileContent(fileName) {
        const content = this.getFileContent(fileName);
        const modal = document.createElement('div');
        modal.className = 'file-modal';
        modal.innerHTML = `
            <div class="file-modal-content">
                <div class="file-modal-header">
                    <h3>${fileName}</h3>
                    <button class="close-modal">×</button>
                </div>
                <div class="file-modal-body">
                    <pre>${content}</pre>
                </div>
            </div>
        `;

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        document.body.appendChild(modal);
    }

    showImage(fileName) {
        const relativePath = this.currentPath === '/' ? '' : this.currentPath.substring(1) + '/';
        const imagePath = `assets/${relativePath}${fileName}`;

        const modal = document.createElement('div');
        modal.className = 'file-modal';
        modal.innerHTML = `
            <div class="file-modal-content" style="max-width: 800px;">
                <div class="file-modal-header">
                    <h3>${fileName}</h3>
                    <button class="close-modal">×</button>
                </div>
                <div class="file-modal-body" style="text-align: center; background: #1a1a1a;">
                    <img src="${imagePath}" class="file-modal-image" alt="${fileName}" onerror="this.alt='Imagen no encontrada o error de carga: ${imagePath}'; this.style.color='white';">
                </div>
            </div>
        `;

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        document.body.appendChild(modal);
    }

    getFileContent(fileName) {
        return this.contentMap[fileName] || 'Contenido del archivo no disponible.';
    }

    updatePathDisplay() {
        const pathElement = document.getElementById('current-path');
        if (pathElement) {
            pathElement.textContent = this.currentPath;
        }
    }

    openDocumentInNotepad(fileName) {
        const content = this.getFileContent(fileName);
        const filePath = this.currentPath === '/' ? `/${fileName}` : `${this.currentPath}/${fileName}`;

        const document = {
            name: fileName,
            content: content,
            path: filePath,
            created: new Date(),
            modified: new Date()
        };

        const notepadWindow = document.getElementById('notepad-window');
        if (notepadWindow && notepadWindow.style.display === 'none') {
            const notepadIcon = document.querySelector('.desktop-icon[data-app="notepad"]');
            if (notepadIcon) {
                notepadIcon.click();
            }
        }

        if (window.notepadSystem) {
            window.notepadSystem.loadDocument(document);
        }
    }

    saveDocument(document) {
        const fileName = document.name;
        const filePath = document.path || `/${fileName}`;
        const folderPath = filePath.substring(0, filePath.lastIndexOf('/')) || '/';

        this.updateFileContent(fileName, document.content);

        if (this.fileSystem[folderPath]) {
            if (!this.fileSystem[folderPath].items.includes(fileName)) {
                this.fileSystem[folderPath].items.push(fileName);
                this.saveDiskState();
            }
        } else {
            if (!this.fileSystem['/'].items.includes(fileName)) {
                this.fileSystem['/'].items.push(fileName);
                this.saveDiskState();
            }
        }

        this.loadCurrentDirectory();
    }

    updateFileContent(fileName, content) {
        this.contentMap[fileName] = content;
        this.saveDiskState();
    }

    getCurrentDirectoryFiles() {
        const currentDir = this.fileSystem[this.currentPath];
        if (!currentDir) return [];
        return currentDir.items.map(name => this.getFileInfo(name));
    }

    getFolderInfo(path) {
        const folder = this.fileSystem[path];
        if (!folder) return null;

        return {
            name: folder.name,
            type: folder.type,
            items: folder.items,
            itemCount: folder.items.length,
            path: path
        };
    }

    listFolderContents(path) {
        const folder = this.fileSystem[path];
        if (!folder) return [];

        return folder.items.map(item => {
            const itemPath = path === '/' ? `/${item}` : `${path}/${item}`;
            const itemInfo = this.fileSystem[itemPath];

            if (itemInfo && itemInfo.type === 'folder') {
                return {
                    name: item,
                    type: 'folder',
                    path: itemPath,
                    itemCount: itemInfo.items ? itemInfo.items.length : 0,
                    icon: '📁'
                };
            } else {
                return {
                    name: item,
                    type: 'file',
                    path: itemPath,
                    extension: this.getFileExtension(item),
                    fileType: this.getFileType(item),
                    icon: this.getFileIcon(item),
                    size: this.getFileSize(item)
                };
            }
        });
    }

    getFileExtension(fileName) {
        const parts = fileName.split('.');
        return parts.length > 1 ? parts.pop().toLowerCase() : '';
    }

    getFileType(fileName) {
        const extension = this.getFileExtension(fileName);
        const typeMap = {
            'txt': 'text',
            'md': 'markdown',
            'html': 'html',
            'css': 'css',
            'js': 'javascript',
            'json': 'json',
            'png': 'image',
            'jpg': 'image',
            'jpeg': 'image',
            'gif': 'image',
            'mp3': 'audio',
            'wav': 'audio',
            'mp4': 'video',
            'avi': 'video',
            'mkv': 'video',
            'pdf': 'document',
            'doc': 'document',
            'docx': 'document',
            'zip': 'archive',
            'rar': 'archive',
            '7z': 'archive'
        };
        return typeMap[extension] || 'unknown';
    }

    getFileDescription(fileName, fileType) {
        const descriptions = {
            'text': 'Documento de texto',
            'markdown': 'Documento Markdown',
            'image': 'Imagen',
            'audio': 'Archivo de audio',
            'video': 'Archivo de video',
            'gif': 'Imagen animada GIF',
            'png': 'Imagen PNG',
            'mp3': 'Archivo de música MP3'
        };

        return descriptions[fileType] || 'Archivo';
    }

    getFileInfo(fileName) {
        const fileType = this.getFileType(fileName);
        const extension = this.getFileExtension(fileName);

        return {
            name: fileName,
            type: fileType,
            extension: extension,
            icon: this.getFileIcon(fileName),
            size: this.getFileSize(fileName),
            description: this.getFileDescription(fileName, fileType)
        };
    }

    getFileSystemStats() {
        const stats = {
            totalFolders: 0,
            totalFiles: 0,
            totalSize: 0,
            largestFolder: null,
            mostPopulatedFolder: null,
            archivesFolders: 0,
            archivesFiles: 0
        };

        Object.keys(this.fileSystem).forEach(path => {
            const item = this.fileSystem[path];
            if (item.type === 'folder') {
                stats.totalFolders++;
                if (path.includes('/archives/mi-PC/')) {
                    stats.archivesFolders++;
                    stats.archivesFiles += item.items.length;
                }
                if (!stats.mostPopulatedFolder || item.items.length > this.fileSystem[stats.mostPopulatedFolder].items.length) {
                    stats.mostPopulatedFolder = path;
                }
            } else {
                stats.totalFiles++;
            }
        });

        return stats;
    }

    searchFiles(query) {
        const results = [];

        Object.keys(this.fileSystem).forEach(path => {
            const item = this.fileSystem[path];
            if (item.type === 'folder') {
                item.items.forEach(fileName => {
                    if (fileName.toLowerCase().includes(query.toLowerCase())) {
                        results.push({
                            name: fileName,
                            path: path,
                            type: 'file'
                        });
                    }
                });
            }
        });

        return results;
    }

    showFileSystemInfo() {
        const stats = this.getFileSystemStats();
        const info = `
📁 **Información del Sistema de Archivos**

📂 **Carpetas totales:** ${stats.totalFolders}
📄 **Archivos totales:** ${stats.totalFiles}
🏆 **Carpeta más poblada:** ${stats.mostPopulatedFolder || 'N/A'}

📁 **Archives/mi-PC:**
📂 **Carpetas:** ${stats.archivesFolders}
📄 **Archivos:** ${stats.archivesFiles}

🗂️ **Estructura de archives/mi-PC:**
${this.getStructureTree()}
        `;

        console.log(info);
        return info;
    }

    getStructureTree() {
        let tree = '';

        const buildTree = (path, level = 0) => {
            const indent = '  '.repeat(level);
            const item = this.fileSystem[path];

            if (item && item.type === 'folder') {
                if (path.includes('/archives/mi-PC/') && path !== '/archives/mi-PC') {
                    tree += `${indent}📁 ${item.name}\n`;
                    item.items.forEach(fileName => {
                        const fileIcon = this.getFileIcon(fileName);
                        const fileSize = this.getFileSize(fileName);
                        tree += `${indent}  ${fileIcon} ${fileName} [${fileSize}]\n`;
                    });
                } else {
                    tree += `${indent}📁 ${item.name}\n`;
                    item.items.forEach(subItem => {
                        const subPath = path === '/' ? `/${subItem}` : `${path}/${subItem}`;
                        buildTree(subPath, level + 1);
                    });
                }
            }
        };

        buildTree('/');
        return tree;
    }
}
