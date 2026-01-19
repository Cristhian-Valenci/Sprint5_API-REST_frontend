# 🍸 Cocteleando App – Frontend

Aplicación frontend desarrollada como parte de un proyecto académico.  
Permite la gestión de cócteles, ingredientes y perfil de usuario, consumiendo una API REST desarrollada en Laravel.

---

Descripción del Proyecto:

Este proyecto corresponde al frontend de una aplicación de cócteles.  
El objetivo principal es aplicar conceptos de desarrollo frontend moderno, consumo de APIs y manejo de estado en React.

La aplicación permite:

- Autenticación de usuarios
- Visualización y gestión de cócteles
- Visualización y gestion de ingredientes
- Edición de perfil de usuario
- Comunicación segura con el backend mediante API REST

---

Tecnologías Utilizadas

- React
- Vite
- JavaScript (ES6+)
- Tailwind CSS
- Axios** (consumo de API)
- Lucide Icons
- Git & GitHub

---

Instalación y Ejecución del Proyecto

El proyecto está dividido en dos repositorios independientes:
Backend: API REST en Laravel
Frontend: Aplicación en React + Vite
Ambos deben ejecutarse en paralelo.

PARA EL BACKEND:

- Clonar el repositorio:
git clone https://github.com/Cristhian-Valenci/API-REST.git
cd api-rest

- Instalar dependencias:
composer install

- Configure .env (copy .env.example):
cp .env.example .env

- Configure  database:
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=database_name
DB_USERNAME=username
DB_PASSWORD=password

- Genera la key:
php artisan key:generate

- Corre las migraciones y los seeders:
php artisan migrate --seed

- Configure Passport (API authentication):
php artisan passport:install

- Inicie el servidor local:
php artisan serve

Por defecto, el backend se ejecuta en http://127.0.0.1:8000
El frontend obtiene la URL del backend desde una variable de entorno.
Si el backend se ejecuta en otro puerto o dominio, modifica el archivo:
- cocktail-frontend/src/service/api.js en la linea 2 por tu variable.


PARA EL FRONTEND:

- Clone el repositorio:
git clone https://github.com/tu-usuario/Sprint5_API-REST_frontend.git
cd cocktail-frontend

- Instalar dependencias de Node:
npm install

- Instalar Tailwind CSS:
npm install -D tailwindcss postcss autoprefixer

- Inicializar Tailwind:
npx tailwindcss init -p

- Ejecutar el frontend
npm run dev

- El frontend quedará disponible en:
http://localhost:5173


---

La app tiene un usuario Admin, usuarios verificados y no verificados.

El unico usuario Admin podrá:
- Tendrá permiso para realizar cualquier accion que se pueda en la app.

Los usuarios verificados podrán:
- Ver, editar y/o eliminar su perfil
- Crear y ver cocteles e ingredientes
- Editar o eliminar sus propios cocteles
- Editar o eliminar sus propios ingredientes siempre y cuando no esten usandose en cocteles de otros usuarios
- Buscar y/o ordenar los cocteles y marcarlos como favoritos

Los usuarios no verificados podran:
- Ver cocteles e ingredientes

