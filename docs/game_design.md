# Furbo — Documento de Diseño (en construcción)

## Duración de partida y ritmo

- Carrera: **16 a 40 años → 24 temporadas**, avanzando **de a una temporada por turno**.
- Objetivo: partida completa dura **~30 minutos** de juego real.
- Cálculo: 24 temporadas × ~1.25 min de interacción por temporada ≈ 30 min.

## Flujo de una temporada

1. **Pretemporada**
   - El DT/club le pone objetivos al jugador (ej. "8 goles y 20 partidos", "consolidarte en el 11 titular").
   - El jugador elige un enfoque de entrenamiento: físico / técnico / táctico → afecta qué atributos suben más ese año.

2. **Eventos aleatorios (2-3 por temporada)**
   - Ejemplos: lesión, roce con el DT, rumor de pase, entrevista mediática, problema familiar, rivalidad con un compañero, oferta de sponsor, etc.
   - Cada evento presenta 2-3 opciones de decisión.
   - Afectan: OVR, moral, relación con el club, relación con la afición, minutos jugados.

3. **Partido clave de la temporada**
   - Un partido destacado por temporada (narrativa por texto, sin mini-simulación visual minuto a minuto — más rápido de construir).
   - El jugador toma 1-2 decisiones tácticas/personales dentro del partido que pueden darle un boost de rating o un riesgo (ej. tirar un penal, pedirle la pelota al 9 titular, jugar lesionado).

4. **Resumen de fin de temporada**
   - Estadísticas: goles, asistencias, partidos jugados, rating promedio.
   - Desglose de cómo y por qué cambió el OVR.
   - Nominaciones/premios individuales (Balón de Oro, Bota de Oro, Guante de Oro, Mejor Joven).

5. **Mercado**
   - Ofertas recibidas (según reputación del jugador vs. reputación de clubes).
   - Opciones: renovar, aceptar cesión (si <20 años), aceptar transferencia, quedarse.

6. **Opción "Simular rápido"** (opcional, activable por el jugador)
   - Salta el detalle de eventos/partido clave y resuelve la temporada con un resumen directo.
   - Pensado para cuando el jugador ya vivió muchas temporadas similares y quiere avanzar más rápido en años "de relleno".

## Sistema narrativo (drama)

**Decisión de diseño:** eventos de drama **independientes por temporada** (no personajes recurrentes con relación persistente — mantiene el desarrollo simple y evita que el pool se vuelva inabarcable). Tono **realista y contenido**, tipo documental deportivo — nada de telenovela. Las decisiones **sí impactan mecánicas del juego** (OVR, minutos jugados, moral/relación con el club, probabilidad de ofertas).

### Categorías de eventos
- **Vestuario** — roces con compañeros, disputa por el puesto titular, jerarquías, favoritismos.
- **DT / cuerpo técnico** — decisiones tácticas, ser suplente, choques de personalidad.
- **Prensa / medios** — entrevistas, comparaciones, polémicas, presión mediática.
- **Familia / vida personal** — mudanza, distancia, expectativas familiares, equilibrio vida-carrera.
- **Rivalidad** — provocaciones antes de un clásico/derby, un rival directo por la camiseta.
- **Lesión** — decisiones sobre jugar lesionado, tiempos de recuperación.
- **Contrato / futuro** — dudas sobre continuidad, ofertas que generan tensión interna.

### Estructura de un evento
```js
{
  id, category, minAge, maxAge,       // ventana de edad donde puede aparecer (opcional)
  title, narrative,                    // planteo del evento (2-4 frases, tono contenido)
  choices: [
    {
      text,                            // qué elige el jugador
      effects: {
        ovrChange,                     // -3 a +3 típico
        moraleChange,                  // afecta relación con el club / vestuario
        minutesModifier,               // % de cambio en minutos de la temporada
        offerChanceModifier,           // afecta probabilidad de ofertas ese año
      },
      outcomeText                      // qué pasó como consecuencia
    }
  ]
}
```

### Selección de eventos por temporada
- Se eligen 2-3 eventos al azar del pool que aún no se usaron en esta carrera (para evitar repetición en las 24 temporadas).
- Se filtran por `minAge`/`maxAge` cuando aplica (ej. eventos de "presión familiar por mudanza" solo tienen sentido cerca del debut).
- Pool inicial: ver `js/drama-events.js`. Objetivo a mediano plazo: 40-60 eventos para cubrir una carrera completa sin sensación de repetición.

## Pendiente de definir
- Fórmula exacta de cálculo de OVR dinámico (crecimiento 16-28, estabilidad, decadencia 28-40).
- Fórmula de generación de ofertas de clubes según reputación/rendimiento.
- Sistema de selección nacional y torneos internacionales.
- Ampliar el pool de eventos de drama de ~16 iniciales a 40-60.
