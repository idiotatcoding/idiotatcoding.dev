# Operaciones del proyecto

Documento interno de operación. El contenido público del repositorio se mantiene en inglés; esta guía de trabajo está en español.

## Estado actual

- Repositorio: `idiotatcoding/idiotatcoding.dev`.
- Rama principal: `main`.
- Stack previsto: Astro estático, Tailwind CSS 4 y TypeScript estricto.
- Destino previsto: Cloudflare Workers Static Assets.
- Dominio oficial: `https://idiotatcoding.dev`.
- No hay despliegue de producción configurado ni se han modificado registros DNS.

## Desarrollo local

Requisitos: Node.js 22 y npm.

```sh
npm install
npm run dev
```

Validaciones:

```sh
npm run check
npm run build
npm run preview
```

El directorio generado es `dist/`. No se debe publicar una compilación que no haya superado las comprobaciones.

## CI

GitHub Actions ejecuta instalación de dependencias, comprobación de Astro/TypeScript y build en cambios dirigidos a `main` y en pull requests. El workflow solo valida; no despliega.

## Cloudflare

`wrangler.jsonc` declara Workers Static Assets y apunta a `./dist`. Su presencia no crea un Worker ni modifica la zona DNS.

Antes de cualquier despliegue:
1. Revisar la configuración existente de cuenta y zona.
2. Confirmar que el build local y CI pasan.
3. Revisar el nombre del Worker y los recursos que Wrangler detecta.
4. Obtener aprobación explícita antes de crear o desplegar recursos de producción, asociar dominios o cambiar DNS.

No ejecutar `wrangler deploy` sin esa aprobación.

## DNS y correo

No añadir, modificar ni eliminar registros DNS, nameservers, MX, SPF, DKIM o DMARC sin aprobación explícita y sin copiar los valores exactos de los paneles oficiales correspondientes.

Email Routing, SMTP2GO y Thunderbird se configuran y prueban como una fase separada. No almacenar credenciales en el repositorio ni compartirlas en el chat.

## Seguridad y mantenimiento

- No guardar secretos, tokens ni credenciales en Git.
- Mantener `strict: true`; evitar `any`, `@ts-ignore` y conversiones de tipo injustificadas.
- Mantener permisos mínimos en GitHub Actions.
- Actualizar dependencias de forma deliberada y revisar el resultado de CI.
- No añadir frameworks de interfaz ni dependencias sin una necesidad técnica concreta.
- No crear una sección de portfolio o proyectos en el sitio.
