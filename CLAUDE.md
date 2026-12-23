# Rescoldo

Historias interactivas sobre cómo una guerra transforma a una sociedad y qué
deja listo para la siguiente. Contexto y decisiones: docs/RESCOLDO.md.

## Comandos
- `npm run dev`: desarrollo.
- `npm run verificar`: tipos, lint, citas y build. Ejecútalo antes de terminar.

## Contenido
- Guerras en `src/content/guerras/*.mdx`; fuentes en `src/content/fuentes/*.yaml`.
  El id es el nombre del archivo.
- Citas en el MDX: `<Cita fuente="id" pagina="" />`, sin importarlo.

## Fuentes
- Nunca inventes fuentes, citas, páginas ni testimonios.
- Si no has comprobado la página, deja `pagina=""`.
- Atribuye las interpretaciones y muestra los desacuerdos entre historiadores.

## Color
- La brasa solo significa lo que queda encendido: la línea, el progreso y lo que
  pasa a la siguiente guerra. Nunca en botones ni adornos.
- La brasa nunca representa a un bando. Los bandos se distinguen con tramas,
  etiquetas y tonos neutros, nunca solo con color.

## Voz
- Sobria, cercana y concreta. Presente y frases cortas.
- Sin sermón, glorificación, héroes ni villanos.

## Git
- Una rama por tarea de docs/tareas.md (`3.2-sistema-visual`); `main` siempre funciona.
- Commits pequeños, en español y sin prefijos. El último marca la tarea como `[x]`.
- Las erratas y los datos sueltos pueden ir directo a `main`.
- Unir a `main` (`git merge --no-ff`), hacer push y desplegar requieren permiso de Luis.
