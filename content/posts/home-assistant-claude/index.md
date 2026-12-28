---
title: "De «Alexa, apaga las luces» a una casa que decide sola: Home Assistant y Claude"
date: 2026-12-29T00:05:00+01:00
draft: false
tags: ["home-assistant", "domótica", "claude", "mcp", "nas", "automatización"]
summary: "Tras años con Alexa y altavoces Sonos por casa, he montado Home Assistant en el NAS y lo he conectado a Claude por MCP. Las primeras automatizaciones, y lo que he aprendido por el camino."
cover:
  image: "home-assistant.png"
  alt: "Home Assistant en el centro, conectado por MCP a Claude y a los sistemas de casa: Sonos, Philips Hue, TV LG, Plex, Nest, Roborock, Home Connect, iPhone y un PC con Windows"
  relative: true
---

Llevo años con un sistema domótico basado en **Alexa**, de Amazon, con varios altavoces **Sonos** repartidos por casa. Para pedir música o encender una luz cumple de sobra. Pero quería automatizaciones más avanzadas, de las que miran qué está pasando antes de actuar, y me he decantado por probar **[Home Assistant](https://www.home-assistant.io/)**.

La diferencia resumida: hasta ahora yo pedía cosas; ahora quiero que la casa haga las obvias sin que se las pida.

## El montaje

- **Home Assistant en el NAS.** Corre en un contenedor Docker en mi Synology, así que no he comprado hardware nuevo. Con esta modalidad no hay complementos (*add-ons*), pero para lo que necesito no los echo de menos.
- **Las integraciones.** Sonos apareció sola; Philips Hue, pulsando el botón del puente. Después llegaron la tele LG, Plex, el termostato Nest, la aspiradora Roborock, el lavavajillas y la campana (Home Connect) y el iPhone.
- **Claude por MCP.** Home Assistant trae su propio [servidor MCP](https://www.home-assistant.io/integrations/mcp_server/). Se activa como una integración más y se añade como conector en Claude. Si no sabes qué es MCP, lo conté en [el post sobre conectores](../conectores-mcp-ia/).

Con eso le puedo pedir a Claude que encienda unas luces o pause la música, con mis palabras y sin acertar la frase exacta.

## Las primeras automatizaciones

### Modo cine

Solo de noche: al darle al *play* en Plex se apagan las luces del salón, al pausar suben al 20 % (lo justo para no tropezar camino de la nevera) y al terminar se quedan al 40 %. El Ambilight ni se toca.

```yaml
# Extracto: disparador y acción del "play"
triggers:
  - trigger: state
    entity_id: media_player.plex_salon
    to: playing
conditions:
  - condition: state
    entity_id: sun.sun
    state: below_horizon
actions:
  - action: light.turn_off
    target:
      entity_id: light.salon
    data:
      transition: 3
```

### Calefacción según si hay alguien

El Nest sigue llevando su horario y Home Assistant solo lo pone en modo Eco cuando salgo y lo quita al volver.

No fue la primera versión. Al principio le di a Home Assistant el horario completo y perdí el encendido anticipado del Nest: empezaba a calentar a la hora en la que yo quería tener ya la casa caliente. Lección: **si un dispositivo ya hace algo bien, no lo sustituyas; complétalo**.

También he añadido que, al conectar el móvil al coche estando lejos, me pregunte si voy a casa para ir quitando el Eco. Esa parte todavía la estoy rodando.

### La aspiradora, cuando no estoy

El Roborock limpia en sus días, pero solo si no hay nadie en casa, y me avisa al móvil. Se acabó lo de rescatar cables mientras intento concentrarme.

### Las luces de la oficina al encender el PC

El ordenador avisa a Home Assistant al arrancar, mediante un *webhook* dentro de la red local, y se encienden las luces de la oficina si estoy en casa. Sin sondear el PC cada pocos segundos para ver si está vivo.

## El papel de Claude

Además de encender cosas, Claude me ha ayudado a montarlo: revisa qué dispositivos y entidades ha detectado Home Assistant, me ordena las luces por habitaciones y redacta las automatizaciones.

Con el conector que uso **no las crea por su cuenta**: me entrega el YAML, yo lo pego y después revisa que haya quedado bien. Me parece un reparto razonable.

## Lo que conviene saber antes de empezar

- **Decide qué puede tocar la IA.** La integración permite limitarla al control de dispositivos (*Assist*) o darle además funciones de administración. Empieza por lo primero y expón solo lo necesario.
- **Si lo abres a internet, protégelo.** Para conectarlo con Claude tiene que ser accesible desde fuera: HTTPS, contraseña larga, segundo factor y bloqueo por intentos fallidos.
- **Los *webhooks* se tratan como contraseñas.** Y mejor limitados a la red local.
- **Haz copias y sácalas del NAS.** Home Assistant las genera cifradas; la clave va al gestor de contraseñas.
- **Algunas integraciones piden paciencia.** El Nest exige un proyecto en Google Cloud y un pago único de 5 USD a Google. Y si no activas los eventos, Home Assistant envía órdenes pero no se entera de lo que cambias en el propio termostato.

## Conclusión

Alexa sigue siendo cómoda para hablarle a la casa. Lo que me aporta Home Assistant es otra cosa: juntar sistemas que no se conocían entre sí y ponerles condiciones. Que la tele sepa apagar las luces, o que la calefacción sepa que me he ido.

Si ya tienes un NAS o un mini PC encendido, probarlo cuesta poco. Empieza por **una** automatización que te ahorre una molestia real. Las siguientes se te ocurrirán solas, normalmente a las once de la noche.
