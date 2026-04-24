export class NotepadSystem {
    constructor() {
        this.currentDocument = null;
        this.isModified = false;
        this.autoSaveInterval = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupAutoSave();
        this.loadContent(); // Restore content on init
    }

    setupEventListeners() {
        // Botones principales
        const newBtn = document.getElementById('notepad-new-btn');
        const openBtn = document.getElementById('notepad-open-btn');
        const saveBtn = document.getElementById('notepad-save-btn');
        const saveAsBtn = document.getElementById('notepad-save-as-btn');
        const findBtn = document.getElementById('notepad-find-btn');
        const replaceBtn = document.getElementById('notepad-replace-btn');

        if (newBtn) newBtn.addEventListener('click', () => this.newDocument());
        if (openBtn) openBtn.addEventListener('click', () => this.openDocument());
        if (saveBtn) saveBtn.addEventListener('click', () => this.saveDocument());
        if (saveAsBtn) saveAsBtn.addEventListener('click', () => this.saveDocumentAs());
        if (findBtn) findBtn.addEventListener('click', () => this.showFindDialog());
        if (replaceBtn) replaceBtn.addEventListener('click', () => this.showReplaceDialog());

        // Editor de texto
        const editor = document.getElementById('notepad-editor');
        if (editor) {
            editor.addEventListener('input', () => this.markAsModified());
            editor.addEventListener('keydown', (e) => this.handleKeyShortcuts(e));
        }

        // Diálogos
        this.setupDialogEventListeners();
    }

    setupDialogEventListeners() {
        // Diálogo de búsqueda
        const findDialog = document.getElementById('notepad-find-dialog');
        const findInput = document.getElementById('notepad-find-input');
        const findNextBtn = document.getElementById('notepad-find-next');
        const findPrevBtn = document.getElementById('notepad-find-prev');
        const findCloseBtn = document.getElementById('notepad-find-close');

        if (findNextBtn) findNextBtn.addEventListener('click', () => this.findNext());
        if (findPrevBtn) findPrevBtn.addEventListener('click', () => this.findPrev());
        if (findCloseBtn) findCloseBtn.addEventListener('click', () => this.hideFindDialog());

        // Diálogo de reemplazo
        const replaceDialog = document.getElementById('notepad-replace-dialog');
        const replaceInput = document.getElementById('notepad-replace-input');
        const replaceBtn = document.getElementById('notepad-replace');
        const replaceAllBtn = document.getElementById('notepad-replace-all');
        const replaceCloseBtn = document.getElementById('notepad-replace-close');

        if (replaceBtn) replaceBtn.addEventListener('click', () => this.replaceCurrent());
        if (replaceAllBtn) replaceAllBtn.addEventListener('click', () => this.replaceAll());
        if (replaceCloseBtn) replaceCloseBtn.addEventListener('click', () => this.hideReplaceDialog());
    }

    setupAutoSave() {
        // Auto-guardar cada 30 segundos si hay cambios
        this.autoSaveInterval = setInterval(() => {
            if (this.isModified) {
                this.autoSave();
            }
        }, 30000);

        // Auto-guardar en localStorage cada vez que se modifique (con debounce idealmente, pero directo por ahora es simple para texto corto)
        const editor = document.getElementById('notepad-editor');
        if (editor) {
            editor.addEventListener('input', () => {
                this.saveContent();
            });
        }
    }

    saveContent() {
        const editor = document.getElementById('notepad-editor');
        if (editor) {
            localStorage.setItem('rom54_notepad_content', editor.value);
            localStorage.setItem('rom54_notepad_doc_info', document.getElementById('notepad-doc-info').textContent);
        }
    }

    loadContent() {
        const content = localStorage.getItem('rom54_notepad_content');
        const docInfo = localStorage.getItem('rom54_notepad_doc_info');

        if (content !== null) {
            const editor = document.getElementById('notepad-editor');
            if (editor) {
                editor.value = content;
                this.isModified = true; // Mark as modified so it can be saved to "file system" if needed
                this.updateDisplay();
            }
        }

        if (docInfo) {
            const docInfoEl = document.getElementById('notepad-doc-info');
            if (docInfoEl) docInfoEl.textContent = docInfo;
        }
    }

    newDocument() {
        if (this.isModified && this.currentDocument) {
            if (confirm('¿Deseas guardar los cambios antes de crear un nuevo documento?')) {
                this.saveDocument();
            }
        }

        this.currentDocument = {
            name: 'Documento sin título',
            content: '',
            path: null,
            created: new Date(),
            modified: new Date()
        };

        this.loadDocument(this.currentDocument);
        this.isModified = false;
        this.updateTitle();
        this.updateDisplay();
    }

    openDocument() {
        // Simular diálogo de apertura
        const fileName = prompt('Nombre del archivo a abrir:');
        if (!fileName) return;

        // Buscar en el sistema de archivos virtual
        const document = this.findDocumentInFileSystem(fileName);
        if (document) {
            this.loadDocument(document);
            this.isModified = false;
            this.updateTitle();
        } else {
            alert('Documento no encontrado. Creando uno nuevo...');
            this.newDocument();
        }
    }

    findDocumentInFileSystem(fileName) {
        // Integración con el sistema de archivos virtual
        if (window.fileManager) {
            // Buscar en el directorio actual
            const files = window.fileManager.getCurrentDirectoryFiles();
            const file = files.find(f => f.name === fileName && f.type === 'document');

            if (file) {
                return {
                    name: file.name,
                    content: file.content || 'Contenido del documento...',
                    path: file.path,
                    created: file.created || new Date(),
                    modified: file.modified || new Date()
                };
            }
        }

        // Si no se encuentra, crear un documento de ejemplo
        return {
            name: fileName,
            content: `# ${fileName}\n\nEste es un documento de ejemplo.\n\nPuedes escribir tu contenido aquí...`,
            path: `/Documents/${fileName}`,
            created: new Date(),
            modified: new Date()
        };
    }

    loadDocument(document) {
        this.currentDocument = document;
        const editor = document.getElementById('notepad-editor');
        if (editor) {
            editor.value = document.content;
        }
        this.updateTitle();
    }

    saveDocument() {
        if (!this.currentDocument) return;

        const editor = document.getElementById('notepad-editor');
        if (editor) {
            this.currentDocument.content = editor.value;
            this.currentDocument.modified = new Date();
        }

        // Guardar en el sistema de archivos virtual
        if (window.fileManager && this.currentDocument.path) {
            window.fileManager.saveDocument(this.currentDocument);
        }

        this.isModified = false;
        this.updateTitle();
        this.updateDisplay();
        this.showSaveNotification();
    }

    saveDocumentAs() {
        const newName = prompt('Nuevo nombre del archivo:');
        if (!newName) return;

        this.currentDocument.name = newName;
        this.currentDocument.path = `/Documents/${newName}`;
        this.saveDocument();
    }

    autoSave() {
        if (this.isModified && this.currentDocument) {
            this.saveDocument();
        }
    }

    markAsModified() {
        this.isModified = true;
        this.updateTitle();
        this.updateDisplay();
    }

    updateTitle() {
        const titleElement = document.querySelector('#notepad-window .window-title');
        if (titleElement) {
            const modifiedIndicator = this.isModified ? ' *' : '';
            titleElement.textContent = `📝 ${this.currentDocument?.name || 'Documento sin título'}${modifiedIndicator}`;
        }
    }

    showSaveNotification() {
        const notification = document.createElement('div');
        notification.className = 'notepad-notification';
        notification.textContent = '✅ Documento guardado';

        const container = document.getElementById('notepad-window');
        if (container) {
            container.appendChild(notification);

            setTimeout(() => {
                notification.remove();
            }, 2000);
        }
    }

    handleKeyShortcuts(e) {
        // Ctrl+S para guardar
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            this.saveDocument();
        }

        // Ctrl+N para nuevo documento
        if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            this.newDocument();
        }

        // Ctrl+O para abrir
        if (e.ctrlKey && e.key === 'o') {
            e.preventDefault();
            this.openDocument();
        }

        // Ctrl+F para buscar
        if (e.ctrlKey && e.key === 'f') {
            e.preventDefault();
            this.showFindDialog();
        }
    }

    showFindDialog() {
        const findDialog = document.getElementById('notepad-find-dialog');
        if (findDialog) {
            findDialog.style.display = 'flex';
            document.getElementById('notepad-find-input').focus();
        }
    }

    hideFindDialog() {
        const findDialog = document.getElementById('notepad-find-dialog');
        if (findDialog) {
            findDialog.style.display = 'none';
        }
    }

    showReplaceDialog() {
        const replaceDialog = document.getElementById('notepad-replace-dialog');
        if (replaceDialog) {
            replaceDialog.style.display = 'flex';
            document.getElementById('notepad-find-input').focus();
        }
    }

    hideReplaceDialog() {
        const replaceDialog = document.getElementById('notepad-replace-dialog');
        if (replaceDialog) {
            replaceDialog.style.display = 'none';
        }
    }

    findNext() {
        const findInput = document.getElementById('notepad-find-input');
        const editor = document.getElementById('notepad-editor');

        if (!findInput || !editor) return;

        const searchText = findInput.value;
        if (!searchText) return;

        const content = editor.value;
        const currentPos = editor.selectionStart;
        const nextPos = content.indexOf(searchText, currentPos + 1);

        if (nextPos !== -1) {
            editor.setSelectionRange(nextPos, nextPos + searchText.length);
            editor.focus();
        } else {
            // Buscar desde el principio
            const firstPos = content.indexOf(searchText);
            if (firstPos !== -1) {
                editor.setSelectionRange(firstPos, firstPos + searchText.length);
                editor.focus();
            }
        }
    }

    findPrev() {
        const findInput = document.getElementById('notepad-find-input');
        const editor = document.getElementById('notepad-editor');

        if (!findInput || !editor) return;

        const searchText = findInput.value;
        if (!searchText) return;

        const content = editor.value;
        const currentPos = editor.selectionStart;

        // Buscar hacia atrás
        const prevPos = content.lastIndexOf(searchText, currentPos - 1);

        if (prevPos !== -1) {
            editor.setSelectionRange(prevPos, prevPos + searchText.length);
            editor.focus();
        } else {
            // Buscar desde el final
            const lastPos = content.lastIndexOf(searchText);
            if (lastPos !== -1) {
                editor.setSelectionRange(lastPos, lastPos + searchText.length);
                editor.focus();
            }
        }
    }

    replaceCurrent() {
        const findInput = document.getElementById('notepad-find-input');
        const replaceInput = document.getElementById('notepad-replace-input');
        const editor = document.getElementById('notepad-editor');

        if (!findInput || !replaceInput || !editor) return;

        const searchText = findInput.value;
        const replaceText = replaceInput.value;

        if (!searchText) return;

        const content = editor.value;
        const selection = editor.value.substring(editor.selectionStart, editor.selectionEnd);

        if (selection === searchText) {
            editor.setRangeText(replaceText, editor.selectionStart, editor.selectionEnd, 'select');
            this.markAsModified();
        }
    }

    replaceAll() {
        const findInput = document.getElementById('notepad-find-input');
        const replaceInput = document.getElementById('notepad-replace-input');
        const editor = document.getElementById('notepad-editor');

        if (!findInput || !replaceInput || !editor) return;

        const searchText = findInput.value;
        const replaceText = replaceInput.value;

        if (!searchText) return;

        const content = editor.value;
        const newContent = content.replace(new RegExp(searchText, 'g'), replaceText);

        if (newContent !== content) {
            editor.value = newContent;
            this.markAsModified();
            alert(`Reemplazadas ${(content.match(new RegExp(searchText, 'g')) || []).length} ocurrencias.`);
        }
    }

    // Método para abrir documentos desde el Gestor de Archivos
    openDocumentFromFileManager(filePath, fileName) {
        const document = {
            name: fileName,
            content: 'Contenido del documento...',
            path: filePath,
            created: new Date(),
            modified: new Date()
        };

        this.loadDocument(document);
        this.isModified = false;
        this.updateTitle();
        this.updateDisplay();
    }

    // Método para obtener el documento actual
    getCurrentDocument() {
        return this.currentDocument;
    }

    // Método para verificar si hay cambios sin guardar
    hasUnsavedChanges() {
        return this.isModified;
    }

    updateDisplay() {
        // Actualizar información del documento en la barra de estado
        const docInfo = document.getElementById('notepad-doc-info');
        const dateInfo = document.getElementById('notepad-date-info');
        const saveStatus = document.getElementById('notepad-save-status');

        if (docInfo) docInfo.textContent = this.currentDocument?.name || 'Documento sin título';
        if (dateInfo) dateInfo.textContent = this.currentDocument?.modified?.toLocaleDateString() || 'Hoy';
        if (saveStatus) saveStatus.textContent = this.isModified ? 'Modificado' : 'Guardado';
    }
}
