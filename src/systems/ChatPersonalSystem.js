export class ChatPersonalSystem {
    constructor() {
        this.currentContact = 'sofia';
        this.contacts = {
            sofia: {
                name: 'Sofia',
                avatar: '💕',
                status: 'En línea',
                messages: [
                    {
                        type: 'received',
                        content: '¡Hola amor! ¿Cómo va tu primer día en el trabajo?',
                        time: '12:00'
                    }
                ]
            },
            pepe: {
                name: 'Pepe',
                avatar: '👥',
                status: 'En línea',
                messages: [
                    {
                        type: 'received',
                        content: '¡Hermano! Este trabajo es raro, ¿verdad?',
                        time: '12:05'
                    }
                ]
            },
            manager: {
                name: 'Manager',
                avatar: '👔',
                status: 'En línea',
                messages: [
                    {
                        type: 'received',
                        content: 'Espero que te estés adaptando bien...',
                        time: '12:10'
                    }
                ]
            },
            dorl: {
                name: 'Dorl',
                avatar: '👴',
                status: 'En línea',
                messages: [
                    {
                        type: 'received',
                        content: 'Hola nuevo. Te voy a dar algunos consejos...',
                        time: '12:15'
                    }
                ]
            }
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadContact(this.currentContact);

        // Escuchar eventos de progreso para inyectar mensajes de historia
        window.addEventListener('progress:flag_unlocked', (e) => {
            if (e.detail.flag === 'hacker_lvl1_unlocked') {
                setTimeout(() => {
                    this.receiveMessage('pepe', '¡Oye! ¿Qué hiciste? Acabo de ver una alerta de seguridad saltar en mi monitor... ¿estás intentando entrar a la red prohibida?');
                }, 3000);
            }
        });
    }

    setupEventListeners() {
        // Contactos en la sidebar
        const contacts = document.querySelectorAll('#chatpersonal-window .contact');
        contacts.forEach(contact => {
            contact.addEventListener('click', () => {
                const contactId = contact.dataset.contact;
                this.switchContact(contactId);
            });
        });

        // Envío de mensajes
        const sendBtn = document.getElementById('send-chatpersonal');
        const input = document.getElementById('chatpersonal-input');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
        }

        if (input) {
            input.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
    }

    switchContact(contactId) {
        // Actualizar contacto activo
        this.currentContact = contactId;

        // Actualizar UI de contactos
        const contacts = document.querySelectorAll('#chatpersonal-window .contact');
        contacts.forEach(contact => {
            contact.classList.remove('active');
            if (contact.dataset.contact === contactId) {
                contact.classList.add('active');
            }
        });

        // Actualizar header del chat
        this.updateChatHeader(contactId);

        // Cargar mensajes del contacto
        this.loadContact(contactId);
    }

    updateChatHeader(contactId) {
        const contact = this.contacts[contactId];
        const chatHeader = document.querySelector('#chatpersonal-window .chat-contact');

        if (chatHeader && contact) {
            chatHeader.innerHTML = `
                <div class="contact-avatar">${contact.avatar}</div>
                <div class="contact-name">${contact.name}</div>
            `;
        }
    }

    loadContact(contactId) {
        const contact = this.contacts[contactId];
        if (!contact) return;

        const messagesContainer = document.getElementById('chatpersonal-messages');
        if (!messagesContainer) return;

        // Limpiar mensajes actuales
        messagesContainer.innerHTML = '';

        // Cargar mensajes del contacto
        contact.messages.forEach(message => {
            this.addMessageToUI(message, false);
        });

        // Scroll al final
        this.scrollToBottom();
    }

    sendMessage() {
        const input = document.getElementById('chatpersonal-input');
        if (!input) return;

        const message = input.value.trim();
        if (!message) return;

        // Agregar mensaje enviado
        const sentMessage = {
            type: 'sent',
            content: message,
            time: this.getCurrentTime()
        };

        // Guardar en el contacto actual
        this.contacts[this.currentContact].messages.push(sentMessage);

        // Mostrar en UI
        this.addMessageToUI(sentMessage, true);

        // Limpiar input
        input.value = '';

        // Simular respuesta del contacto
        this.simulateResponse();
    }

    simulateResponse() {
        const contact = this.contacts[this.currentContact];
        if (!contact) return;

        // Respuestas específicas por contacto
        const responses = {
            sofia: [
                '¡Te quiero mucho! 💕',
                'Ten cuidado en ese trabajo, ¿vale?',
                '¿Ya conociste a tus compañeros?',
                'Me alegra que te vaya bien 😊',
                '¿Has visto algo extraño?'
            ],
            pepe: [
                '¡Este lugar es súper raro!',
                '¿Has notado las cámaras por todas partes?',
                'Dorl me contó cosas muy extrañas...',
                'El jefe nunca aparece en persona',
                'Hay algo que no me gusta de aquí'
            ],
            manager: [
                'Espero que te estés adaptando bien...',
                'Recuerda: no hables con nadie sobre lo que ves',
                'Confía en mí, todo está bajo control',
                'Hay áreas restringidas por tu seguridad',
                'El almacén tiene... secretos'
            ],
            dorl: [
                'Hola nuevo. Te voy a dar algunos consejos...',
                'Hay cosas que no deberías ver, pero las verás',
                'El jefe... no es quien dice ser',
                'Ten cuidado con las cámaras',
                'El sótano está prohibido por una razón'
            ]
        };

        const contactResponses = responses[this.currentContact] || ['...'];
        const randomResponse = contactResponses[Math.floor(Math.random() * contactResponses.length)];

        // Simular delay de respuesta
        setTimeout(() => {
            const receivedMessage = {
                type: 'received',
                content: randomResponse,
                time: this.getCurrentTime()
            };

            // Guardar respuesta
            this.contacts[this.currentContact].messages.push(receivedMessage);

            // Mostrar en UI
            this.addMessageToUI(receivedMessage, true);
        }, 1000 + Math.random() * 2000); // Delay entre 1-3 segundos
    }

    addMessageToUI(message, scroll = true) {
        const messagesContainer = document.getElementById('chatpersonal-messages');
        if (!messagesContainer) return;

        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.type}`;

        messageElement.innerHTML = `
            <div class="message-content">
                ${message.content}
            </div>
            <div class="message-time">${message.time}</div>
        `;

        messagesContainer.appendChild(messageElement);

        if (scroll) {
            this.scrollToBottom();
        }
    }

    scrollToBottom() {
        const messagesContainer = document.getElementById('chatpersonal-messages');
        if (messagesContainer) {
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    receiveMessage(contactId, content) {
        if (!this.contacts[contactId]) return;

        const receivedMessage = {
            type: 'received',
            content: content,
            time: this.getCurrentTime()
        };

        this.contacts[contactId].messages.push(receivedMessage);

        // Si es el contacto actual, mostrar de inmediato
        if (this.currentContact === contactId) {
            this.addMessageToUI(receivedMessage, true);
        } else {
            // Notificación visual (podríamos añadir un puntito rojo en el futuro)
            console.log(`Nuevo mensaje de ${contactId}: ${content}`);
        }
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
    }
}
