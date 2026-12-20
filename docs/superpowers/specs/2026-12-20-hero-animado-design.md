# Hero animado y tres momentos · eboresi.com

Estado: **propuesto**, falta el visto bueno de Erick. Tamaño: un solo PR.

## Para qué

Que quien abra el CV se sorprenda sin perder tiempo. La información ya está bien; lo que falta es lo visual: hoy
la página tiene 0 imágenes y 0 gráficos, y Experiencia son ~1,000 de sus ~2,300 palabras.

**Sale mal si:** el reclutador tarda más en encontrar Experiencia o «Descargar CV», la página carga más lento, o una
animación afirma algo que el CV no puede probar.

## Opciones

| Opción | A favor | En contra |
| --- | --- | --- |
| Solo el hero | Lo más rápido | Abajo sigue siendo puro texto |
| **Hero y tres momentos** (elegida por Erick, 2026-12-20) | Impacta y deja leer | Más trabajo y capturas que mantener |
| Todo animado con scroll | Lo más vistoso | Estorba a quien revisa rápido |

**Cómo se anima (decisión de Claude):** CSS 3D y el `onScrollFrame` que el sitio ya tiene. Sin GSAP ni Three.js: son
cuatro cajas y no justifican otra dependencia.

## 1. Hero: el sistema viejo se separa y se reconstruye

```
 Erick Bores                          ┌─ Angular 22 · 66 componentes
 Modernizo sistemas críticos          ├─ API .NET 10 · 151 endpoints     [9.9 s → 1.95 s]
 de forma segura, con IA.             ├─ CQRS · 134 handlers             [34 → 1,000+]
 [Descargar CV] [Ver la evidencia]    └─ SQL Server · 2.8 M filas        [31 → 0]
 ▬▬▬▬── Se separa. Cada capa…
```

- **Capas, de viejo a nuevo:**
  - jQuery → Angular 22 · 66 componentes
  - Servicios WCF → API .NET 10 · 151 endpoints
  - .NET Framework 4.8 → CQRS · 134 handlers
  - Base heredada · 244 vistas → SQL Server · 2.8 M filas
- Se quitan «WebForms» y «code-behind» de la maqueta: no están en el CV.
- **Cifras al final:** consulta principal 9.9 s → 1.95 s, pruebas 34 → 1,000+ y tablas sin llave primaria 31 → 0.
  SAST 71 → 13 no va aquí: es del sistema legado que sigue en operación, no de este portal.
- **Recorrido:** 1.2 pantallas de scroll en escritorio y 0.8 en celular (la maqueta pide 3.3).
- Nombre, frase y botones se ven desde el primer instante, sin desenfoque de entrada, también en celular.
- Colores y tipografías del sitio, en claro y oscuro.
- **Con «reducir movimiento»:** se muestra el estado final, quieto y sin scroll extra.
- Los lectores de pantalla reciben las capas y las cifras como lista; el dibujo se les oculta.

## 2. IA: la gráfica de los 196 principios

La gráfica que hoy está en el hero pasa al bloque «Marco de buenas prácticas» y reemplaza la lista de dominios en
texto, que dice lo mismo. Las barras crecen al llegar. «Ver la evidencia» sigue llevando a esta sección.

## 3. Experiencia: antes y después

Arriba de los empleos, cuatro comparaciones con dos barras a escala, antes y después:

| Qué | Antes | Después |
| --- | --- | --- |
| Consulta principal del portal | 9.9 s | 1.95 s |
| Pruebas automatizadas del portal | 34 | 1,000+ |
| Hallazgos SAST del sistema legado | 71 | 13 |
| Ensayo del paquete de base de datos | 10.1 min | ~2 min |

- En cada empleo quedan a la vista el resumen, los puntos marcados `highlight` y el stack. Lo demás va en un
  desplegable «Ver el detalle completo». No se borra ni se reescribe ningún texto.
- Se quita de Perfil la tira de cifras (3 años, 1,000+, 2.8 M, 71 → 13): las cuatro ya se ven en otra parte.

## 4. Proyectos: verlos

- Align Designs, Ginx Estudio y SOS Sistemas muestran una captura real de su sitio público. Al pasar el cursor, la
  captura se desliza hacia abajo; en celular queda fija.
- Claude Code Toolkit y Homelab son privados: muestran en grande las cifras que ya tienen en su caso de estudio.
- Las capturas no llevan precios, direcciones, teléfonos ni caras. Van en WebP y cargan al acercarse.

## 5. Vista previa al compartir

Imagen de 1200 × 630 con el nombre, la frase y las capas ya reconstruidas, para WhatsApp y LinkedIn.

## Qué no incluye

Cambios a los PDFs, al orden de las secciones, a Stack o a Contacto; textos o cifras nuevas; video; 3D real;
dependencias nuevas.

## Reglas que se respetan

- Cada cifra sale de `src/data/`, con español e inglés juntos.
- Sistemas del empleador siempre genéricos, y nunca «certificado».
- Texto de acento con `--accent-ink`, para el contraste.

## Cómo se comprueba

1. `pnpm run build` y `pnpm run lint` sin problemas.
2. Capturas a 375, 768 y 1440 px, en claro y oscuro, español e inglés, y con movimiento reducido.
3. «Descargar CV» visible sin hacer scroll a 375 px, y todo usable con teclado.
4. Lighthouse móvil antes y después: rendimiento, LCP y CLS no empeoran.
5. Los PDFs siguen igual: visual de 1 página y ATS de 3.
6. Un revisor sin contexto compara las capturas de antes y después: «¿se lee mejor, igual o peor?». Donde diga peor,
   la animación se quita.

## Por confirmar con Erick

- Que Align Designs, Ginx Estudio y SOS Sistemas estén de acuerdo con mostrar su sitio en captura. El CV ya los
  enlaza; si alguno no quiere, ese proyecto usa sus cifras, como los privados.
