# Calendario de parejas

Aplicacion Spring Boot para un calendario de parejas.

## Requisitos

- Java 25
- `DB_PASSWORD` configurada en el entorno para la base de datos

En PowerShell, configura la variable antes de iniciar la aplicacion:

```powershell
$env:DB_PASSWORD = "tu_contraseña"
.\mvnw.cmd spring-boot:run
```

No guardes contrasenas en el repositorio. La credencial anterior debe rotarse
en Supabase, ya que estaba almacenada directamente en la configuracion.

## Despliegue en Render

1. Crea un Blueprint en Render desde este repositorio y la rama `main`.
2. Configura `DB_PASSWORD` con la contrasena actual de Supabase en las variables
   de entorno privadas del servicio.
3. Espera a que termine el despliegue. Render mostrara la URL publica del sitio.

En Render, JPA usa el dialecto PostgreSQL y no actualiza el esquema. La
aplicacion actual no tiene entidades ni repositorios; al agregar persistencia,
configura una conexion PostgreSQL accesible desde Render y revisa estos ajustes.

El servicio usa el plan gratuito, que puede tardar un momento en despertar
despues de un periodo sin visitas.
