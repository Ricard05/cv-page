# CV - React + Vite

Proyecto básico de React con Vite usando Docker.

## Requisitos

- Docker
- Docker Compose

## Instrucciones de uso

### Iniciar el proyecto en modo desarrollo

```bash
docker-compose up
```

Esto construirá la imagen de Docker, instalará las dependencias y ejecutará el servidor de desarrollo.

La aplicación estará disponible en: http://localhost:5173

### Reconstruir la imagen (después de cambios en dependencias)

```bash
docker-compose up --build
```

### Detener el proyecto

```bash
docker-compose down
```

### Ejecutar comandos npm dentro del contenedor

```bash
# Instalar una nueva dependencia
docker-compose exec app npm install nombre-paquete

# Ejecutar build
docker-compose exec app npm run build

# Ver preview de producción
docker-compose exec app npm run preview
```

## Estructura del proyecto

```
cv/
├── src/
│   ├── App.jsx          # Componente principal
│   ├── App.css          # Estilos del componente App
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html           # HTML principal
├── vite.config.js       # Configuración de Vite
├── package.json         # Dependencias del proyecto
├── Dockerfile           # Configuración de Docker
└── docker-compose.yml   # Orquestación de Docker
```

## Tecnologías

- React 18.3
- Vite 6.0
- Node 20 (Alpine)
- Docker
