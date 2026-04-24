# Estructura de Estilos CSS

Este directorio contiene todos los archivos CSS organizados por aplicación para el simulador de escritorio.

## 📁 Archivos CSS

### `base.css`
- **Descripción**: Estilos base del sistema operativo
- **Contenido**:
  - Reset CSS y estilos base
  - Barra de tareas
  - Área de escritorio e iconos
  - Sistema de ventanas
  - Sistema de redimensionamiento
  - Estilos responsive generales

### `console.css`
- **Descripción**: Estilos específicos para la aplicación Consola
- **Contenido**:
  - Terminal con fondo oscuro
  - Texto verde tipo terminal
  - Línea de comandos
  - Scroll personalizado

### `messenger.css`
- **Descripción**: Estilos para la aplicación de Mensajería
- **Contenido**:
  - Sidebar de contactos
  - Área de chat
  - Burbujas de mensajes
  - Input de mensajes
  - Estilos responsive

### `files.css`
- **Descripción**: Estilos para el Gestor de Archivos
- **Contenido**:
  - Barra de herramientas
  - Sidebar de unidades
  - Grid de archivos
  - Modal de archivos
  - Iconos de archivos

### `browser.css`
- **Descripción**: Estilos para el Navegador AppleBox
- **Contenido**:
  - Barra de herramientas del navegador
  - Barra de direcciones
  - Botones de navegación
  - Estilos responsive para móvil
  - Contenedor del iframe

### `chatpersonal.css`
- **Descripción**: Estilos para la aplicación ChatPersonal
- **Contenido**:
  - Sidebar de contactos personales
  - Chat con tema rosa
  - Burbujas de mensajes personalizadas
  - Input con estilo WhatsApp
  - Estilos responsive

### `almacen.css`
- **Descripción**: Estilos para el Almacén Manager - Gestión de Camiones
- **Contenido**:
  - Tema oscuro para turno nocturno
  - Sidebar con contador de camiones
  - Grid de camiones con estados dinámicos
  - Sección de empleados nocturnos
  - Control de sistemas (puertas, luces, cámaras, alarmas)
  - Notificaciones emergentes
  - Animaciones y efectos hover
  - Estilos responsive



## 🎨 Características

### **Organización Modular**
- Cada aplicación tiene su propio archivo CSS
- Fácil mantenimiento y actualización
- Separación clara de responsabilidades

### **Responsive Design**
- Todos los archivos incluyen media queries
- Adaptación a diferentes tamaños de pantalla
- Optimización para móviles

### **Consistencia Visual**
- Sistema de colores unificado
- Tipografía consistente
- Animaciones y transiciones uniformes

### **Performance**
- Carga modular de estilos
- CSS optimizado por aplicación
- Reducción de código no utilizado

## 📱 Breakpoints Responsive

- **Desktop**: > 768px
- **Tablet**: 768px - 600px
- **Mobile**: < 600px

## 🔧 Uso

Para agregar una nueva aplicación:

1. Crear un nuevo archivo CSS específico
2. Agregar el link en `desktop/escritorio.html`
3. Seguir las convenciones de nomenclatura
4. Incluir estilos responsive

## 📝 Convenciones

- **Clases**: Usar kebab-case (ej: `chat-messages`)
- **IDs**: Usar camelCase (ej: `consoleInput`)
- **Comentarios**: Documentar secciones importantes
- **Organización**: Agrupar estilos relacionados
