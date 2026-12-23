# CyberSecurity Service Portal

Cuadro de mando que traduce la postura de seguridad al idioma del comité de dirección: exposición, SOC, resiliencia financiera y madurez del SGSI. Es un prototipo hecho con Google AI Studio. **Todos los datos son sintéticos.**

![Madurez del SGSI](docs/captura.png)

## Problema

Un comité de dirección no lee informes de vulnerabilidades. Necesita ver en un solo sitio qué exposición tiene el negocio, qué hace el SOC, cuánto puede costar un incidente y cómo madura el SGSI.

## Qué incluye

- **Exposición:** vulnerabilidades, superficie de ataque y de defensa, e identidades.
- **SOC:** monitorización, cobertura de MITRE ATT&CK e inteligencia de amenazas.
- **Resiliencia:** comparativa sectorial e impacto financiero.
- **Gobierno:** madurez de ISO 27001 y DORA.
- **Tres perfiles:** CISO estratégico, CISO técnico y responsable de cumplimiento, cada uno con su panel.

## Agentes con Gemini

- **Asistente conversacional:** responde y enlaza a la pantalla donde está el dato.
- **Agente financiero:** estima el coste de un incidente con tres métodos: comparativa, interno y proyección.
- **Análisis de vectores de ataque** en las pantallas de superficie de ataque y de defensa.

## Decisiones de diseño

- **El asistente guía, no solo responde.** Enlaza a la pantalla concreta para que se pueda comprobar la respuesta.
- **La salida del modelo se sanea antes de mostrarla.** Se trata como contenido no confiable para evitar inyección de HTML.
- **Los datos están separados de las pantallas,** en `data/`, para poder cambiarlos por fuentes reales.

## Cómo ejecutarlo

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

Los agentes son opcionales. Para activarlos, copia `.env.example` como `.env.local` y añade tu clave de [Google AI Studio](https://aistudio.google.com/app/apikey).

## Límites

- La clave solo se usa en desarrollo local; `npm run build` la excluye. Para publicar los agentes haría falta un servidor que la guarde.
- Los botones de optimización de presupuesto muestran un resultado de ejemplo; no llaman al modelo.
- No hay autenticación ni conexión con sistemas reales. La interfaz está en inglés.

## Tecnología

React, TypeScript, Vite, Tailwind CSS, Recharts y la API de Gemini.
