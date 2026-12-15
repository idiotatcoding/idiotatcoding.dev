# Auditoría de identidad visual

Estado: revisión técnica inicial, 15 de diciembre de 2026.

## Tipografías y distribución

Las familias definidas en el Brand Brief se integran mediante Fontsource y se sirven desde el propio sitio:

| Rol | Familia | Pesos utilizados |
|---|---|---|
| Display | Space Grotesk | 500–700 |
| Heading | Inter | 600, 650, 700 |
| Body | Inter | 400, 500 |
| Monospace | IBM Plex Mono | 400, 500, 600 |

Paquetes fijados en `package.json`:
- `@fontsource-variable/space-grotesk@5.3.1`
- `@fontsource-variable/inter@5.3.2`
- `@fontsource/ibm-plex-mono@5.3.2`

Las licencias SIL Open Font License 1.1 y los avisos de copyright están disponibles en `/fonts/OFL-1.1.txt`. No se modifican los archivos de fuente.

Fuentes de verificación:
- Space Grotesk: https://github.com/floriankarsten/space-grotesk
- Inter: https://github.com/rsms/inter
- IBM Plex: https://github.com/IBM/plex
- Fontsource: https://fontsource.org/

## Contraste WCAG 2.2 AA

Ratios calculados mediante luminancia relativa WCAG. Umbral: 4.5:1 para texto normal y 3:1 para texto grande o elementos gráficos relevantes.

### Tema claro

| Foreground | Sobre Warm Paper #F4F1EA | Sobre Surface #FFFFFF | Texto normal |
|---|---:|---:|---|
| Primary #20242B | 13.80:1 | 15.57:1 | Pasa |
| Secondary #536779 | 5.19:1 | 5.86:1 | Pasa |
| Accent #C94732 | 4.20:1 | 4.74:1 | No pasa sobre Warm Paper |
| Accent text #B43E2B | 5.08:1 | 5.73:1 | Pasa |
| Text Secondary #59616B | 5.56:1 | 6.27:1 | Pasa |
| Muted #626A73 | 4.86:1 | 5.49:1 | Pasa |
| Success #286B52 | 5.62:1 | 6.33:1 | Pasa |
| Warning #8A5A12 | 5.24:1 | 5.91:1 | Pasa |
| Error #B43E35 | 5.06:1 | 5.70:1 | Pasa |
| Info #315F8C | 5.92:1 | 6.67:1 | Pasa |

Uso: Signal Red original queda reservado para bloques, líneas, iconos y texto grande sobre Warm Paper. Para enlaces y texto pequeño se utiliza `--color-accent-text`.

### Tema oscuro

| Foreground | Sobre Background #17191C | Sobre Surface #202328 | Texto normal |
|---|---:|---:|---|
| Primary #F0EEE8 | 15.18:1 | 13.58:1 | Pasa |
| Secondary #A8BAC7 | 8.82:1 | 7.89:1 | Pasa |
| Accent #FF8068 | 7.16:1 | 6.41:1 | Pasa |
| Text Secondary #B8BBC1 | 9.16:1 | 8.19:1 | Pasa |
| Muted #9CA3AA | 6.91:1 | 6.18:1 | Pasa |
| Success #79C6A0 | 8.72:1 | 7.80:1 | Pasa |
| Warning #E9B86C | 9.68:1 | 8.66:1 | Pasa |
| Error #FF8A80 | 7.72:1 | 6.90:1 | Pasa |
| Info #8ABBE8 | 8.68:1 | 7.77:1 | Pasa |

Los bordes no se consideran sustituto del foco visible ni del texto de estado. Los estados deben incluir etiquetas o iconos además del color.

## Símbolo y exportaciones

- El símbolo conserva la construcción geométrica de referencia del Brand Brief.
- Se han añadido versiones claras y oscuras para el símbolo y avatar.
- El favicon tiene variantes claras y oscuras.
- La revisión visual a 16, 24, 32 y 48 píxeles sigue pendiente en navegador real; las medidas geométricas no sustituyen esa prueba.

## Pendiente antes de producción

- Revisar fuentes cargadas y peso de transferencia con el build final.
- Probar el símbolo en 16, 24, 32 y 48 px en navegadores reales.
- Verificar contraste de todos los componentes finales, incluidos hover, focus, disabled y estados.
- Hacer revisión visual responsive y con zoom al 200%.
