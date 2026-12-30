# Guía Rápida Legal y Operativa — Casa Signato

Documento interno de consulta rápida para configurar Google Forms, cerrar pedidos por WhatsApp y mantener al día las páginas `/privacidad` y `/terminos`.

Fuente única de verdad en código: `src/data/legal.ts` (conectada dinámicamente a `src/data/marca.ts` y `src/utils/planes.ts`).

---

## 1. Checklist previo a salir a ventas formales

Antes de recibir el primer anticipo real, abre `src/data/legal.ts` y sustituye los seis marcadores `[COMPLETAR: ...]` dentro de `LEGAL_CONFIG`:

- [ ] **`responsable`**: Nombre completo de la persona física titular que recibe los pagos (o razón social si operan como persona moral). Es requisito obligatorio de la LFPDPPP identificar al responsable real detrás del nombre comercial Casa Signato.
- [ ] **`ciudadEstado`**: Ciudad y entidad federativa desde donde operan (ejemplo: `'Guadalajara, Jalisco, México'` o `'Monterrey, Nuevo León, México'`), sin calle ni número exterior particular.
- [ ] **`politicaPago`**: Definir una sola regla clara (ejemplo: `'50% de anticipo al confirmar el pedido y 50% restante al aprobar la vista previa antes de habilitar el enlace final'` o `'100% en una sola exhibición al confirmar el pedido'`).
- [ ] **`rondasCambios`**: Confirmar el número exacto de revisiones incluidas antes de publicar (recomendado: `'2 rondas de ajustes de diseño y textos incluidas antes de la publicación final'`).
- [ ] **`politicaCancelacion`**: Definir con claridad la regla de devolución (recomendado: `'Reembolso del 100% si solicitas cancelar antes de iniciar el armado; una vez iniciado el diseño o enviada la primera vista previa, el anticipo cubre el tiempo de producción y no es reembolsable'`).
- [ ] **`notaFactura`**: Aclarar desde el inicio si entregan nota/comprobante digital simple sin desglose fiscal o si emiten factura CFDI (indicando si los precios incluyen IVA o son más IVA en caso de facturar).

### Verificación adicional de dominio y contacto
- [ ] Cuando activen el dominio definitivo (`https://casasignato.com`), actualicen `sitioWebUrl` en `src/data/legal.ts` y `site` en `astro.config.mjs`.
- [ ] Cuando tengan listo el número oficial de ventas, actualicen `whatsappNumero` (10 dígitos con código de país `52`) en `src/data/marca.ts`.

---

## 2. Cláusulas listas para copiar y pegar en Google Forms

### A. Google Form de alta de pedido / levantamiento de información del cliente

Coloca estas **dos preguntas al final** de tu Google Form de clientes:

#### 1) Casilla obligatoria (Aceptación contractual y de privacidad)
- **Tipo de pregunta en Google Forms:** Casillas de verificación (*Checkboxes*) — marcar como **Obligatoria**.
- **Título de la pregunta:** `Confirmación legal y autorización de contenido`
- **Opción única para marcar:**

```text
He leído y acepto el Aviso de Privacidad (https://casa-signato.vercel.app/privacidad) y los Términos y Condiciones (https://casa-signato.vercel.app/terminos) de Casa Signato. Confirmo que cuento con autorización para publicar los nombres, fotografías (incluyendo, en su caso, imágenes de menores de edad de quienes ejerzo patria potestad o cuento con permiso de sus padres o tutores) y datos del evento enviados en este formulario, y me comprometo a revisar la ortografía final y, si aplica, mi cuenta CLABE antes de aprobar la publicación.
```

#### 2) Pregunta separada y opcional (Permiso de portafolio — LFPDPPP)
> **Por qué debe ir separada:** Bajo la LFPDPPP vigente en México, una finalidad secundaria (mostrar el diseño en redes o portafolio) no debe mezclarse como requisito forzoso para prestar el servicio principal.

- **Tipo de pregunta en Google Forms:** Opción múltiple — **Opcional** (o con opción "No").
- **Título de la pregunta:** `Autorización opcional de portafolio`
- **Descripción:** `¿Nos autorizas mostrar una captura parcial de diseño como muestra del trabajo de Casa Signato una vez celebrado tu evento? (Nunca compartimos cuentas bancarias ni teléfonos personales).`
- **Opciones:**
  - `Sí, autorizo mostrar una vista de diseño como portafolio después de mi evento.`
  - `No, prefiero mantener mi diseño únicamente para mis invitados.`

---

### B. Google Form de confirmación de asistencia (RSVP — Paquete Diamante o add-on)

Coloca este texto en la **descripción superior del formulario** o como bloque informativo justo antes del botón **Enviar** en cada Google Form RSVP que dupliques para tus clientes:

```text
Aviso de privacidad para invitados: Los datos que registres en este formulario (nombre, confirmación de asistencia, número de acompañantes y, en su caso, mensaje o preferencias alimenticias opcionales) se recaban únicamente para organizar la lista de asistencia de este evento y se comparten en vivo con los anfitriones. El formulario es operado tecnológicamente por Casa Signato sin fines publicitarios ni venta de datos. Consulta el Aviso de Privacidad Integral en: https://casa-signato.vercel.app/privacidad
```

**Campos sugeridos para la plantilla maestra de Google Form RSVP:**
1. `Nombre completo o apellido de la familia` *(Respuesta corta — Obligatoria)*
2. `¿Podrás acompañarnos?` *(Opción múltiple: Sí, ahí estaremos / Lo sentimos, no podremos asistir — Obligatoria)*
3. `Número total de personas que confirman (incluyéndote, dentro de los lugares asignados en tu pase)` *(Desplegable 1..10 — Obligatoria si asiste)*
4. `Mensaje o buenos deseos para los festejados` *(Párrafo — Opcional)*
5. *(Solo si el cliente lo pide expresamente)* `¿Alguna alergia o restricción alimenticia que debamos considerar para el banquete?` *(Respuesta corta — Opcional)*

---

## 3. Checklist de campos para el Google Form de alta de cliente (Entrega en 24–72 hrs)

Usa una sola plantilla de Google Form con secciones ramificadas según el paquete elegido para recibir todo de una sola vez y evitar vueltas por WhatsApp:

### Sección 1 — Datos del contratante (Todos los paquetes)
- [ ] Nombre completo de quien contrata
- [ ] Número de WhatsApp de contacto (10 dígitos)
- [ ] Correo electrónico (para compartir accesos o respaldos, especialmente la hoja de Google Sheets en Diamante)
- [ ] Tipo de evento (`XV Años` / `Boda` / `Bautizo` / `Cumpleaños`)
- [ ] Paquete contratado (`Plata — $349 MXN` / `Oro — $499 MXN` / `Diamante — $749 MXN`) y módulos extra acordados (si aplica)
- [ ] Estilo o muestra de referencia elegida del catálogo + preferencia de colores (ej. tonos salvia, marfil, terracota, dorado suave)

### Sección 2 — Información base de la invitación (Incluido desde Plata)
- [ ] Nombre(s) exacto(s) de protagonista(s) tal como deben aparecer en portada (con acentos revisados)
- [ ] Subtítulo o frase emotiva breve para portada
- [ ] Fecha exacta del evento y hora principal de inicio
- [ ] Ciudad y estado del evento
- [ ] **Fotografía principal de portada** (1 foto vertical de buena iluminación, sin textos ni filtros pesados encima)
- [ ] **Padres y padrinos** (grupos y nombres completos con ortografía verificada; indicar si algún nombre lleva mención especial)
- [ ] **Ubicaciones (Ceremonia y/o Recepción)**:
  - Tipo (`Ceremonia religiosa`, `Ceremonia civil`, `Recepción`), nombre del recinto, hora exacta, dirección escrita y **enlace exacto de Google Maps** (`https://maps.app.goo.gl/...`)
- [ ] **Confirmación por WhatsApp**: número telefónico a 10 dígitos de la persona que recibirá los mensajes de confirmación y nombre corto de referencia

### Sección 3 — Módulos de Paquete Oro (Oro y Diamante)
- [ ] **Música de fondo**: nombre de la canción y artista (y enlace de referencia en YouTube/Spotify o archivo MP3 si ya cuentan con una versión específica)
- [ ] **Galería fotográfica**: subida de **hasta 6 fotografías** en Oro (**hasta 12 fotografías** en Diamante), preferentemente originales sin comprimir por captura de pantalla
- [ ] **Itinerario del evento**: lista de momentos ordenados con hora y título corto (ej. `17:00 hrs — Ceremonia`, `19:00 hrs — Recepción`, `20:30 hrs — Cena`)
- [ ] **Código de vestimenta (Dress Code)**: etiqueta requerida (ej. `Formal`, `Riguroso etiqueta`, `Cóctel jardín`) y colores reservados para la festejada o la novia
- [ ] **Mesa de regalos y/o Lluvia de sobres**:
  - Enlaces directos a mesas de regalos externas (Liverpool, Amazon, Palacio de Hierro, etc.) y número de evento si aplica
  - Si incluye **Lluvia de sobres**: banco, nombre completo del titular y **CLABE interbancaria de 18 dígitos** (recordar al cliente verificarla dígito por dígito)

### Sección 4 — Módulos VIP de Paquete Diamante (o add-ons sueltos)
- [ ] **Pase de boletos digital**: número de lugares por defecto cuando se abre el enlace general (ej. `2`) y tope máximo de pases por familia (ej. `10`)
- [ ] **Confirmación en línea (Google Sheets)**: correo de Gmail del cliente al que se compartirá con permiso de lectura/edición la hoja de confirmaciones en tiempo real y fecha límite sugerida para confirmar
- [ ] **Agendar en calendario**: hora aproximada de cierre del evento y nota breve para el recordatorio
- [ ] **Sugerencia de hospedaje**: nombre de 1 a 3 hoteles cercanos, distancia o referencia respecto al salón, teléfono/código de tarifa grupal (opcional) y enlace de Google Maps
- [ ] **Álbum compartido del evento (QR / enlace)**: indicar si ya tienen carpeta propia de Google Photos / Google Drive o si desean enlace configurado para que los invitados suban fotos el día de la fiesta

---

## 4. Plantillas de mensajes de WhatsApp para operación diaria

### Plantilla 1 — Cierre de pedido (antes de recibir el anticipo SPEI)

```text
Perfecto, con gusto apartamos y comenzamos tu invitación digital en Casa Signato.

Resumen de tu pedido:
- Paquete: [Plata $349 / Oro $499 / Diamante $749] MXN (pago único)
- Módulos adicionales: [Ninguno / especificar si aplica]
- Esquema de pago: [50% de anticipo ($XXX MXN) y 50% al aprobar vista previa / o 100% ($XXX MXN)]
- Entrega estimada: 24 a 72 horas hábiles a partir de recibir tu comprobante y tu formulario con fotos completas
- Revisiones incluidas: 2 rondas de ajustes antes de publicar
- Vigencia en línea: activa hasta 30 días después de tu evento

Datos para transferencia SPEI:
- Banco: [TU BANCO]
- Titular: [TU NOMBRE COMPLETO]
- CLABE: [TU CLABE DE 18 DÍGITOS]
- Concepto sugerido: Invitacion [Nombre del evento]

Al enviarnos tu comprobante confirmas estar de acuerdo con nuestros Términos (https://casa-signato.vercel.app/terminos) y Aviso de Privacidad (https://casa-signato.vercel.app/privacidad). En cuanto lo recibamos te compartimos el formulario para subir tus datos y fotografías.
```

### Plantilla 2 — Entrega de vista previa y visto bueno antes de compartir (Protección operativa)

```text
Lista la vista previa de tu invitación digital de Casa Signato:
[ENLACE DE LA INVITACIÓN]

Por favor revísala con calma desde tu celular y confírmanos por este medio:
1. Que los nombres (festejados, padres y padrinos), fecha y horarios estén escritos sin ningún detalle por corregir.
2. Que los botones de Google Maps abran en la ubicación exacta.
3. Si incluiste Lluvia de sobres, que la cuenta CLABE y el nombre del beneficiario coincidan dígito por dígito con tu estado de cuenta.

Si deseas algún ajuste dentro de tus rondas incluidas, mándanos los puntos juntos en un mensaje para aplicarlos de inmediato. Si todo está exacto, respóndenos "Aprobada para publicar" para dejarla lista para tus invitados.
```
