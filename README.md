# PULSE

Aplicación web de entrenamiento híbrido. Incluye las 15 pantallas, los 70 ejercicios ilustrados, el motor de sesiones, la configuración manual de kilómetros y minutos, el historial local y las tarjetas JPG.

## Probar en un celular con GitHub Pages

1. Creá un repositorio llamado `pulse` en GitHub. En GitHub Free usá un repositorio público si querés publicar con Pages. Cualquier persona podrá ver los archivos públicos.
2. Descomprimí el ZIP. En GitHub elegí **Add file → Upload files** o **uploading an existing file**. Arrastrá juntos `index.html`, `README.md`, `build.mjs` y la carpeta `src`. Confirmá con **Commit changes**. Verificá que `index.html` esté en la raíz del repositorio.
3. En **Settings → Pages → Build and deployment** seleccioná **Deploy from a branch**, la rama que contiene los archivos (normalmente `main`) y **/ (root)**. Guardá con **Save**.
4. Cuando termine la publicación, abrí **Visit site** desde Pages. Para el repositorio pulse la dirección habitual es `https://TU-USUARIO.github.io/pulse/`. Enviá esa dirección al teléfono y abrila en Safari o Chrome. Si aparece un error 404, revisá la rama, la posición de index.html y el estado del despliegue en Actions.
5. Para actualizar la aplicación, reemplazá el index.html publicado por la versión regenerada y guardá los cambios de código junto con él.

Guía oficial de [GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Prueba rápida

- Creá un perfil de prueba. Para menores de 16 años se solicita la declaración de autorización de un adulto.
- En Inicio elegí cuerpo completo, 2,501 km, 43 minutos, cuatro estaciones y ritmo de 9 min/km. Comprobá que la distancia total se reparta en 626, 625, 625 y 625 m.
- Probá Solo de pie, cambiá una estación y verificá que siga sin exigir apoyo en el suelo.
- Al finalizar, registrá la sesión y abrí el historial. Comprobá la descarga de la tarjeta JPG. El navegador determina si se ofrece compartir, guardar en Fotos o descargar a Archivos.

## Código fuente

El archivo index.html es autónomo. Se puede abrir en la Mac sin servidor. GitHub Pages sirve directamente ese archivo. No se necesitan claves, servicios externos ni instalación de paquetes.

Para editar, usá Node.js 24 y ejecutá desde la raíz del repositorio:

```sh
node src/pruebas.mjs
node build.mjs
```

El segundo comando vuelve a crear index.html. Los cambios hechos directamente en ese archivo se reemplazan. El proceso no se ejecuta automáticamente en GitHub.

- src/app.js conecta las pantallas, guarda preferencias, cronometra la actividad y dibuja el JPG.
- src/app.css contiene los ajustes visuales.
- src/screens contiene las 15 plantillas originales de Stitch. El generador combina sus cuerpos y algunos controles con la lógica integrada. Las pantallas sueltas conservan ejemplos y enlaces de diseño. Usá index.html para probar la navegación.
- src/motor.mjs contiene las reglas de selección y estimación. src/pruebas.mjs comprueba combinaciones y reemplazos.
- src/pulse.json contiene el catálogo. El campo imagen_prevista conserva el nombre original del PNG. La aplicación usa los 70 archivos optimizados de src/images por ID, en formato WebP.
- src/tw.js es la distribución de navegador de Tailwind CSS. src/fonts.css y los archivos WOFF2 incluyen Lexend, Racing Sans One, Source Code Pro y Material Symbols Outlined de Google Fonts. El generador integra los recursos locales en el HTML.

## Alcance de la prueba

El perfil y el historial se guardan en el almacenamiento local del navegador. No se sincronizan con GitHub ni entre dispositivos. El teléfono tendrá un perfil separado del de la Mac. Evitá registrar datos personales reales en dispositivos compartidos. No hay cuentas remotas, GPS, avisos automáticos ni publicación automática en redes. La distancia se confirma manualmente. Las cargas son de prueba y están pendientes de validación profesional para menores.
