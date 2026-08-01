# 📝 TODO App - Expo & React Native

Aplicación interactiva de gestión de tareas (TODO App) desarrollada con **React Native** y **Expo Router**. Este proyecto documenta la evolución progresiva de la arquitectura, interfaz de usuario (UI), experiencia de usuario (UX) y optimización de rendimiento en React Native.

---

## 📸 Evolución del Proyecto y Versiones

A continuación se detalla la progresión del desarrollo junto con las capturas de cada versión:

### 🔹 Versión 1 (V1) - Lista Base y Estructura Inicial
![MIS TAREAS V1](./assets/images/MIS%20TAREAS%20V1.jpg)

- **Cambios realizados:**
  - Implementación inicial del diseño base con soporte para interfaz en modo oscuro (*Dark Mode*).
  - Creación de la estructura del encabezado con contador de tareas activas.
  - Formulario de entrada rápida visible en la pantalla principal para agregar ítems a la lista.
  - Renderizado preliminar de la lista de tareas.

---

### 🔹 Versión 2 (V2) - Componente EmptyState y Modales Básicos
![V2 JS](./assets/images/V2%20JS.png)

- **Cambios realizados:**
  - **Componente `EmptyState`**: Se agregó una vista con ilustración/emoji y mensaje amigable para cuando no hay tareas agregadas.
  - **Introducción de Modales**: Se refactorizó la interfaz para mover el formulario de entrada dentro de un `Modal` deslizable de React Native.
  - **Botón `+ Nueva Tarea`**: El formulario se oculta de la pantalla principal y ahora se despliega mediante una acción explícita del usuario.

---

### 🔹 Versión 3 (V3) - Confirmación de Borrado y UX Profesional
![V3 JS (MODALES)](./assets/images/V3%20JS%20(MODALES).jpg)

- **Cambios realizados:**
  - **`DeleteConfirmModal`**: Incorporación de un modal de confirmación antes de eliminar una tarea para prevenir borrados accidentales.
  - **Mejoras de UX en Modales**:
    - Capa translúcida (*Backdrop*) interactiva que permite cerrar los modales al presionar fuera del contenedor.
    - Soporte para `KeyboardAvoidingView` permitiendo una correcta interacción del teclado virtual en dispositivos móviles y web.
  - **Optimización con `useCallback`**: Memoización de manejadores de eventos para prevenir re-renderizados innecesarios en la lista.

---

### 🔹 Versión 4 (V4) - Reestructuración de Arquitectura & Limpieza
![V4 JS](./assets/images/V4%20JS.jpg)

- **Cambios realizados:**
  - **Estructura Estándar de Expo Router**: Se extrajeron los componentes de la subcarpeta interna `app/(tabs)/src/components/` y se movieron a la raíz del proyecto `/components/`.
  - **Sistema de Temas Centralizado**: Consolidación total de constantes visuales en `constants/theme.js` accesible de forma global mediante `@/constants/theme`.
  - **Rutas de Aliases `@/`**: Configuración de imports limpios para `Header`, `TaskItem`, `TaskModal`, `DeleteConfirmModal`, `EmptyState` y `Footer`.
  - **Limpieza de Tabs**: Remoción de pestañas innecesarias y código legado (`explore.js`).

---

## 📂 Estructura Final del Proyecto

```
expo-go/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.js         # Configuración del Tab Navigator
│   │   └── index.js           # Pantalla principal (Lista de Tareas)
│   ├── _layout.js             # Layout raíz de Expo Router
│   └── modal.js               # Pantalla modal general
├── assets/
│   └── images/                # Capturas de pantalla de las versiones
├── components/                # Componentes modulares y reutilizables
│   ├── DeleteConfirmModal.js  # Modal de confirmación para eliminar
│   ├── EmptyState.js          # Pantalla de estado vacío
│   ├── Footer.js              # Pie de página informativo
│   ├── Header.js              # Encabezado principal y contador
│   ├── TaskItem.js            # Fila / Tarjeta individual de cada tarea
│   └── TaskModal.js           # Modal de creación de tareas
├── constants/
│   └── theme.js               # Sistema centralizado de colores y espaciados
├── app.json                   # Configuración del proyecto Expo
├── package.json               # Dependencias del proyecto
└── README.md                  # Documentación principal
```

---

## 🚀 Instalación y Uso Local

1. **Clonar e instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npx expo start
   ```

3. **Ejecutar:**
   - Escanea el código QR con **Expo Go** en Android o la app de Cámara en iOS.
   - Presiona `w` para abrir en la web o `a` para emulador Android.

---

## 📦 Construcción (Build) con EAS

El proyecto cuenta con configuración lista para **EAS Build**:

```bash
npx eas-cli build -p android --profile preview
```

---

## 🛠️ Tecnologías Utilizadas

- **React Native** (v0.81.5)
- **Expo** (~54.0.35)
- **Expo Router** (v6.0.24 - File-based routing)
- **React Native Safe Area Context**
- **EAS Build**
