export const DEFAULT_FILE_SYSTEM = {
    '/': { type: 'folder', name: 'Raíz', items: ['archives'] },
    '/archives': { type: 'folder', name: 'Archivos', items: ['mi-PC'] },
    '/archives/mi-PC': { type: 'folder', name: 'Mi PC', items: ['desktop', 'documents', 'downloads', 'music', 'pictures', 'videos'] },
    '/archives/mi-PC/desktop': { type: 'folder', name: 'Escritorio', items: [] },
    '/archives/mi-PC/documents': { type: 'folder', name: 'Documentos', items: ['instrucciones_rom54.txt', 'registro_servidores.md', 'nota_misteriosa.txt'] },
    '/archives/mi-PC/downloads': { type: 'folder', name: 'Descargas', items: [] },
    '/archives/mi-PC/music': { type: 'folder', name: 'Música', items: [] },
    '/archives/mi-PC/pictures': { type: 'folder', name: 'Imágenes', items: [] },
    '/archives/mi-PC/videos': { type: 'folder', name: 'Videos', items: [] }
};

export const DEFAULT_FILE_CONTENTS = {
    'instrucciones_rom54.txt': `=== MANUAL DE EMPLEADO - ROM54 ===\n\nBienvenido a tu nuevo puesto como Técnico de Sistemas.\nTu trabajo principal consiste en monitorear los servidores de la empresa.\n\nReglas básicas:\n1. No apagues los servidores principales sin autorización.\n2. Revisa el estado de la red ("server-status all" en la consola) cada hora.\n3. Cualquier anomalía debe reportarse al supervisor.\n\nRecientemente hemos experimentado pequeñas fluctuaciones de energía en el sector 4. \nMantente atento.`,
    'registro_servidores.md': `# Registro de Actividad de Servidores\n\n- **14/Oct**: Todo normal.\n- **18/Oct**: Caída temporal en el servidor de base de datos. Reiniciado manualmente.\n- **23/Oct**: Se detectó una señal anómala entrante. Origen desconocido. Los puertos de firewall bloquearon el acceso, pero el ancho de banda bajó un 15%.\n- **26/Oct**: El operador anterior renunció sin dar explicaciones. Dejó sus cosas en el escritorio.`,
    'nota_misteriosa.txt': `no confies en la lectura de los monitores. algo esta consumiendo los recursos por la noche. \nrevisa los logs del servidor 3. \n\nno estamos solos en esta red.`
};

