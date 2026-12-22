---
title: "La IA sin conectores se queda a medias: por qué MCP lo cambia todo"
date: 2026-12-22T12:00:00+01:00
draft: false
tags: ["mcp", "ia", "agentes", "claude", "automatización"]
summary: "Un asistente de IA sabe mucho, pero no sabe nada de lo tuyo ni puede hacer nada por ti. Los conectores (MCP) son lo que cambia eso: qué son, qué hago con ellos y qué precauciones tomo."
cover:
  image: "conectores.png"
  alt: "Claude en el centro, conectado por MCP a herramientas de comunicación, conocimiento, automatización, contenido y día a día"
  relative: true
---

Un asistente de IA sin conectores es como fichar a alguien brillante y dejarle en una sala sin teléfono, sin ordenador y sin llaves. Puede opinar sobre casi cualquier cosa, pero no sabe qué tienes en la agenda ni puede mover un archivo. Tú haces de recadero: copias, pegas, le explicas el contexto y luego ejecutas a mano lo que te propone.

La mayor parte del potencial no está en lo que el modelo sabe, sino en **lo que puede consultar y lo que puede hacer**. Y eso lo dan los conectores.

## Qué es MCP, sin tecnicismos

**MCP** (Model Context Protocol) es un estándar abierto para conectar aplicaciones de IA con datos y herramientas externas. Su [documentación oficial](https://modelcontextprotocol.io/introduction) lo compara con un puerto USB-C: en lugar de un cable distinto para cada combinación de asistente y servicio, un enchufe común.

En la práctica hay dos piezas:

- Un **servidor MCP**, que expone lo que un servicio permite hacer: leer correos, crear una tarea, listar los archivos de un NAS.
- Un **cliente**, que es tu asistente, y que decide cuándo usar cada cosa según lo que le pides.

Lo publicó Anthropic a finales de 2024 y desde diciembre de 2025 depende de la [Agentic AI Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation), bajo la Linux Foundation, con el respaldo de OpenAI, Google, Microsoft y Amazon, entre otros. Traducido: no es la apuesta particular de una sola empresa, así que merece la pena aprenderlo.

## Con y sin conectores

| Le pido | Sin conectores | Con conectores |
|---|---|---|
| "Ordena las descargas del NAS" | Me explica cómo podría hacerlo | Mira qué hay y me dice qué sobra |
| "Apunta lo que salió de la reunión" | Necesita que le pegue las notas | Lee la transcripción, la archiva y propone tareas |
| "Publica esto en el blog" | Me devuelve un texto | Crea el fichero y abre la petición de cambios |
| "Ten en cuenta mis preferencias" | Las que recuerde, si recuerda | Las consulta en mis notas antes de responder |

La columna de en medio es un consultor. La de la derecha, un ayudante.

## Cuatro ejemplos de mi día a día

**El NAS.** Tengo un Synology conectado a Claude con un servidor MCP que he adaptado a mi gusto. Le digo "verifica las descargas" y compara las tareas de Download Station con lo que hay realmente en la carpeta, y me cuenta qué está en un sitio y no en el otro. Antes eso era abrir dos ventanas y comparar nombres a ojo.

**La memoria.** Mi contexto personal vive en Notion, como conté en [mi segundo cerebro](../segundo-cerebro-notion/). Sin conector sería un documento que tendría que pegar en cada conversación. Con él, el asistente lo consulta cuando lo necesita.

**Las reuniones.** La grabación y la transcripción están en Circleback; las notas, en Notion; las tareas, en Todoist. El asistente lee de un sitio, ordena en otro y me propone los siguientes pasos en el tercero. Yo reviso y apruebo.

**Este blog.** Con acceso a mi repositorio de GitHub, Claude revisa lo que ya he publicado, redacta y deja el cambio listo para que lo apruebe. Cuando lo publico, prepara los borradores para redes en Buffer.

El patrón se repite: lo valioso no es cada conector por separado, sino **encadenarlos**. Ahí es donde un chat empieza a parecerse a una automatización, con la diferencia de que se la pides hablando.

## Lo que conviene saber antes de enchufarlo todo

Dar herramientas a un modelo también es darle capacidad de equivocarse en serio. Mis reglas:

- **Permisos mínimos.** Si basta con leer, solo lectura. Un conector de correo no necesita poder enviar si lo quieres para buscar.
- **Aprobación para lo que no tiene vuelta atrás.** Borrar, enviar, publicar o gastar pasa por mi confirmación.
- **Desconfía del contenido ajeno.** Un correo o una web pueden incluir instrucciones pensadas para engañar al modelo (*prompt injection*). Lo que lee el asistente son datos, no órdenes.
- **Solo servidores de confianza.** Un servidor MCP ejecuta cosas en tu nombre. Instalar uno cualquiera de internet es como ejecutar un programa de origen desconocido. La [guía de OWASP](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html) detalla los riesgos.
- **Credenciales fuera del chat.** Se configuran en el conector o en el servidor, nunca en una conversación.
- **Menos es más.** Activa los que uses. Cada herramienta de sobra es contexto que el modelo tiene que leer y una puerta más que vigilar.

## Cómo empezar

1. **Elige una tarea repetitiva** en la que hoy hagas de recadero entre una aplicación y el asistente.
2. **Busca el conector** en los ajustes de tu asistente. En Claude están en *Ajustes → Conectores*.
3. **Empieza en lectura** y pídele preguntas sencillas sobre tus propios datos.
4. **Añade acciones** cuando te fíes, con confirmación.
5. **Si no existe el conector**, puedes escribir un servidor MCP propio. No hace falta que sea grande: con dos o tres herramientas bien descritas ya es útil.

## Conclusión

Seguimos comparando modelos por quién razona mejor, y eso importa. Pero un modelo excelente que no puede tocar nada te ahorra menos tiempo que uno bueno con acceso a tus herramientas. Lo bueno: con conectores, la IA pasa de responder a resolver. Lo malo: cada conector es un permiso que tienes que gobernar.

Mi consejo es empezar por uno. El segundo lo pedirás tú.
