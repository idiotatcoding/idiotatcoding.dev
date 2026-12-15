# Preparación del despliegue en Cloudflare

Guía interna. No equivale a una autorización para crear recursos ni publicar en producción.

## Arquitectura prevista

- Aplicación: Astro con generación estática.
- Salida: `dist/`.
- Plataforma: Cloudflare Workers Static Assets.
- Configuración declarada: `wrangler.jsonc`.
- Nombre previsto del Worker: `idiotatcoding-dev`.
- Dominio canónico previsto: `https://idiotatcoding.dev`.

El proyecto no necesita un adaptador de servidor de Astro: el contenido se genera durante el build y se sirve como archivos estáticos.

## Estado de infraestructura verificado

En la última auditoría de solo lectura no había Workers, proyectos Pages, dominios de Worker ni rutas de zona configurados para este sitio. La zona DNS existía, pero no tenía registros. No se ha desplegado nada ni se han creado asociaciones de dominio.

Volver a consultar el estado antes de ejecutar cualquier cambio: la infraestructura puede haber cambiado desde esta auditoría.

## Preparación previa

1. Confirmar que la rama `main` contiene los cambios que se quieren publicar.
2. Exigir CI verde para el commit exacto.
3. Ejecutar localmente `npm run check` y `npm run build`.
4. Revisar el contenido de `dist/`, especialmente las páginas de inicio, Writing, 404, RSS, sitemap, robots y los recursos de marca.
5. Revisar la configuración de Wrangler y confirmar que apunta únicamente a `./dist`.
6. Confirmar la cuenta Cloudflare y el destino antes de autenticar Wrangler.
7. Hacer una simulación de despliegue y revisar el resumen de recursos que Wrangler pretende modificar.

No continuar si Wrangler detecta recursos existentes que no estén contemplados en el plan aprobado.

## Secuencia de publicación — requiere aprobación explícita

La publicación en producción, la creación del Worker y la asociación del dominio son cambios externos. No ejecutar estos pasos hasta recibir autorización explícita.

Una vez autorizados y con Wrangler instalado y autenticado en la cuenta correcta:

1. Ejecutar el build y revisar los artefactos.
2. Ejecutar el dry run de Wrangler y revisar el resultado.
3. Confirmar nombre, cuenta, compatibilidad y directorio de assets.
4. Desplegar el Worker de acuerdo con el plan aprobado.
5. Verificar primero la URL de prueba de Workers.
6. Comprobar navegación, rutas inexistentes, tema claro/oscuro, fuentes, favicon, metadatos, RSS, sitemap y cabeceras.
7. Asociar el dominio personalizado solo después de comprobar el Worker y con autorización específica.
8. Verificar HTTPS, redirección canónica y DNS público.
9. Registrar el identificador de versión y el procedimiento de reversión.

## Límites de seguridad

- No cambiar nameservers.
- No añadir, editar ni borrar registros DNS, incluidos A, AAAA, CNAME, MX, TXT, SPF, DKIM o DMARC, sin autorización explícita.
- No configurar Email Routing como parte del despliegue web.
- No crear secretos ni variables de entorno que no sean necesarias para el sitio estático.
- No habilitar un workflow de despliegue automático hasta que exista una configuración de producción aprobada y se hayan definido los permisos mínimos.
- No asumir que una configuración local de Wrangler refleja el estado real de Cloudflare.
- Mantener la publicación separada de CI: el workflow actual valida y compila, pero no despliega.

## Criterios de aceptación

- CI verde en el commit a publicar.
- Build reproducible.
- Sitio accesible por HTTPS en el dominio aprobado.
- Canonical y metadatos sociales correctos.
- Rutas de blog, 404, RSS, sitemap y robots verificadas.
- Tema y navegación funcionales en móvil y escritorio.
- Sin errores de consola ni recursos estáticos fallidos.
- Sin cambios DNS no autorizados.
