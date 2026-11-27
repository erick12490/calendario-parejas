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
