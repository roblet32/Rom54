# Simulador de Escritorio

Un simulador interactivo de escritorio con dos aplicaciones principales: **Consola de Comandos** y **Mensajería**.

## 🚀 Características

### Escritorio Principal
- **Barra de tareas** con botón de inicio y reloj en tiempo real
- **Iconos de escritorio** para acceder a las aplicaciones
- **Sistema de ventanas** con funcionalidad completa
- **Diseño moderno** con efectos visuales y animaciones

### Aplicaciones

#### 📟 Consola de Comandos
- Terminal interactivo con comandos reales
- Historial de comandos
- Comandos disponibles:
  - `help` - Mostrar ayuda
  - `clear` - Limpiar consola
  - `date` - Mostrar fecha actual
  - `time` - Mostrar hora actual
  - `echo [texto]` - Mostrar texto
  - `ls` - Listar archivos del sistema
  - `whoami` - Información del usuario
  - `system` - Información del sistema
  - `messenger` - Abrir aplicación de mensajería

#### 💬 Mensajería
- Chat interactivo con respuestas automáticas
- Dos contactos disponibles:
  - **Soporte Técnico** - Asistente de ayuda
  - **Sistema** - Información del sistema
- Respuestas inteligentes basadas en palabras clave
- Interfaz moderna similar a aplicaciones de mensajería reales

#### 📁 Archivos
- Explorador interactivo del sistema de archivos virtual.
- Navegación por directorios ("Mi PC", "Escritorio", "Documentos").
- Botones de navegación (Atrás, Adelante, Subir, Actualizar).

#### 🌐 Navegador (AppleBox)
- Simulador de navegador web.
- Barra de direcciones interactiva y botones de navegación.
- Visualización de contenido simulado mediante iframes.

#### 💕 ChatPersonal
- Aplicación de mensajería para interacciones narrativas/personales.
- Contactos variados: Sofia, Pepe, Manager, Dorl.
- Interfaz dedicada y separada del soporte técnico.

#### 🏪 Almacén (Turno Nocturno)
- Minijuego / Panel de gestión.
- Administración y supervisión de camiones, empleados y sistemas.
- Sistema de estadísticas y contadores en tiempo real.

#### 🐍 Snake Game
- El clásico juego de la serpiente integrado en una ventana.
- Controles por teclado, puntuación en tiempo real y registro de mejor puntuación.
- Botones de control para iniciar o reiniciar la partida.

#### 📝 Notepad
- Bloc de notas funcional.
- Barra de herramientas con atajos (Nuevo, Abrir, Guardar, Buscar, Reemplazar).
- Diálogos interactivos para búsqueda y reemplazo de texto.

### Sistema de Ventanas
- **Arrastrar y soltar** para mover ventanas
- **Minimizar, maximizar y cerrar** ventanas
- **Gestión de foco** automática
- **Posicionamiento inteligente** para evitar superposición
- **Redimensionamiento** (en ventanas compatibles como el Navegador)

## 🎮 Cómo Usar

1. **Abrir el simulador**: Abre el archivo `desktop/escritorio.html` en tu navegador
2. **Acceder a las aplicaciones**:
   - Haz clic en los iconos del escritorio
   - O usa los botones en la barra de tareas
3. **Usar la consola**:
   - Escribe comandos en la línea de entrada
   - Presiona Enter para ejecutar
   - Usa `help` para ver todos los comandos disponibles
4. **Usar la mensajería**:
   - Selecciona un contacto en la barra lateral
   - Escribe mensajes y presiona Enter o el botón Enviar
   - Recibe respuestas automáticas inteligentes

## 🛠️ Comandos de la Consola

### Comandos Básicos
```bash
help          # Mostrar ayuda
clear         # Limpiar consola
date          # Mostrar fecha
time          # Mostrar hora
echo Hola     # Mostrar texto
```

### Comandos del Sistema
```bash
ls            # Listar archivos
whoami        # Información del usuario
system        # Información del sistema
messenger     # Abrir mensajería
```

## 💬 Chat con la Mensajería

### Palabras Clave para Soporte Técnico
- "hola" - Saludo
- "ayuda" - Solicitar ayuda
- "consola" - Información sobre la consola
- "error" - Reportar error
- "bug" - Reportar bug
- "gracias" - Agradecimiento

### Palabras Clave para Sistema
- "estado" - Estado del sistema
- "memoria" - Uso de memoria
- "cpu" - Uso de CPU
- "red" - Estado de la red
- "archivos" - Sistema de archivos

## 🎨 Características Visuales

- **Diseño moderno** con gradientes y efectos de cristal
- **Animaciones suaves** en todas las interacciones
- **Responsive** para diferentes tamaños de pantalla
- **Efectos de hover** y transiciones
- **Iconos emoji** para mejor experiencia visual

## 📁 Estructura del Proyecto

```
Rom54/
├── desktop/
│   └── escritorio.html      # Archivo principal
├── src/systems/
│   ├── DesktopSystem.js     # Sistema principal
│   ├── ConsoleSystem.js     # Sistema de consola
│   ├── MessengerSystem.js   # Sistema de mensajería
│   ├── FileManager.js       # Gestor de archivos
│   ├── BrowserSystem.js     # Navegador web
│   ├── NotepadSystem.js     # Bloc de notas
│   ├── ChatPersonalSystem.js# Mensajería personal
│   ├── AlmacenSystem.js     # Minijuego de gestión
│   ├── SnakeGameSystem.js   # Minijuego de Snake
│   ├── WindowManager.js     # Gestor de ventanas
│   └── ResizeManager.js     # Gestor de redimensionamiento
├── assets/styles/
│   └── desktop.css          # Estilos del escritorio
└── README.md               # Este archivo
```

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura del simulador
- **CSS3** - Estilos y animaciones
- **JavaScript ES6+** - Funcionalidad interactiva
- **LocalStorage** - Persistencia de datos (opcional)

## 🚀 Instalación y Uso

Este proyecto utiliza **Vite** para el desarrollo y empaquetado.

1. **Clona el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/rom54.git
   cd rom54
   ```

2. **Instala las dependencias**:
   ```bash
   npm install
   ```

3. **Inicia el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. **Abre el navegador** en la dirección indicada (generalmente `http://localhost:5173`).

> [!NOTE]
> Dado que el proyecto usa módulos de JavaScript (ESM), es necesario servirlo a través de un servidor web (como el que proporciona Vite) para que funcione correctamente.


## 🎯 Funcionalidades Futuras

- [ ] Calculadora
- [ ] Reproductor de música
- [ ] Personalización de fondos de pantalla
- [ ] Sonidos del sistema extendidos
- [ ] Notificaciones push
- [ ] Modo oscuro/claro
- [ ] Atajos de teclado globales
- [ ] Sistema de usuarios múltiples
- [ ] Más mini-juegos

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Puedes:
- Reportar bugs
- Sugerir nuevas características
- Mejorar la documentación
- Agregar nuevas aplicaciones

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

---

**¡Disfruta explorando el simulador de escritorio!** 🖥️✨
