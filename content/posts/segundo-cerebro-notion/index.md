---
title: "Mi segundo cerebro en Notion: una memoria que no depende de ningún asistente de IA"
date: 2026-12-10T12:00:00+01:00
draft: false
tags: ["notion", "ia", "productividad", "claude"]
summary: "Por qué guardo mi contexto personal fuera del asistente de IA, cómo está organizado en Notion y un prompt para que montes el tuyo en una tarde."
---

Los asistentes de IA tienen memoria propia, pero es suya: vive en su plataforma, no la ves entera y no te la llevas contigo. Yo he hecho lo contrario. Mi contexto personal está en una página de Notion que cualquier asistente puede leer. Hasta ahora lo he usado con Claude, y hace poco lo conecté también con Muse, el nuevo asistente de Meta que estoy probando (le dedicaré un post). Funcionó a la primera, y ese es justo el argumento: la memoria es mía y el asistente es intercambiable.

## Por qué sacar la memoria del asistente

- **Portabilidad.** Si mañana cambio de asistente, no empiezo de cero: le apunto a la misma página.
- **Control.** Leo exactamente lo que "sabe" la IA sobre mí, y lo corrijo yo. Con la memoria interna, a veces ni sabes qué hay.
- **Una sola fuente de verdad.** Varios proyectos y chats distintos consultan lo mismo, en lugar de acumular versiones contradictorias.
- **Límites claros.** Decido qué entra y qué no. Lo sensible (salud, dinero, contraseñas) se queda fuera a propósito.

No he apagado la memoria de los chats: ha cambiado de papel. Ahora sirve para capturar lo que se me olvida apuntar, y manda Notion.

## Cómo lo he organizado

Una página raíz, **OscarGPT**, y una subpágina por tema (perfil, hogar, cine, deporte, cocina, juegos, libros, proyectos, tareas en Todoist y decisiones). Esta es la cabecera de la raíz tal como la ve el asistente:

![Página raíz de OscarGPT en Notion: una nota inicial y el índice "Cómo leer" con enlaces a Perfil, Hogar y tecnología, Cine y Series, Deporte, Cocina, Juegos, Libros, Proyectos y Decisiones](oscargpt.png "La página raíz de OscarGPT")

La raíz hace de índice y de reglamento. Las piezas que más trabajo me han ahorrado:

- **Una nota inicial** que dice para qué sirve la página y qué hacer si falta algo: preguntar, no suponer.
- **"Cómo leer":** un orden de lectura con enlaces. Empieza por el perfil y salta al tema que toque.
- **Reglas de escritura**, que son las que evitan que se pudra:
  - Un tema, una página: no se duplica, se enlaza.
  - Las decisiones solo se añaden, nunca se editan ni se borran.
  - El estado actual sí se reescribe.
  - Fechas en formato ISO (2026-12-10).
  - Hechos frente a propuestas: lo que propone la IA va marcado como "Propuesta" hasta que yo lo confirmo.
  - Si no sabe dónde va algo, a la Bandeja con fecha.
- **"Qué NO va aquí":** credenciales, datos médicos o financieros y documentos completos. Se enlazan, no se copian.
- **Un mapa de fuentes:** qué vive dónde (tareas, entrenos, series, documentos, archivo). Así la IA sabe a quién preguntar en lugar de inventar.
- **Una bandeja** para lo que la IA no sabe clasificar, y **una auditoría semanal** que revisa la salud del conjunto y me da puntuaciones y mejoras.

Y el truco que lo enlaza todo: en las instrucciones de cada proyecto de mi asistente hay una línea que dice que consulte OscarGPT antes de responder y que, si contradice a su memoria, manda Notion.

## Y el negocio, aparte

Para el trabajo uso la misma idea con otro soporte: un segundo cerebro de negocio en un repositorio de GitHub, en Markdown, con historial de cambios y revisión de cada cambio. Para un cliente lo estoy montando en su propio servidor, con Obsidian como lector. Cambia el soporte según quién lo edita y dónde deben vivir los datos; el patrón es el mismo. Mantengo lo personal y lo profesional en sitios separados para que nunca se mezclen.

## Cómo montarlo tú

1. **Crea la página raíz** en Notion con el prompt de abajo.
2. **Empieza pequeño:** perfil y un par de temas que de verdad consultes. Mejor tres páginas útiles que quince vacías.
3. **Vuelca la memoria que ya tienes** del asistente, revisando qué entra y qué no.
4. **Añade una línea a tus proyectos o instrucciones:** "antes de responder, consulta la página X; si contradice tu memoria, manda Notion".
5. **Mantén la regla de escribir con permiso:** que la IA proponga y tú apruebes.
6. **Revisa de vez en cuando** que nada esté duplicado ni caducado. La mía se audita cada semana.

Necesitas un asistente con conector a Notion. En mi caso funciona tanto para leer como para escribir.

## Un prompt para empezar

Pégalo en un chat con tu asistente (con el conector de Notion activo) y ajusta lo que está entre corchetes:

```text
Quiero crear mi "segundo cerebro" personal en Notion: una memoria externa que cualquier asistente de IA pueda leer.

1. Crea una página raíz llamada [NOMBRE] con:
   - Una nota inicial: contexto personal para asistentes de IA; si algo no está aquí, no darlo por sabido y preguntar.
   - "Cómo leer": lista ordenada con enlaces a las subpáginas.
   - "Reglas de escritura": un tema, una página y sin duplicar (se enlaza); el estado actual se reescribe; las decisiones solo se añaden, con fecha ISO y motivo; lo que proponga la IA va marcado como "Propuesta" hasta que yo lo confirme; lo que no se sepa dónde va, a la Bandeja.
   - "Qué NO va aquí": contraseñas, números de cuenta o tarjeta, documentos de identidad, datos médicos o financieros y documentos completos (se enlazan).
   - "Mapa de fuentes": tabla "Qué / Dónde" para mis herramientas (tareas, notas, documentos, archivo...).
2. Crea estas subpáginas, vacías y con una línea que explique para qué sirven: Perfil, [TEMA 1], [TEMA 2], Decisiones y Bandeja.
3. No escribas nada sobre mí todavía. Hazme, una a una, preguntas para rellenar Perfil y las demás, y antes de escribir en cada página enséñame el texto y espera mi OK.
4. Al terminar, dame una línea para pegar en las instrucciones de mis proyectos de IA: "Antes de responder, consulta la página de Notion [NOMBRE] y la subpágina que aplique. Es la fuente de verdad: si contradice tu memoria, manda Notion. No escribas en ella sin mi OK."
```

## Conclusión

Un segundo cerebro no es tecnología, es orden con reglas. Lo bueno de dejarlo en Notion y no dentro del asistente es que el orden es tuyo y se queda contigo cuando cambies de herramienta, y eso me ha dado más tranquilidad que cualquier función de memoria. Lo malo es que alguien tiene que mantenerlo: sin reglas ni revisión, acaba siendo un trastero. Yo lo resuelvo con una tarea programada que cada semana audita el estado de mi segundo cerebro: puntúa cada página, la compara con la revisión anterior y me propone mejoras, para asegurarme de que se mantiene bien. Si dedicas una tarde a montar la estructura y diez minutos a la semana a revisarla (a mano o con una tarea así), se paga sola.
