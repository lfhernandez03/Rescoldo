# Rescoldo: contexto y decisiones

Fecha: 23 de diciembre de 2026. Responsable: Luis.

Las tareas y sus criterios están en [tareas.md](tareas.md). Las reglas breves de trabajo, en `CLAUDE.md`.

**Estado de cada parte**

| Etiqueta | Significado |
|---|---|
| **Decidido** | Luis lo eligió o lo aprobó. No se cambia sin preguntarle. |
| **Propuesto** | Punto de partida recomendado. Se puede cambiar con una razón, que se anota en la sección 6. |
| **Por verificar** | No se puede publicar ni dar por cierto todavía. |

---

## 1. El proyecto

**Decidido**

- **Nombre:** Rescoldo, la brasa que sigue viva bajo la ceniza.
- **Qué es:** un sitio tipo blog con scrollytelling sobre guerras.
- **Premisa:** historias interactivas sobre cómo una guerra transforma a una sociedad y qué deja listo para la siguiente.
- **Alcance futuro:** empieza por Colombia y debe poder crecer a otras guerras, países y culturas.
- **Propósito:** nace como pieza de portafolio y puede seguir creciendo con el tiempo.
- **Elemento central:** la línea de brasa, abierta a variantes (sección 3).
- **Uso:** sin fines comerciales. No lleva publicidad, pagos ni patrocinios.
- **Despliegue inicial:** un servicio gratuito, con el subdominio que ofrezca.
- **Revisión histórica:** no hay una persona con formación en historia que revise el guion. La sección 5 define cómo se compensa.

**Propuesto**

- **Lema:** "Lo que cada guerra deja encendido."
- **Filtro editorial:** si una guerra no responde bien a la premisa, no entra.
- **Framework:** Astro. Luis lo planteó por rendimiento.
- **Primera historia:** la guerra de los Mil Días (1899-1902).

**Pendiente:** no se han revisado dominios ni marcas registradas para "Rescoldo".

### Alcance por versión (propuesto)

| Versión | Incluye | Qué demuestra |
|---|---|---|
| v1 | Inicio, Mil Días completa, fuentes | Que la premisa y la identidad funcionan |
| v2 | Una segunda guerra colombiana | Que la plantilla se reutiliza sin rehacer componentes |
| v3 | La primera guerra de otro país | Que el modelo no depende de Colombia |

**Fuera de la v1:** buscador, filtros, mapa mundial, varios idiomas, cuentas, comentarios, CMS, RAG, modelos 3D y `<ClientRouter />`.

---

## 2. Experiencia y navegación (propuesto)

```
Inicio (/)
  Introducción → línea de tiempo → elige una guerra
        ▼
Guerra (/guerras/mil-dias)
  Portada → Causas → Desarrollo → Desenlace → Lo que deja encendido
        ▼
Siguiente guerra (próximamente en v1)

Siempre disponible: línea de tiempo, fuentes, acerca de
```

- URL sin país, porque una guerra puede involucrar a varios: `/guerras/mil-dias`.
- Un ancla por capítulo: `/guerras/mil-dias#desenlace`. Se actualiza con `history.replaceState`, para no llenar el historial.
- El botón atrás devuelve al lector a donde iba.
- El scroll nunca se secuestra: avanza a la velocidad del usuario.
- Pasar a otra guerra requiere un clic. Nunca ocurre solo al llegar al final.
- Cada historia se entiende sola, porque habrá quien llegue directo desde un buscador.
- Barra persistente delgada con el nombre, el progreso y el acceso a la línea de tiempo.

---

## 3. Identidad

Muestra visual (artefacto privado de Luis): https://claude.ai/artifact/1szckH6VWJ4n8GKtAdX7Sa

Es probable que Claude Code no pueda abrir ese enlace. Luis puede exportar las pantallas desde Share › Export y guardarlas en `docs/referencia/`. Las pantallas son Portada, Inicio de los Mil Días y Puente. **La muestra es referencia visual, no código para copiar.**

### Color (propuesto, usado en la muestra)

| Token | Valor | Uso |
|---|---|---|
| `ceniza` | `#E4E5E2` | Fondo principal |
| `ceniza-media` | `#D5D7D3` | Fondo de escenas destacadas |
| `carbon` | `#1F2326` | Texto, botones y fondo del puente |
| `brasa` | `#B23A17` | Línea de brasa sobre fondo claro |
| `brasa-viva` | `#E2562B` | Línea de brasa sobre carbón |
| `gris-texto` | `#4B5053` | Texto secundario sobre ceniza |
| `gris-claro` | `#BFC3C1` | Texto secundario sobre carbón |

Contrastes calculados:

| Combinación | Contraste | Texto normal (mínimo 4,5) |
|---|---|---|
| Carbón sobre ceniza | 12,52 | Sí |
| Gris texto sobre ceniza | 6,46 | Sí |
| Gris claro sobre carbón | 8,89 | Sí |
| Brasa sobre ceniza | 4,73 | Sí |
| Brasa sobre ceniza media | 4,13 | No: solo gráficos o texto grande |
| Brasa viva sobre carbón | 4,22 | No: solo gráficos o texto grande |
| Brasa sobre carbón | 2,65 | No usar |

**Reglas de color**

1. La brasa solo significa *lo que queda encendido*: la línea, el progreso y lo que pasa a la siguiente guerra. No se usa en botones ni adornos.
2. La brasa nunca representa a un bando. En Colombia, el rojo se lee como liberal y el azul como conservador.
3. Los bandos se distinguen con tramas, etiquetas y tonos neutros, nunca solo con color.

### Variantes de la línea (por probar)

La línea se mantiene como estructura. Estas ideas la enriquecen y se prueban de a una, en la escena indicada:

1. **Brasas que se heredan (recomendada):** cada causa sin resolver es un punto encendido. El lector las ve aparecer durante la historia, y en el puente solo cruzan las que pasan a la siguiente guerra. Escena: puente.
2. **Ceniza que se acumula:** cada guerra deja una capa bajo la línea, y al avanzar en la serie se ven todas las anteriores. Escena: línea de tiempo del inicio. Tiene sentido desde la v2.
3. **Hebras:** la línea se abre en varios hilos, como tierra, partido e Iglesia, que se cruzan y se separan. Escena: causas.

Ninguna variante representa muertes ni bandos. Si una no mejora la comprensión, se descarta.

### Tipografía (propuesto)

- **Archivo:** títulos, datos e interfaz. Los títulos grandes van en peso 800 y ancho 125 %.
- **Source Serif 4:** texto de lectura.
- Alojar las fuentes en el propio sitio, con solo los pesos usados.

### La línea de brasa

Es el elemento central. Recorre la historia, se ensancha durante la guerra, se adelgaza al terminar y **nunca se corta**. Sirve como línea de tiempo, progreso y transición.

Su grosor es ilustrativo y la interfaz debe decirlo, para que nadie lo lea como número de muertos.

Trazado usado en la portada, con `viewBox="0 0 1200 120"` y años de 1800 a 2030 repartidos a lo ancho:

```
M0 58.5C30 58.5 40 44 88 44C130 44 140 58 200 58C290 58 300 36 318 36C336 36 345 57.5 380 57.5C420 57.5 425 40 440 40C455 40 462 57 480 57C505 57 505 14 525 14C546 14 550 57.5 600 57.5C670 57.5 680 48 692 48C704 48 710 57 730 57C755 57 765 24 793 24C822 24 826 52 842 52C880 52 900 28 980 28C1060 28 1080 46 1200 50L1200 70C1080 74 1060 92 980 92C900 92 880 68 842 68C826 68 822 96 793 96C765 96 755 63 730 63C710 63 704 72 692 72C680 72 670 62.5 600 62.5C550 62.5 546 106 525 106C505 106 505 63 480 63C462 63 455 80 440 80C425 80 420 62.5 380 62.5C345 62.5 336 84 318 84C300 84 290 62 200 62C140 62 130 76 88 76C40 76 30 61.5 0 61.5Z
```

### Voz

Sobria, cercana y concreta. Presente, frases cortas, sin sermón ni glorificación.

- **Sí:** "Nadie sabe con certeza cuántos murieron."
- **No:** "Una sangrienta epopeya que marcó para siempre a la nación."

Sin héroes ni villanos. Cuando los historiadores no coinciden, el texto lo dice.

### Evitar

Papel envejecido, manchas de sangre, camuflaje, tipografía militar, sonidos de disparos y fotos de víctimas como decoración.

---

## 4. Arquitectura técnica (propuesto)

- **Astro** con salida estática y TypeScript estricto.
- **MDX** para las historias y colecciones `guerras` y `fuentes`, con esquemas Zod simples.
- **React** solo en islas que de verdad necesiten estado. Preferir Astro y JavaScript nativo.
- **GSAP ScrollTrigger** para escenas ligadas al scroll. Si basta con activar pasos, usar `IntersectionObserver`.
- **Mapas en SVG.** MapLibre solo si una escena necesita zoom o desplazamiento reales.
- **`npm run verificar`** ejecuta `astro check`, ESLint, el script de citas y el build.

Verifica versiones y API en la documentación oficial antes de instalar o configurar. No te guíes por la memoria.

**Reglas**

1. El texto completo de una historia existe en el HTML y se lee sin JavaScript.
2. Las animaciones usan `transform` y `opacity`, salvo una razón anotada.
3. `prefers-reduced-motion` muestra el estado final de cada escena, sin perder información.
4. Una sola isla por gráfico fijo, no una por paso.
5. Toda animación se limpia al desmontar.
6. Si más adelante se usa `<ClientRouter />`, iniciar en `astro:page-load` y limpiar en `astro:before-swap`.

### Estructura

```
src/
  content/
    guerras/*.mdx
    fuentes/*.yaml
  components/Cita.astro
  layouts/  pages/
  content.config.ts
scripts/verificar-citas.ts
docs/
```

### Modelo de contenido

El id de cada entrada es el nombre de su archivo.

```yaml
# guerras/mil-dias.mdx (frontmatter)
titulo: Mil Días
inicio: { anio: 1899, mes: 10, dia: 17 }
fin: { anio: 1902, mes: 11, dia: 21 }
paises: [colombia]          # lista, nunca una jerarquía
publicada: false
```

- Las fechas no se guardan como `Date`. Admiten años negativos, y el mes y el día son opcionales.
- La guerra con el Perú pertenece a ambos países, así que no se ubica "dentro" de Colombia.

```yaml
# fuentes/escobar-2021.yaml
tipo: articulo              # articulo | libro | informe | archivo | prensa
autores: [Brenda Escobar Guzmán]
titulo: "Entre disputas partidistas y supervivencia. La guerra de los Mil Días (Colombia 1899-1902)"
anio: 2021                  # opcional
url: https://doi.org/10.15460/jbla.58.229   # opcional
licencia: CC BY 4.0         # opcional
lectura: parcial            # sin-leer | parcial | completa
```

### Citas

Van en el MDX, junto a lo que respaldan: `<Cita fuente="escobar-2021" pagina="" />`. Si la página no se ha comprobado, se deja vacía y el sitio muestra "página por verificar". `verificar-citas.ts` falla si la fuente no existe.

### Despliegue

- Salida estática, sin funciones de servidor ni adaptadores. Así se puede cambiar de proveedor sin tocar el código.
- La URL del sitio va en una variable de configuración, para migrar a un dominio propio sin reescribir enlaces.
- Evitar servicios que publiquen en una subruta, como `/rescoldo`, o configurar `base` desde el inicio.
- Opción sugerida: **Cloudflare**, que según las comparativas consultadas en diciembre de 2026 no limita el tráfico de archivos estáticos en su plan gratuito. Alternativa: **Vercel Hobby**, gratuito pero solo para uso personal no comercial. Confirmar las condiciones y el producto vigente (Pages o Workers) antes de desplegar.
- Cada cambio se revisa en una vista previa. Pasar a producción requiere permiso de Luis.

### Como pieza de portafolio

- **Prioridad:** una sola historia muy bien terminada vale más que varias a medias.
- **README:** problema, decisiones técnicas, capturas y métricas medidas.
- **Mostrar el proceso:** las decisiones de la sección 6 se escriben pensando en que alguien externo las pueda leer.
- **Medir antes de presumir:** solo se publican puntajes con fecha y condiciones de la prueba.

---

## 5. Investigación reunida

Solo se consultaron resúmenes, fragmentos o extracciones automáticas. **Ninguna fuente se ha leído completa.** Todas empiezan como `parcial` o `sin-leer`.

### Mil Días

| Fuente | Aporta | Enlace | Lectura |
|---|---|---|---|
| Brenda Escobar (2021), *Entre disputas partidistas y supervivencia* | Las ideas explican el origen de la guerra; la supervivencia pesa más en su desarrollo. CC BY 4.0. | https://doi.org/10.15460/jbla.58.229 | parcial |
| Thomas Fischer (1998), *Antes de la separación de Panamá* | Contexto internacional, canal y Estados Unidos | https://revistas.unal.edu.co/index.php/achsc/article/view/16676 | parcial |
| Carlos E. Jaramillo (1987), *Las juanas de la revolución* | Mujeres y niños en la guerra | https://revistas.unal.edu.co/index.php/achsc/article/view/36110 | parcial |
| Charles Bergquist, artículo en *Análisis Político* 52 | Dimensión popular de la guerra | https://revistas.unal.edu.co/index.php/anpol/article/download/80460/71146/428610 | parcial |
| Banco de la República (2017), *La mortalidad de la Guerra de los Mil Días* | Estimación demográfica | https://doi.org/10.32468/chee.43 | parcial |
| Álvarez y López (2020), *Por el control del río* | Magangué y el Caribe | https://doi.org/10.18273/revanu.v25n2-2020008 | sin-leer |

**Cifras de muertos, en disputa**

| Cifra | Origen | Cómo presentarla |
|---|---|---|
| 25.000 | Escobar (2021) | Estimación baja |
| 38.724 | Banco de la República (2017) | Escenario: si la mortalidad hubiera subido como en Inglaterra y Gales en la Primera Guerra Mundial |
| 100.000 | Muy repetida, por ejemplo en Semana | El estudio del Banco la trata como un máximo, comparable a Francia en la Primera Guerra Mundial |

38.724 **no es un conteo**. No se debe escribir "murieron 38.724 personas".

**Fechas:** del 17 de octubre de 1899 al 21 de noviembre de 1902 van 1.130 días. Las fechas salieron de Wikipedia, así que hay que confirmarlas con una fuente académica.

### Sin revisión de un historiador

Para compensarlo:

1. Las interpretaciones, causas y consecuencias se atribuyen: "Según Fischer…".
2. Las hipótesis propias no se publican. Si una conexión del puente no tiene una fuente académica que la sostenga, se elimina.
3. Escobar (2021) y Fischer (1998) se leen completos antes de aprobar el guion.
4. "Acerca de" dice que no hubo revisión de un historiador.

### Otras guerras, para después

- **Siglo XIX:** *Paz en la república* (Universidad Externado, 2018).
- **Independencia:** *¿Cómo nació Colombia?* (Universidad Nacional, 2023).
- **Colombia-Perú:** Carlos Camacho Arango, https://revistas.unal.edu.co/index.php/historelo/article/view/48737 y su libro *El conflicto de Leticia* (Externado, 2016).
- **La Violencia:** Guzmán, Fals Borda y Umaña (1962), con el análisis de Alberto Valencia: https://www.redalyc.org/pdf/996/99625425004.pdf
- **Conflicto armado:** *¡Basta ya!* (CNMH, 2013) y el Informe Final de la Comisión de la Verdad (2022), junto con los salvamentos de voto que publicó el excomisionado Carlos Guillermo Ospina.

### Imágenes y licencias

- **Archivo Fotográfico de Santander (UNAB):** tiene fotos de los Mil Días. Al menos una pieza es CC BY-NC-ND 2.5 CO: sin uso comercial ni versiones modificadas. El proyecto cumple lo primero, pero la restricción ND sigue vigente: mostrar la foto completa, con atribución y licencia, y no recortarla, colorearla ni animarla sin permiso. Si algún día hay uso comercial, revisar todas las imágenes NC.
- **Mapas del Banco de la República:** más de 530 digitalizados. Algunos fondos digitales tienen restricciones, así que se revisa pieza por pieza.
- **Informe Final de la Comisión:** de dominio público, con uso contextualizado y atribución. El aviso no menciona fotos ni testimonios, así que no se dan por incluidos.
- **Por defecto:** dibujar mapas SVG propios y citar la referencia.

### Hipótesis del puente (por verificar)

Son ideas de guion generadas con IA y **no tienen fuentes**:

1. **Una frontera herida:** perder Panamá en 1903 cambia la sensibilidad sobre el territorio y pesa en 1932.
2. **Un partido por fuera:** el Partido Conservador retiene la presidencia hasta 1930, dos años antes de Leticia.
3. **Una identidad heredada:** la división entre liberales y conservadores se transmite en la familia y sigue viva en La Violencia.

---

## 6. Decisiones de Luis (23 de diciembre de 2026)

| Pregunta | Respuesta | Consecuencia |
|---|---|---|
| ¿Portafolio o divulgación? | Nace como portafolio y puede seguir creciendo | Una historia muy pulida primero; el modelo de contenido admite más |
| ¿Línea de brasa? | Confirmada, abierta a otras ideas | Se mantiene y se prueban variantes |
| ¿Uso comercial? | No | Se pueden usar imágenes NC, respetando también ND y la atribución |
| ¿Despliegue? | Servicio gratuito al inicio | Salida estática y portable |
| ¿Revisión de un historiador? | No hay | Se aplican las reglas de la sección 5 |
| ¿Arnés de agentes? | No: es excesivo para este proyecto | Sin agentes, skills, hooks, bitácoras ni colección de afirmaciones; bastan `npm run verificar` y las citas en el MDX |

**Pendiente:** revisar si el nombre "Rescoldo" está libre como subdominio del servicio elegido.
