# TODO App - Expo & React Native

Esta es una aplicación de lista de tareas (TODO App) construida con **React Native** y **Expo Router**. Representa el **Ejercicio 08: TODO App - Transición (Modales y UX)**, sirviendo como puente entre una modularización básica y una arquitectura más profesional.

## 🚀 Características Principales

1. **Gestión de Tareas**: Permite añadir y eliminar tareas fácilmente.
2. **Componente Modal (`TaskModal`)**: Mejora la experiencia de usuario (UX) ocultando el formulario de creación detrás de un botón y mostrándolo solo cuando es necesario.
3. **Manejo de Estados Vacíos (`EmptyState`)**: Proporciona retroalimentación visual amigable cuando la lista de tareas está vacía.
4. **Sistema de Temas Centralizado (`theme.js`)**: Uso de una paleta de colores coherente en toda la aplicación para facilitar el mantenimiento y diseño.
5. **EAS Build Configurado**: Listo para generar builds de Android en la nube.

## 📂 Estructura del Proyecto

El código fuente principal se encuentra dentro de `app/(tabs)/src/`:

```
app/(tabs)/
├── index.js                  # Pantalla principal (Lista de tareas)
└── src/
    ├── components/
    │   ├── EmptyState.js     # Vista cuando no hay tareas
    │   ├── Footer.js         # Pie de página informativo
    │   ├── Header.js         # Encabezado con contador y botón de añadir
    │   ├── TaskItem.js       # Componente individual de cada tarea
    │   └── TaskModal.js      # Modal para crear nuevas tareas
    └── constants/
        └── theme.js          # Definición de colores, espaciados y radios
```

## 🛠️ Instalación y Uso Local

1. Instala las dependencias:
   ```bash
   npm install
   ```

2. Inicia el servidor de desarrollo:
   ```bash
   npx expo start
   ```

3. Escanea el código QR con **Expo Go** (Android) o la aplicación de Cámara (iOS), o presiona `a` para abrir en el emulador de Android.

## 📦 Construcción (Build) con EAS

El proyecto ya está inicializado con un repositorio Git local y vinculado a EAS Build.

Para generar un APK de Android en la nube para probar:

```bash
npx eas-cli build -p android --profile preview
```

## 📚 Tecnologías Utilizadas

- **React Native** (v0.81.5)
- **Expo** (~54.0.35)
- **Expo Router** (Enrutamiento basado en archivos)
- **EAS Build** (Despliegue y construcción en la nube)
