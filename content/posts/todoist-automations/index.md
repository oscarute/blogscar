---
title: "Todoist Automations: cuatro automatizaciones que uso a diario"
date: 2026-12-02T12:00:00+01:00
draft: false
tags: ["todoist", "automatización", "productividad"]
summary: "Qué es Todoist Automations, cómo se conecta con otras herramientas y los cuatro ejemplos reales que ya me ahorran tiempo, con lo bueno, lo malo y los límites."
---

Todoist Automations permite que Todoist haga cosas por ti en otras herramientas, o que reaccione cuando algo ocurre en ellas, sin escribir código. Lo llevo usando unas semanas y ya hay cuatro automatizaciones que no quiero perder. En este post te cuento cómo funciona, qué he montado y lo que conviene saber antes de empezar.

## Dos formas de conectar herramientas

A la hora de montar una automatización, cada conexión puede servir para una de dos cosas:

- **Conexión para acciones:** la automatización hace algo en otra herramienta, como crear un evento, enviar un mensaje o abrir una pull request (PR).
- **Conexión para actualizaciones:** la otra herramienta avisa de que ha pasado algo, como un correo que llega o una PR nueva, y eso pone en marcha la automatización.

Casi todo lo que he hecho combina las dos: algo ocurre fuera, Todoist lo recoge y actúa.

## Conectores

Hay bastantes. A mí me destacan **WhatsApp, Notion, GitHub y Gmail**, además del propio de **Todoist**. Hay otros muy interesantes, como **Google Drive, Miro o WordPress**. Con ese catálogo, la mayoría de mis ideas ya se podían resolver sin salir de ahí.

## Mis cuatro automatizaciones

### 1. Organizar el día por bloques

Mis tareas, de trabajo y personales, se colocan en mi día por bloques, con la hora asignada según los tiempos que tengo predefinidos para cada tipo de tarea en mi Google Calendar. Dejo de decidir a mano cuándo hago cada cosa.

### 2. Citas que llegan por correo

Cuando me llega un correo con una cita, la automatización la detecta, me crea la tarea en Todoist y además me avisa por WhatsApp. Antes me tocaba copiar la fecha a mano y se me pasaba alguna.

### 3. Revisar pull requests desde Todoist

Para el "segundo cerebro" de mi negocio uso un repositorio de GitHub, Digitalus-Vault. Para volcar el conocimiento se generan PR desde Claude, y yo tengo que revisarlas y aceptarlas.

Con dos automatizaciones he pasado esa revisión a Todoist: cada vez que llega una PR, se genera una tarea. Cuando la reviso y la marco como completada, la automatización hace el merge en GitHub. La revisión sigue siendo mía y la decisión también; lo que desaparece es el paso de ir a GitHub a pulsar el botón.

### 4. Reuniones temprano, alarma ajustada

Si en mi Google Calendar hay una reunión antes de cierta hora, se crea una tarea en Todoist el día anterior para cambiar la alarma, porque me tocará viajar y levantarme antes. Es una tontería, y es la que más me ha evitado sustos.

### Así se ve en el historial

Todoist guarda cada ejecución, y ahí se comprueba que todo ha salido bien. Esta captura es de un día real: la nueva PR se convierte en tarea, al completarla se hace el merge, y la tarea de cambiar la alarma se completa sola a su hora. Tapé el título de la PR porque menciona a un cliente.

![Historial de ejecuciones de Todoist Automations: de una nueva PR a una tarea y, al completarla, al merge en GitHub, y la tarea de cambiar la alarma](ejecuciones.png "Historial de ejecuciones en Todoist Automations")

## Lo que hay que saber antes de empezar

- **Rara vez funciona a la primera.** Hay que probar, ver qué falla, ajustar y repetir hasta que queda bien. Es normal: la herramienta está en beta.
- **Puedes hablar en español.** Aunque la interfaz esté en inglés, la conversación con el asistente que crea las automatizaciones funciona en español.
- **Necesitas Todoist Pro.** Cuesta 60 € al año y tiene 7 días de prueba.
- **Los límites pueden cambiar.** Cuando salga de la beta, es posible que cambien los límites de uso, así que conviene vigilarlos.

## Conclusión

Lo mejor de Todoist Automations es lo rápido que pasas de "esto me molesta" a "esto ya se hace solo". Lo peor es que al principio te toca iterar. Si ya usas Todoist a diario, la prueba gratuita de 7 días da tiempo de sobra para montar una automatización real y ver si te compensa.
