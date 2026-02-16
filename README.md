# 🚲 MasterBikes Web Platform (Demo)

Proyecto académico desarrollado durante el primer semestre de 2024.  
Consiste en una aplicación web demostrativa para la gestión básica de usuarios y simulación de servicios de arriendo de bicicletas.

El sistema fue creado con fines educativos para aplicar conceptos iniciales de desarrollo web backend y frontend usando Django.


## 📌 Descripción

MasterBikes es una plataforma web prototipo que permite a los usuarios:

- Crear cuentas
- Iniciar sesión
- Simular arriendo de bicicletas
- Contactar soporte
- Recuperar contraseña

No corresponde a un sistema productivo ni comercial, sino a una implementación demostrativa enfocada en aprendizaje.


## 🧠 Objetivo del proyecto

Aplicar conocimientos de:

- Arquitectura MVC en Django
- Manejo de formularios
- Autenticación básica de usuarios
- Integración frontend + backend
- Estructura de proyecto web real

## Demostracion

![demo](./assets/demo.png)


## 🧩 Funcionalidades

| Módulo | Descripción |
|------|------|
| Registro | Creación de cuentas de usuario |
| Login | Autenticación de usuarios |
| Arriendo | Simulación de solicitud de bicicletas |
| Soporte | Formulario de contacto |
| Recuperación | Restablecimiento de contraseña |

## ▶️ Ejecución del proyecto

### 1. Clonar repositorio
```bash
git clone https://github.com/cruch5357/MasterBikes
cd MasterBikes
```

### 2. Crear entorno virtual
```bash
python -m venv venv
```

**Windows**
```bash
venv\Scripts\activate
```

**Linux / Mac**
```bash
source venv/bin/activate
```

### 3. Instalar dependencias
```bash
pip install django
```

### 4. Ejecutar servidor
```bash
python manage.py runserver
```

### 5. Abrir en navegador
```
http://127.0.0.1:8000/
```

