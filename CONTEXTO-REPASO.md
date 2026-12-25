# Contexto del repaso interactivo (para migrar al proyecto "View")

Este archivo resume lo hecho en la sesión de estudio de **TA066 Introducción al Transporte, la Movilidad y el Urbanismo (ITMU, FIUBA)**, para que el proyecto orquestador de la facultad arranque con todo el contexto.

## Qué hay en este repo

| Archivo | Qué es |
|---|---|
| `index.html` | Web de repaso de ITMU (clases 09–11, ITS y TP4) con una clave básica de acceso (`1234`, guardada en `sessionStorage` con la clave `itmu.ok`). Es HTML y JS sin dependencias. |
| `.nojekyll` | Para que GitHub Pages sirva el sitio tal cual. |
| `.github/workflows/static.yml` | Workflow de despliegue a GitHub Pages. Hoy se dispara con pushes a `claude/fervent-wright-t011c5`; si Pages pasa a publicarse desde `main`, cambiar la rama del `on.push`. |
| `README.md` | Descripción corta. |

## Materia trabajada: ITMU (TA066)

- Cátedra: Ing. Arturo Papazian. Grupo 11.
- Final: escrito (≈ 1 hora, se eligen temas) + defensa oral. Rendido el 14/12/2026.
- La integradora 2026C2 trajo una **lectura** (nota periodística sobre el TramBus T1 de CABA) además de los temas habituales.

### Lo que se hizo

1. **Webs de estudio** (artifacts privados de claude.ai):
   - Repaso clases 09–11, ITS y TP4: https://claude.ai/artifact/U3hLEnff2U3SKJ59vp4R1B
   - TP3 economía (teoría, laboratorio de elasticidad, tarjetas, autoevaluación): https://claude.ai/artifact/5UBCQKPzGMsrd6uRFD9e7q
   - Final completo (18 módulos, 144 tarjetas, 84 preguntas, finales 2024–2026 con respuestas modelo, fórmulas, plan): https://claude.ai/artifact/PkxFDPqX79nFZNa8rCf2SC
   - Simulacros: 3 modelos de una hora sobre la lectura del TramBus, con autocorrección y repreguntas de oral: https://claude.ai/artifact/7xiX5NCpTLG1PDgj5qVKxc
   - Gráficos que toman en el final (11 gráficos dibujados con cómo leerlos): https://claude.ai/artifact/TPnaVEeWKyFUVKGoSu5uaw
2. **Correcciones de TP** según la devolución docente:
   - TP1 (transporte programado): corregido directamente en el Google Doc del grupo (frecuencias, demanda equivalente, intervalo, flota, longitud de andén, índice). Reentrega 08/12.
   - TP2 (no programados, HCM 2010): curva de velocidad interpolada, densidades, niveles de servicio y ampliación a 3 carriles; carátula corregida.
   - TP3 (economía): explicado con la web interactiva.
3. **Audio**: podcast de las clases 1–4 con voces es-AR (edge-tts). Resultó robótico; se pasó a NotebookLM (Resumen de audio) con un cuaderno por bloque de clases.
4. **Google Drive**: carpeta `ITMU` con la subcarpeta `Archivos Campus` (material de la cátedra) y el documento "ITMU – Preguntas del oral (para NotebookLM)", con 55 preguntas y respuestas.

### Temas que más se repiten en los finales

Transporte público (capacidad C = f·N·Ccoche, frecuencia, nivel de servicio TCQSM) · intervalo mínimo y regímenes de seguridad · curva de velocidades y velocidades máxima/de marcha/comercial · factor de renovación y matriz origen-destino · flujo vehicular q = u·k y sus gráficos · TMDA, VHD, FHP · economía (elasticidad directa y cruzada, excedente, precio generalizado, costos, escala, no almacenabilidad, indivisibilidad, peaje de congestión) · costos de carga y hinterland · equilibrio oferta–demanda y demanda inducida · accesibilidad, ecosistema humano, ciudad compacta.

### Lo que más le costó al estudiante (para la próxima materia)

- Interpretar gráficos de oferta y demanda: funcionó explicar con 4 pasos (ejes, curvas, punto clave, qué cambia) y la regla "precio propio → movimiento sobre la curva; otra cosa → se corre la curva".
- Fundamentar: funcionó la estructura definir → mecanismo → ejemplo con número → consecuencia.
- La matriz origen-destino: se entendió con "fila = suben, columna = bajan" y recorriendo la línea parada por parada.

## Convenciones y decisiones

- Idioma: español rioplatense, voseo.
- Las webs son HTML + JS sin frameworks, con pestañas, tarjetas, autoevaluación, `localStorage` dentro de `try/catch`, tema claro y oscuro, y gráficos SVG dibujados por JS. Se prueban con Playwright a 390 px y 1200 px (sin errores de JS ni scroll horizontal).
- Este repo es **público**: no se suben los TP ni nada con nombres, padrones o datos personales. Los TP viven en Google Drive.
- Las ediciones de Google Docs se hacen por API respetando el `requiredRevisionId` y de mayor a menor índice; las ecuaciones no se pueden editar y las imágenes necesitan URL pública.
- La conexión de Drive no puede mover ni renombrar archivos subidos por el usuario; solo los que crea ella.
- Para NotebookLM: un cuaderno por bloque, nunca la carpeta entera (pasa el límite de fuentes y repite el mismo audio).

## Pendientes

- Migrar este repaso al proyecto orquestador "View" y sumar las demás materias.
- Si se quiere el sitio de Pages desde `main`, ajustar la rama del workflow.
