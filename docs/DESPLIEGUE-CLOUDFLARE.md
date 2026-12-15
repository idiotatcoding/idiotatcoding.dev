# Despliegue temporal en Cloudflare Workers

Guía interna. El alcance autorizado actualmente es crear y publicar el Worker `idiotatcoding-dev` únicamente en su URL temporal `workers.dev`.

## Alcance autorizado

- Crear el Worker `idiotatcoding-dev`.
- Publicar los archivos estáticos generados por Astro desde `dist/`.
- Habilitar el endpoint `workers.dev` de ese Worker.
- Desplegar manualmente desde GitHub Actions, usando la rama `main`.

Queda fuera de este alcance: asociar `idiotatcoding.dev`, crear rutas o dominios personalizados, modificar DNS, nameservers o correo, crear proyectos Pages, o cambiar otros recursos Cloudflare.

## Arquitectura

- Aplicación: Astro con generación estática.
- Salida: `dist/`.
- Plataforma: Cloudflare Workers Static Assets.
- Configuración: `wrangler.jsonc`.
- Nombre del Worker: `idiotatcoding-dev`.
- Wrangler: versión fijada en el workflow para que la publicación sea reproducible.

## Requisitos de autenticación

El workflow usa un secreto de repositorio llamado `CLOUDFLARE_API_TOKEN`. Nunca guardar el token en el código, archivos de configuración, issues o logs.

Para la primera publicación, el token debe tener el rol **Workers Admin** a nivel de producto en la cuenta Cloudflare correspondiente. Cloudflare exige Admin para crear un Worker nuevo; Editor basta para desplegar un Worker ya existente. No conceder permisos de Zone ni Workers Routes: el workflow no debe configurar dominios personalizados ni rutas.

Después de crear el Worker, conviene reemplazar el token por otro limitado al rol **Workers Editor** y al recurso `idiotatcoding-dev`, si Cloudflare permite esa asignación en la cuenta. Revocar el token inicial de Admin después de comprobar el nuevo.

## Configuración inicial manual

1. En Cloudflare, abrir **My Profile → API Tokens → Create Token → Custom**.
2. Añadir únicamente **Account → Workers → Admin** para la cuenta que contiene el Worker.
3. No añadir permisos de Zone, DNS, Workers Routes, Pages, R2, KV ni otros productos.
4. Copiar el token una sola vez. No compartirlo en el chat.
5. En GitHub, abrir **Settings → Secrets and variables → Actions → New repository secret**.
6. Crear el secreto `CLOUDFLARE_API_TOKEN` con el valor del token.
7. Abrir **Actions → Deploy to workers.dev → Run workflow**, seleccionar `main` y ejecutar.
8. El workflow vuelve a ejecutar `npm run check`, genera `dist/`, valida la configuración con `wrangler deploy --dry-run` y, si todo pasa, despliega el Worker.

El identificador de cuenta está definido en el workflow y no es un secreto. El token sí es secreto y no debe exponerse.

## Verificación posterior

- Confirmar en Cloudflare que solo se creó el Worker `idiotatcoding-dev`.
- Confirmar que no se crearon Custom Domains ni Routes.
- Confirmar que los registros DNS siguen sin cambios.
- Abrir la URL `workers.dev` que muestre Wrangler en el job y probar inicio, navegación, 404, fuentes, favicon, RSS, sitemap y robots.
- Revisar la ejecución y conservar el commit desplegado.
- No asociar `idiotatcoding.dev` hasta recibir una autorización específica para esa operación.

## Límites operativos

- No cambiar nameservers.
- No añadir, editar ni borrar registros DNS (A, AAAA, CNAME, MX, TXT, SPF, DKIM o DMARC).
- No configurar Email Routing.
- No crear secretos de aplicación o variables de entorno que no necesite el sitio estático.
- El workflow de despliegue es manual (`workflow_dispatch`); CI normal no publica.
- No añadir `routes`, `custom_domains` ni configuración de zona a Wrangler.
- Si el dry run indica cambios fuera del Worker y sus assets, detenerse y revisar antes de desplegar.

## Criterios de aceptación

- CI y comprobaciones del workflow verdes.
- Worker disponible en HTTPS mediante `workers.dev`.
- Sitio, navegación, 404, RSS, sitemap, robots, fuentes y favicon verificados.
- Sin cambios DNS, correo, nameservers, rutas o dominios personalizados.
