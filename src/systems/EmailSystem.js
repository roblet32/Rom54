export class EmailSystem {
    constructor() {
        this.currentFolder = 'inbox';
        this.selectedEmailId = null;
        this.emails = this.generateMockEmails();

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderEmailList();
        this.updateUnreadCount();
        this.setupDraggableModal();

        // Escuchar eventos de progreso para inyectar correos de historia
        window.addEventListener('progress:flag_unlocked', (e) => {
            if (e.detail.flag === 'secret_ip_found') {
                this.receiveEmail({
                    senderName: 'Soporte de Red',
                    senderEmail: 'admin@rom54.os',
                    subject: 'ALERTA: Actividad de Escaneo No Autorizada',
                    snippet: 'Se ha detectado un rastreo de red en el segmento .99...',
                    body: 'Hola,\n\nNuestros sistemas han detectado que has intentado escanear el nodo restringido 192.168.1.99.\n\nPor favor, limítate a tus tareas de mantenimiento diarias o seremos forzados a reportar esta anomalía al Departamento de Seguridad.\n\nAtentamente,\nControl de Tráfico.'
                });
            }
        });
    }

    generateMockEmails() {
        return [
            {
                id: 1,
                folder: 'inbox',
                senderName: 'Antigravity AI',
                senderEmail: 'hello@antigravity.google',
                subject: '¡Bienvenido a tu nuevo cliente de correo!',
                snippet: 'Hemos configurado exitosamente tu nueva App de Correos para el simulador Rom54...',
                body: 'Hola <b>Usuario</b>,\n\nBienvenido a la nueva interfaz de correo estilo Gmail de Rom54.\n\nDesde aquí podrás simular revisar tu bandeja de entrada, leer correos, e incluso redactar mensajes nuevos de prueba.\n\nEsperamos que te guste el diseño minimalista.\n\nAtentamente,\nEl Equipo de Antigravity.',
                date: '10:30 a.m.',
                read: false,
                starred: true
            },
            {
                id: 2,
                folder: 'inbox',
                senderName: 'Soporte Técnico Rom54',
                senderEmail: 'support@rom54.os',
                subject: 'Actualización del Sistema Disponible',
                snippet: 'Hay una nueva actualización esperando ser instalada. Detalle de los cambios adentro.',
                body: 'Estimado usuario,\n\nSe ha detectado una nueva versión del sistema Rom54.\n\n<b>Novedades:</b>\n- Nuevo Menú de Ajustes del Navegador AppleBox\n- Integración del cliente de Correo (Gmail Clone)\n- Resolución de errores en la visualización del Bloc de Notas.\n\nPor favor, actualiza en cuanto puedas.',
                date: 'Ayer',
                read: true,
                starred: false
            },
            {
                id: 3,
                folder: 'spam',
                senderName: 'Gana iPhone 15 Promax',
                senderEmail: 'fakescam@123xyz.net',
                subject: '🎁 Eres el visitante 1,000,000!',
                snippet: 'Reclama tu premio ahora ingresando los datos de tu tarjeta aquí.',
                body: '¡Felicidades!\n\nHas sido seleccionado al azar para ganar un premio increíble. Haz clic aquí para canjear tu dinero:\n\n[ENLACE SOSPECHOSO]\n\nAtte,\nEl Príncipe Nigeriano.',
                date: 'Mar 5',
                read: false,
                starred: false
            },
            {
                id: 4,
                folder: 'sent',
                senderName: 'Yo',
                senderEmail: 'rosblet@rom54.os',
                subject: 'Re: Plan de Desarrollo',
                snippet: 'De acuerdo. Avancemos con la integración del sistema.',
                body: 'Hola equipo,\n\nMe parece perfecto el plan de implementar nuevos features web. Sigamos adelante con la maquetación de los estilos CSS y las variables root.\n\nSaludos.',
                date: 'Mar 2',
                read: true,
                starred: false
            }
        ];
    }

    setupEventListeners() {
        // Navegación Sidebar
        const navItems = document.querySelectorAll('.email-nav-list li');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const folder = item.getAttribute('data-folder');
                if (folder) {
                    this.switchFolder(folder, item);
                }
            });
        });

        // Botón Redactar
        const composeBtn = document.getElementById('email-compose-trigger');
        const composeModal = document.getElementById('email-compose-modal');
        const composeCloseBtn = document.getElementById('compose-close-btn');
        const composeDiscardBtn = document.getElementById('compose-discard-btn');
        const composeSendBtn = document.getElementById('compose-send-btn');
        const composeMinBtn = document.getElementById('compose-min-btn');

        if (composeBtn && composeModal) {
            composeBtn.addEventListener('click', () => {
                composeModal.style.display = 'flex';
                // Reset fields
                document.getElementById('compose-to').value = '';
                document.getElementById('compose-subject').value = '';
                document.getElementById('compose-msg').value = '';
            });

            const closeModal = () => { composeModal.style.display = 'none'; };

            if (composeCloseBtn) composeCloseBtn.addEventListener('click', closeModal);
            if (composeDiscardBtn) composeDiscardBtn.addEventListener('click', closeModal);
            if (composeMinBtn) composeMinBtn.addEventListener('click', closeModal);

            if (composeSendBtn) {
                composeSendBtn.addEventListener('click', () => {
                    this.sendEmail();
                    closeModal();
                });
            }
        }

        // Toolbar de Reader
        const backBtn = document.getElementById('email-back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                this.closeReader();
            });
        }

        const deleteBtn = document.getElementById('email-delete-btn');
        if (deleteBtn) {
            deleteBtn.addEventListener('click', () => {
                if (this.selectedEmailId) {
                    this.moveEmailToFolder(this.selectedEmailId, 'trash');
                    this.closeReader();
                }
            });
        }
    }

    switchFolder(folderName, navElement) {
        // Actualizar visualmente la selección en el sidebar
        document.querySelectorAll('.email-nav-list li').forEach(li => li.classList.remove('active'));
        if (navElement) {
            navElement.classList.add('active');
        } else {
            const fallbackNav = document.querySelector(`.email-nav-list li[data-folder="${folderName}"]`);
            if (fallbackNav) fallbackNav.classList.add('active');
        }

        this.currentFolder = folderName;
        this.closeReader(); // Siempre vuelve a la lista al cambiar carpeta
        this.renderEmailList();
    }

    renderEmailList() {
        const container = document.getElementById('email-items-container');
        if (!container) return;

        container.innerHTML = '';

        // Filtrar correos por carpeta actual
        let folderEmails = this.emails.filter(e => e.folder === this.currentFolder);

        if (this.currentFolder === 'starred') {
            folderEmails = this.emails.filter(e => e.starred && e.folder !== 'trash');
        }

        if (folderEmails.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; color: #5f6368; margin-top: 100px; font-size: 14px;">
                    No hay mensajes en esta carpeta.
                </div>
            `;
            return;
        }

        folderEmails.forEach(email => {
            const itemElement = document.createElement('div');
            itemElement.className = `email-item ${!email.read ? 'unread' : ''}`;

            const starColor = email.starred ? '#fbbc04' : '#5f6368';
            const starOpacity = email.starred ? '1' : '';

            itemElement.innerHTML = `
                <div class="item-checkbox">⬜</div>
                <div class="item-star" style="color:${starColor}; opacity:${starOpacity}">⭐</div>
                <div class="item-sender">${email.senderName}</div>
                <div class="item-snippet-container">
                    <span class="item-subject">${email.subject}</span>
                    <span class="item-snippet">- ${email.snippet}</span>
                </div>
                <div class="item-date">${email.date}</div>
            `;

            // Evento para abrir el correo
            itemElement.addEventListener('click', (e) => {
                // Prevenir abrir el correo si hicimos click en la estrella (Favorito)
                if (e.target.classList.contains('item-star')) {
                    this.toggleStar(email.id);
                    e.stopPropagation(); // Evitar desencadenar el click del item entero
                    return;
                }

                this.openEmailReader(email.id);
            });

            container.appendChild(itemElement);
        });
    }

    openEmailReader(id) {
        const email = this.emails.find(e => e.id === id);
        if (!email) return;

        this.selectedEmailId = id;

        // Marcar como leído
        if (!email.read) {
            email.read = true;
            this.updateUnreadCount();
        }

        // Popular datos
        document.getElementById('reader-subject').textContent = email.subject;
        document.getElementById('reader-sender').textContent = email.senderName;
        document.getElementById('reader-email').textContent = `<${email.senderEmail}>`;
        document.getElementById('reader-date').textContent = email.date;
        document.getElementById('reader-avatar').textContent = email.senderName.charAt(0).toUpperCase();

        const bodyContainer = document.getElementById('reader-body');
        bodyContainer.innerHTML = email.body.replace(/\n/g, '<br>');

        // Intercambiar Vistas (Ocultar lista, Mostrar Lector)
        document.getElementById('email-list-view').style.display = 'none';
        document.getElementById('email-reader-view').style.display = 'flex';
    }

    closeReader() {
        this.selectedEmailId = null;
        const listView = document.getElementById('email-list-view');
        const readerView = document.getElementById('email-reader-view');
        if (listView && readerView) {
            listView.style.display = 'flex';
            readerView.style.display = 'none';
            this.renderEmailList();
        }
    }

    toggleStar(id) {
        const email = this.emails.find(e => e.id === id);
        if (email) {
            email.starred = !email.starred;
            this.renderEmailList(); // Refrescar vista
        }
    }

    moveEmailToFolder(id, newFolder) {
        const email = this.emails.find(e => e.id === id);
        if (email) {
            email.folder = newFolder;
            this.updateUnreadCount();
            this.renderEmailList();
        }
    }

    sendEmail() {
        const to = document.getElementById('compose-to').value;
        const subject = document.getElementById('compose-subject').value || '(Sin Asunto)';
        const msg = document.getElementById('compose-msg').value;

        // Crear objeto de correo enviado
        const newEmail = {
            id: Date.now(),
            folder: 'sent',
            senderName: 'Yo',
            senderEmail: 'rosblet@rom54.os',
            subject: subject,
            snippet: msg.substring(0, 50) + '...',
            body: msg,
            date: 'Ahora',
            read: true,
            starred: false
        };

        this.emails.unshift(newEmail);

        // Simular respuesta automática tonta
        setTimeout(() => {
            const replyEmail = {
                id: Date.now() + 1,
                folder: 'inbox',
                senderName: to || 'Destinatario Desconocido',
                senderEmail: to || 'noreply@unknown.com',
                subject: `Re: ${subject}`,
                snippet: 'He recibido tu correo. Te responderé pronto.',
                body: `En respuesta a tu mensaje:\n\n> ${msg}\n\nGracias por escribir. Por el momento este es un bot automático del sistema.`,
                date: 'Recién',
                read: false,
                starred: false
            };
            this.emails.unshift(replyEmail);
            this.updateUnreadCount();

            // Si estamos en inbox, refrescar para ver la respuesta
            if (this.currentFolder === 'inbox') {
                this.renderEmailList();
            }
        }, 2000);
    }

    updateUnreadCount() {
        const countSpan = document.getElementById('inbox-count');
        if (!countSpan) return;

        const unreadInbox = this.emails.filter(e => e.folder === 'inbox' && !e.read).length;

        if (unreadInbox > 0) {
            countSpan.textContent = unreadInbox;
            countSpan.style.display = 'inline-block';
        } else {
            countSpan.style.display = 'none';
        }
    }

    receiveEmail(data) {
        const newEmail = {
            id: Date.now(),
            folder: 'inbox',
            senderName: data.senderName,
            senderEmail: data.senderEmail,
            subject: data.subject,
            snippet: data.snippet,
            body: data.body,
            date: 'Ahora',
            read: false,
            starred: false
        };

        this.emails.unshift(newEmail);
        this.updateUnreadCount();
        if (this.currentFolder === 'inbox') {
            this.renderEmailList();
        }
    }

    // Función simple para hacer el Compose arrastrable
    setupDraggableModal() {
        const modal = document.getElementById('email-compose-modal');
        const header = document.querySelector('.compose-header');

        if (!modal || !header) return;

        let isDragging = false;
        let startX, startY, initialRight, initialBottom;

        header.addEventListener('mousedown', (e) => {
            if (e.target.tagName === 'BUTTON') return;
            isDragging = true;

            // Obtener estilos computados
            const style = window.getComputedStyle(modal);
            initialRight = parseInt(style.right, 10);
            initialBottom = parseInt(style.bottom, 10);

            startX = e.clientX;
            startY = e.clientY;

            document.body.style.userSelect = 'none';
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            const dx = e.clientX - startX;
            const dy = e.clientY - startY;

            // Como usamos right/bottom en css, invertimos dx y dy
            modal.style.right = `${initialRight - dx}px`;
            modal.style.bottom = `${initialBottom - dy}px`;
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
            document.body.style.userSelect = '';
        });
    }
}
