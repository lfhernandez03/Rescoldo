# Tareas de Rescoldo

Alcance: v1 (inicio, Mil Días completa y fuentes). El contexto está en [RESCOLDO.md](RESCOLDO.md).

Una tarea se marca `[x]` cuando cumple todos sus criterios y `npm run verificar` pasa. Las que dicen **Luis** necesitan su decisión o aprobación.

## 1. Base

- [x] **1.1 Proyecto y verificación**
  - `npm run verificar` ejecuta tipos, lint, citas y build, y termina sin errores.
  - El script de citas falla si una guerra cita una fuente inexistente.
  - `<Cita>` con la página vacía muestra "página por verificar".
- [x] **1.2 Simplificar RESCOLDO.md** · Luis aprueba el borrado
  - No quedan las secciones 6 a 12 ni referencias a ellas.
  - Se conservan identidad, navegación, investigación y decisiones.
  - La estructura y los esquemas descritos coinciden con los del código.
- [x] **1.3 Primer commit** · Luis lo autoriza
  - Existe un commit con la base y `git status` queda limpio.
  - No incluye `node_modules`, `dist` ni archivos `.env`.

## 2. Investigación y guion

- [ ] **2.1 Completar los datos de las fuentes**
  - Las seis fuentes tienen autores con nombre completo, título y año, comprobados en su enlace. Hoy faltan datos en Bergquist y en Álvarez y López.
  - Lo que no se pueda comprobar queda señalado, no supuesto.
- [ ] **2.2 Leer Escobar (2021) y Fischer (1998)**
  - Ambas se leyeron enteras y figuran con `lectura: completa`.
  - Las ideas que se usarán en el guion tienen su página anotada.
- [ ] **2.3 Confirmar fechas y cifras**
  - El inicio y el fin de la guerra están respaldados por una fuente académica.
  - Las tres cifras de muertos (25.000, 38.724 y 100.000) tienen fuente y página.
  - 38.724 se presenta como escenario, nunca como conteo.
- [ ] **2.4 Resolver el puente**
  - Cada una de las tres hipótesis tiene una fuente académica que la sostiene, o se descarta.
- [ ] **2.5 Escribir el guion de los Mil Días** · Luis lo aprueba
  - Tiene portada, causas, desarrollo, desenlace y "Lo que deja encendido".
  - Cada dato e interpretación lleva `<Cita>` con página o localizador comprobado.
  - Las interpretaciones se atribuyen y los desacuerdos se muestran.
  - Se entiende sin haber leído otra historia y respeta la voz del proyecto.

## 3. Diseño

Los diseños se guardan en `docs/diseno/`. Cada uno se resuelve a 390 y 1280 px de ancho y respeta las reglas de color, voz y "Evitar" de RESCOLDO.md.

- [ ] **3.1 Reunir la referencia visual** · Luis exporta las pantallas
  - Portada, Inicio de los Mil Días y Puente están en `docs/referencia/`.
  - Está anotado qué se conserva de cada una y qué cambia.
- [ ] **3.2 Sistema visual** · Luis lo aprueba
  - Define color, escala tipográfica, espaciado, ancho de lectura y retícula.
  - Cada color tiene un uso, y cada combinación de texto, su contraste calculado.
  - Define tramas y etiquetas para distinguir bandos, que se entienden en escala de grises.
- [ ] **3.3 Diseño de las páginas** · Luis lo aprueba
  - Cubre inicio, guerra, fuentes y "Acerca de", con textos reales o señalados como provisionales.
  - En la página de guerra se distinguen portada, capítulos, escenas y puente.
- [ ] **3.4 Componentes y estados**
  - Cubre barra de navegación, botones, enlaces, `<Cita>`, pies de imagen y los avisos "borrador" y "próximamente".
  - Los interactivos muestran sus estados normal, hover, foco y activo.
  - Las zonas táctiles miden al menos 44 × 44 px, salvo los enlaces dentro del texto.
- [ ] **3.5 Línea de brasa** · Luis elige
  - Se probaron por separado, en su escena, "Brasas que se heredan" y "Hebras". "Ceniza que se acumula" espera a la v2.
  - Se elige o descarta cada variante según si ayuda a comprender, y la razón queda anotada.
  - Está definido cómo se ve la línea sobre ceniza y sobre carbón, y dónde se aclara que su grosor es ilustrativo.
- [ ] **3.6 Storyboard de las escenas** · Después de 2.3, 2.4 y 2.5; Luis lo aprueba
  - Cifra en disputa, mapa y puente tienen estado inicial, pasos y estado final.
  - Cada paso indica qué comprende el lector y qué texto lo acompaña.
  - Está resuelto cómo se ve cada escena con movimiento reducido y sin JavaScript.
- [ ] **3.7 Imágenes, favicon e imagen para compartir**
  - Cada imagen elegida tiene autor, origen y licencia comprobados, y su uso los respeta.
  - El favicon se reconoce a 16 px y la imagen para compartir se lee en miniatura.

## 4. Construcción base

- [ ] **4.1 Color, tipografía y layout**
  - El sistema visual aprobado en 3.2 está en variables CSS y las páginas lo usan.
  - Archivo y Source Serif 4 se sirven desde el propio sitio, solo con los pesos usados.
  - El texto normal tiene un contraste mínimo de 4,5.
  - No hay desplazamiento horizontal a 390 ni a 1280 px de ancho.
- [ ] **4.2 Página de la historia en texto**
  - El guion completo se lee sin JavaScript.
  - Cada capítulo tiene un ancla que funciona al abrir su enlace directo.
- [ ] **4.3 Navegación**
  - La barra muestra el nombre, el progreso y el acceso a la línea de tiempo.
  - Al avanzar, el ancla cambia sin llenar el historial, y el botón atrás devuelve a donde se estaba.
  - Todo se puede usar con teclado y el foco es visible.

## 5. Escenas

En todas: el resultado coincide con el diseño aprobado en 3.5 o 3.6, el scroll no se secuestra, la información se conserva sin JavaScript y con movimiento reducido se ve el estado final.

- [ ] **5.1 Línea de brasa**
  - Recorre la historia sin cortarse, se ensancha en la guerra y se adelgaza al terminar.
  - Sigue la posición del scroll también al subir o bajar rápido.
  - La interfaz aclara que el grosor es ilustrativo.
- [ ] **5.2 Cifra en disputa**
  - El lector compara las tres estimaciones y ve la fuente de cada una.
  - Funciona con teclado y lector de pantalla.
- [ ] **5.3 Mapa**
  - Es un SVG propio, cita su referencia y tiene una descripción en texto.
  - Los bandos se distinguen con tramas y etiquetas, no solo con color.
- [ ] **5.4 Puente**
  - Solo cruzan las brasas que se confirmaron en la tarea 2.4.
  - La siguiente guerra aparece como "próximamente" y nada avanza sin un clic.

## 6. Resto del sitio

- [ ] **6.1 Inicio**
  - Presenta la premisa y una línea de tiempo desde la que se abre Mil Días.
- [ ] **6.2 Fuentes**
  - La página se genera desde la colección `fuentes` y muestra todas las entradas.
- [ ] **6.3 Acerca de** · Luis aprueba el texto
  - Dice quién hizo el sitio, que usa IA como apoyo y que no tuvo revisión de un historiador.
  - Explica cómo reportar un error.

## 7. Publicación

- [ ] **7.1 Accesibilidad y rendimiento**
  - Una revisión con axe no da fallas críticas ni serias en ninguna página.
  - En móvil simulado, LCP ≤ 2,5 s y CLS ≤ 0,1, con fecha y condiciones anotadas.
- [ ] **7.2 Metadatos y borradores**
  - Cada página tiene título, descripción e imagen para compartir.
  - Las guerras con `publicada: false` no salen en el build de producción.
- [ ] **7.3 README**
  - Explica el problema, las decisiones técnicas y cómo ejecutar el proyecto, con capturas y métricas medidas.
- [ ] **7.4 Despliegue** · Luis elige el servicio y autoriza la publicación
  - Se confirmaron las condiciones del plan gratuito y si "Rescoldo" está libre como subdominio.
  - Luis revisó una vista previa y marcó Mil Días como publicada.
  - El sitio público carga y sus enlaces funcionan.

## Después de la v1

Una segunda guerra colombiana y, más adelante, la primera de otro país. Se dividirán en tareas cuando la v1 esté publicada.
