export class MessengerSystem {
    constructor() {
        this.currentContact = 'soporte';
        this.messages = {
            soporte: [
                {
                    type: 'received',
                    content: '¡Hola! Soy el asistente de soporte técnico. ¿En qué puedo ayudarte hoy?',
                    time: '12:00'
                }
            ],
            sistema: [
                {
                    type: 'received',
                    content: 'Sistema operativo funcionando correctamente. Todos los servicios están activos.',
                    time: '12:00'
                }
            ]
        };
        this.responses = {
            soporte: {
                'hola': '¡Hola! ¿Cómo puedo ayudarte hoy?',
                'ayuda': 'Estoy aquí para ayudarte. ¿Qué problema tienes?',
                'consola': 'Para abrir la consola, haz clic en el icono de la consola en el escritorio o escribe "console" en la barra de tareas.',
                'mensajería': 'Ya estás en la aplicación de mensajería. ¿Necesitas ayuda con algo específico?',
                'error': '¿Podrías describir el error que estás experimentando?',
                'bug': 'He registrado tu reporte de bug. Nuestro equipo lo revisará pronto.',
                'gracias': '¡De nada! Estoy aquí para ayudarte siempre que lo necesites.',
                'adiós': '¡Hasta luego! Que tengas un buen día.',
                'default': 'Entiendo tu consulta. ¿Podrías ser más específico para poder ayudarte mejor?'
            },
            sistema: {
                'estado': 'Todos los sistemas están funcionando correctamente. No hay problemas reportados.',
                'memoria': 'Uso de memoria: 45%. Rendimiento óptimo.',
                'cpu': 'Uso de CPU: 23%. Sistema funcionando sin problemas.',
                'red': 'Conexión de red estable. Velocidad: 100 Mbps.',
                'archivos': 'Sistema de archivos funcionando correctamente. Espacio disponible: 85%.',
                'default': 'Comando reconocido. Sistema operativo estable.'
            }
        };
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMessages();
    }

    setupEventListeners() {
        // Envío de mensajes
        const sendButton = document.getElementById('send-message');
        const messageInput = document.getElementById('message-input');

        if (sendButton) {
            sendButton.addEventListener('click', () => {
                this.sendMessage();
            });
        }

        if (messageInput) {
            messageInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Cambio de contactos
        document.querySelectorAll('.contact').forEach(contact => {
            contact.addEventListener('click', (e) => {
                const contactName = e.currentTarget.dataset.contact;
                this.switchContact(contactName);
            });
        });
    }

    sendMessage() {
        const messageInput = document.getElementById('message-input');
        const message = messageInput.value.trim();

        if (!message) return;

        // Agregar mensaje del usuario
        this.addMessage('sent', message);
        messageInput.value = '';

        // Forzar scroll después de enviar mensaje
        setTimeout(() => {
            const chatMessages = document.getElementById('chat-messages');
            if (chatMessages) {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        }, 100);

        // Simular respuesta automática
        setTimeout(() => {
            this.generateResponse(message);
        }, 1000 + Math.random() * 2000); // Respuesta entre 1-3 segundos
    }

    addMessage(type, content) {
        const time = new Date().toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });

        const message = {
            type: type,
            content: content,
            time: time
        };

        // Agregar a la lista de mensajes
        if (!this.messages[this.currentContact]) {
            this.messages[this.currentContact] = [];
        }
        this.messages[this.currentContact].push(message);

        // Mostrar en la interfaz
        this.displayMessage(message);
    }

    displayMessage(message) {
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;

        const messageElement = document.createElement('div');
        messageElement.className = `message ${message.type}`;

        messageElement.innerHTML = `
            <div class="message-content">
                ${this.escapeHtml(message.content)}
            </div>
            <div class="message-time">${message.time}</div>
        `;

        chatMessages.appendChild(messageElement);

        // Scroll simple y directo
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Limitar el número de mensajes para evitar problemas de rendimiento
        this.limitMessages(chatMessages);
    }

    scrollToBottom(element) {
        // Scroll simple y directo
        element.scrollTop = element.scrollHeight;
    }

    limitMessages(chatMessages) {
        const maxMessages = 500; // Máximo 500 mensajes
        const messages = chatMessages.querySelectorAll('.message');

        if (messages.length > maxMessages) {
            // Eliminar los mensajes más antiguos
            const messagesToRemove = messages.length - maxMessages;
            for (let i = 0; i < messagesToRemove; i++) {
                if (messages[i]) {
                    messages[i].remove();
                }
            }
        }
    }

    generateResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let response = '';

        // Buscar respuesta específica
        for (const [key, value] of Object.entries(this.responses[this.currentContact])) {
            if (lowerMessage.includes(key)) {
                response = value;
                break;
            }
        }

        // Si no hay respuesta específica, usar la respuesta por defecto
        if (!response) {
            response = this.responses[this.currentContact].default;
        }

        // Agregar variaciones para hacer las respuestas más naturales
        response = this.addVariation(response);

        this.addMessage('received', response);

        // Forzar scroll después de la respuesta automática
        setTimeout(() => {
            const chatMessages = document.getElementById('chat-messages');
            if (chatMessages) {
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }
        }, 100);
    }

    addVariation(response) {
        const variations = [
            response,
            response + ' 😊',
            response + ' 👍',
            '¡' + response + '!',
            response + ' Espero que esto te ayude.'
        ];

        return variations[Math.floor(Math.random() * variations.length)];
    }

    switchContact(contactName) {
        // Actualizar contacto activo
        document.querySelectorAll('.contact').forEach(contact => {
            contact.classList.remove('active');
        });
        document.querySelector(`[data-contact="${contactName}"]`).classList.add('active');

        // Actualizar header del chat
        const chatHeader = document.querySelector('.chat-contact');
        if (chatHeader) {
            const contact = document.querySelector(`[data-contact="${contactName}"]`);
            const avatar = contact.querySelector('.contact-avatar').textContent;
            const name = contact.querySelector('.contact-name').textContent;

            chatHeader.innerHTML = `
                <div class="contact-avatar">${avatar}</div>
                <div class="contact-name">${name}</div>
            `;
        }

        this.currentContact = contactName;
        this.loadMessages();
    }

    loadMessages() {
        const chatMessages = document.getElementById('chat-messages');
        if (!chatMessages) return;

        // Limpiar mensajes actuales
        chatMessages.innerHTML = '';

        // Cargar mensajes del contacto actual
        if (this.messages[this.currentContact]) {
            this.messages[this.currentContact].forEach(message => {
                this.displayMessage(message);
            });
        }

        // Scroll al final
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Método para agregar mensajes programados
    scheduleMessage(message, delay) {
        setTimeout(() => {
            this.addMessage('received', message);
        }, delay);
    }

    // Método para simular notificaciones
    showNotification(message) {
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Mensajería', {
                body: message,
                icon: '💬'
            });
        }
    }



    // Método para exportar conversación
    exportConversation() {
        const conversation = this.messages[this.currentContact] || [];
        const text = conversation.map(msg =>
            `[${msg.time}] ${msg.type === 'sent' ? 'Tú' : 'Contacto'}: ${msg.content}`
        ).join('\n');

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `conversacion_${this.currentContact}_${new Date().toISOString().split('T')[0]}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }
}
