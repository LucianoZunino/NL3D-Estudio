# Contexto del proyecto

Este proyecto es una landing page estatica para `NL3D Estudio`.

## Que incluye

- `index.html`: estructura principal del sitio.
- `styles.css`: estilos visuales y responsive.
- `script.js`: comportamiento de navegacion, menu mobile, animaciones y formulario.

## Stack

- HTML
- CSS
- JavaScript vanilla
- Fuentes de Google Fonts
- Iconos de Font Awesome por CDN

No usa framework, bundler ni proceso de build.

## Como verlo en local

### Opcion 1: abrir directo

Hace doble click en `index.html` y se abre en el navegador.

### Opcion 2: levantar un servidor local

Recomendado si queres probarlo como sitio servido por HTTP.

En esta PC hay Node.js instalado, asi que desde esta carpeta podes ejecutar:

```powershell
npx.cmd --yes serve -l 5500 .
```

Despues abrilo en:

`http://localhost:5500`

### Opcion 3: abrir directo sin servidor

Si no queres levantar nada, tambien podes abrir `index.html` directo en el navegador.

## Comportamiento actual

- Navbar fija con scroll suave entre secciones.
- Menu hamburguesa en mobile.
- Hero con animacion de particulas.
- Tarjetas y bloques con animacion al entrar en viewport.
- Formulario de contacto conectado con `FormSubmit` para reenviar consultas a `nl3destudio@gmail.com`.
- El envio del formulario se hace por AJAX desde `script.js`, sin recargar la pagina.
- El usuario ve estados de envio en pantalla: cargando, exito o error.
- El formulario incluye un campo `honeypot` oculto para reducir spam basico.

## Dependencias externas

El proyecto carga recursos externos desde:

- Google Fonts
- Font Awesome CDN
- FormSubmit para el envio del formulario de contacto

Para ver el sitio completo necesitas conexion a internet.

## Nota sobre Windows PowerShell

En este equipo, `npx` directo puede fallar por la politica de ejecucion de PowerShell. Si pasa eso, usa `npx.cmd` en lugar de `npx`.

## Nota tecnica

Vi texto con caracteres mal codificados al leer los archivos, por ejemplo acentos que aparecen deformados. Si eso tambien se ve en el navegador, conviene guardar `index.html` y `script.js` en codificacion UTF-8 real para que coincida con `<meta charset="UTF-8">`.

## Activacion del formulario

La primera vez que se envie el formulario, `FormSubmit` manda un correo de activacion a `nl3destudio@gmail.com`.

Hasta que no se confirme ese correo, las consultas no se reenvian de forma normal. Si no aparece en bandeja principal, revisar spam.

## Limitaciones actuales

- El proyecto sigue siendo 100% estatico: no hay base de datos, panel, historial de consultas ni backend propio.
- Las consultas dependen de un servicio tercero (`FormSubmit`).
- No se hizo una prueba end-to-end real para no disparar un correo sin confirmacion manual.
- Puede haber problemas visuales de acentos y caracteres si algunos archivos no estan guardados en UTF-8 real.

## Siguientes pasos

### Prioridad alta

1. Hacer un envio de prueba desde `http://localhost:5500`.
2. Abrir `nl3destudio@gmail.com` y confirmar el correo de activacion de `FormSubmit`.
3. Repetir la prueba y verificar que llegue el mensaje final a la casilla.

### Prioridad media

1. Corregir la codificacion de `index.html` y `script.js` a UTF-8 real si en el navegador se ven tildes o eñes mal.
2. Revisar el contenido del mail recibido para confirmar que nombre, email, telefono y mensaje lleguen claros.
3. Definir la URL final de publicacion y volver a probar el formulario ya con el sitio online.

### Mejoras recomendadas

1. Agregar mensajes de validacion mas claros para campos incompletos o email invalido.
2. Mostrar un mensaje de privacidad o aviso de uso de datos en la seccion de contacto.
3. Evaluar si a futuro conviene seguir con `FormSubmit` o migrar a backend propio / otro servicio con mas control.
