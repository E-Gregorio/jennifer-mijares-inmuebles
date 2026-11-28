# Dra. Jennifer Mijares · Catálogo inmobiliario

Landing page premium y catálogo digital para una asesora inmobiliaria de Rent-A-House. La segunda iteración toma como referencia el patrón que usan páginas nacionales de Rent-A-House y asesores con sitio propio: catálogo por operación, captación de propietarios, WhatsApp visible, perfil profesional, servicios, valoración comercial y formulario de contacto.

## Estructura

```text
jennifer-mijares-inmuebles/
├── index.html                 # Landing, navegación y formularios
├── styles.css                 # Sistema visual responsive rojo / negro
├── app.js                     # Catálogo, filtros, calculadora y WhatsApp
├── data/
│   └── inmuebles.json         # Inventario editable sin tocar el HTML
└── README.md                  # Guía y referencias de mercado
```

## Dirección visual

- **Concepto:** autoridad profesional, seguridad jurídica y atención directa.
- **Paleta:** negro carbón `#0E0F12`, rojo Rent-A-House `#C8282E`, rojo brillante `#E54449`, blanco y gris neutro.
- **Tipografías:** `DM Sans` para lectura y `Libre Baskerville` para titulares editoriales.
- **Interacciones:** navegación fija, menú móvil, navegación activa por sección, barra de progreso, botón “Arriba”, filtros, búsqueda rápida, formulario que prepara un mensaje de WhatsApp y calculadora orientativa.

## Funcionalidades

- Catálogo inicial de 10 inmuebles cargado desde `data/inmuebles.json`.
- Filtros por operación y tipo, más búsqueda rápida por zona.
- Mensajes de WhatsApp personalizados con título y código RAH.
- Secciones de servicios, propietarios, misión, visión, proceso de trabajo y perfil profesional.
- Calculadora de presupuesto de compra basada en capital disponible y reserva ajustable.
- Formulario de contacto con datos de nombre, WhatsApp, correo, interés, zona, tipo de inmueble y comentarios.
- Diseño responsive para escritorio, tablet y teléfono.

## Configuración pendiente

Actualiza el número de WhatsApp en la primera línea de `app.js`:

```js
const WHATSAPP_NUMBER = "584142392612";
```

El formulario funciona sin backend: organiza la solicitud y abre WhatsApp. Para producción se puede conectar luego con Formspree, Resend, un CRM o una API propia.

La calculadora es únicamente orientativa: no representa una cotización, tasación ni cálculo legal o tributario.

## Referencias revisadas

- [Rent-A-House Venezuela](https://rentahouse.com.ve/): catálogo nacional, filtros de propiedades, contacto y aviso de disponibilidad dinámica.
- [Rent-A-House Vende / Alquila](https://rentahouse.com.ve/vende-alquila): captación de propietarios, exposición multicanal, red de contactos y precisión legal/técnica.
- [Franquicia Personal Rent-A-House](https://rentahouse.com.ve/franquicia-personal): entrenamiento legal, gestoría, marketing, estimación de precio, fotografía y sitio web propio.
- [Dayana Neto Rentahouse](https://dayananetorentahouse.com/about/): combinación de perfil jurídico, asesoría personalizada y comercialización.
- [Maru Quintero Rent-A-House](https://maruquinterorah.com/conoceme/): posicionamiento por zonas, especialidad premium, experiencia y lectura de mercado.
- [Rent-A-House Chuao](https://rentahousechuao.com/): presentación de varios asesores y perfiles de servicio en una misma franquicia.

## Vista local

```bash
npx serve .
```

También puedes usar cualquier servidor estático. Abrir `index.html` directamente puede impedir la carga de `data/inmuebles.json` por las restricciones del navegador sobre `fetch()` local.
