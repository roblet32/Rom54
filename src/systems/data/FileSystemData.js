export const DEFAULT_FILE_SYSTEM = {
    '/': { type: 'folder', name: 'Raíz', items: ['archives'] },
    '/archives': { type: 'folder', name: 'Archivos', items: ['mi-PC'] },
    '/archives/mi-PC': { type: 'folder', name: 'Mi PC', items: ['documents', 'downloads', 'music', 'pictures', 'videos'] },
    '/archives/mi-PC/documents': { type: 'folder', name: 'Documentos', items: ['instrucciones_rom54.txt', 'registro_servidores.md', 'nota_misteriosa.txt', 'reporte_mensual.md'] },
    '/archives/mi-PC/downloads': { type: 'folder', name: 'Descargas', items: ['factura_servicios.txt', 'update_v2.md'] },
    '/archives/mi-PC/music': { type: 'folder', name: 'Música', items: ['playlist_turnonoche.txt'] },
    '/archives/mi-PC/pictures': { type: 'folder', name: 'Imágenes', items: ['esquema_servidor.txt', 'foto_sospechosa.txt'] },
    '/archives/mi-PC/videos': { type: 'folder', name: 'Videos', items: ['log_camara_04.txt'] }
};

export const DEFAULT_FILE_CONTENTS = {
    'instrucciones_rom54.txt': `=== MANUAL DE EMPLEADO - ROM54 ===\n\nBienvenido a tu nuevo puesto como Técnico de Sistemas.\nTu trabajo principal consiste en monitorear los servidores de la empresa.\n\nReglas básicas:\n1. No apagues los servidores principales sin autorización.\n2. Revisa el estado de la red ("server-status all" en la consola) cada hora.\n3. Cualquier anomalía debe reportarse al supervisor.\n\nRecientemente hemos experimentado pequeñas fluctuaciones de energía en el sector 4. \nMantente atento.`,
    'registro_servidores.md': `# Registro de Actividad de Servidores\n\n- **14/Oct**: Todo normal.\n- **18/Oct**: Caída temporal en el servidor de base de datos. Reiniciado manualmente.\n- **23/Oct**: Se detectó una señal anómala entrante. Origen desconocido. Los puertos de firewall bloquearon el acceso, pero el ancho de banda bajó un 15%.\n- **26/Oct**: El operador anterior renunció sin dar explicaciones. Dejó sus cosas en el escritorio.`,
    'nota_misteriosa.txt': `no confies en la lectura de los monitores. algo esta consumiendo los recursos por la noche. \nrevisa los logs del servidor 3. \n\nno estamos solos en esta red.`,
    'reporte_mensual.md': `# Reporte Mensual - Octubre 2025\n\n* **Consumo Energético**: +24% (Investigar anomalía en Sector 4)\n* **Incidentes de Seguridad**: 2 intentos de acceso no autorizados.\n* **Rendimiento General**: Óptimo.\n\nNota del Gerente: El nuevo turno nocturno parece estar funcionando, pero hay quejas sobre ruidos extraños en el pasillo principal.`,
    'factura_servicios.txt': `FACTURA ELECTRÓNICA - SERVICIOS ROM54\n=====================================\nPeriodo: Septiembre 2025\nMonto Total: $4,502.50\n\nDetalle:\n- Internet Fibra Óptica: $500.00\n- Electricidad: $3,800.00 (Excedente por alto consumo nocturno)\n- Agua: $202.50\n\nESTADO: PENDIENTE DE PAGO`,
    'update_v2.md': `# Notas de la versión - Update v2.0.1\n\n- Mejoras en el sistema de consola.\n- Parche de seguridad crítico en los protocolos de mensajería.\n- **CORRECCIÓN:** Solucionado el fallo que encendía la cámara de seguridad 4 sin motivo aparente.`,
    'playlist_turnonoche.txt': `Mi Playlist para sobrevivir al turno de noche 🎧\n\n1. The Midnight - Sunset\n2. Kavinsky - Nightcall\n3. FM-84 - Running in the Night\n4. Gunship - Tech Noir\n5. Timecop1983 - On the Run\n\n(No poner el volumen muy alto, a veces no escucho si alguien entra al pasillo...)`,
    'esquema_servidor.txt': `[REPRESENTACIÓN ASCII - MAPA DE RED]\n\n   (Internet)\n       |\n  [Firewall] --- [Servidor 1: Web]\n       |\n  [Router_Core]\n   /       \\\n[Srv 2: BD] [Srv 3: ???]\n\n*Nota escrita a mano: ¿Por qué el Servidor 3 no aparece en el inventario oficial?`,
    'foto_sospechosa.txt': `[ARCHIVO DE IMAGEN DAÑADO]\n\nMetadatos recuperados:\nFecha: 24/Oct/2025 03:15 AM\nUbicación: Pasillo Sector 4\n\nAnálisis de la imagen: Se observa una sombra alargada cerca de los racks de servidores. La distorsión estática impide ver detalles claros.`,
    'log_camara_04.txt': `=== TRANSCRIPCIÓN - CÁMARA 04 ===\n02:00:00 - Pasillo vacío.\n02:14:30 - Luces parpadean.\n02:15:12 - Una figura no identificada pasa caminando hacia la sala de servidores.\n02:15:40 - La cámara pierde señal (Estática).\n02:45:00 - Señal recuperada. La puerta de la sala de servidores está abierta.`
};

