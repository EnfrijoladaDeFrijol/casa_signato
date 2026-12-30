import { MARCA } from './marca';
import { PLANES_INFO, PLANES_ORDEN } from '../utils/planes';

export interface PuntoLegal {
  etiqueta?: string;
  texto: string;
}

export interface SeccionLegal {
  numero: string;
  id: string;
  titulo: string;
  parrafos: string[];
  puntos?: PuntoLegal[];
  mostrarTablaPaquetes?: boolean;
  notaDestacada?: string;
}

export interface ClausulaFormulario {
  id: 'pedido' | 'rsvp' | 'whatsapp';
  titulo: string;
  usoRecomendado: string;
  texto: string;
}

/**
 * Fuente única de verdad legal y operativa de Casa Signato.
 * Sustituye los marcadores [COMPLETAR: ...] antes de iniciar ventas formales.
 * Al actualizar `sitioWebUrl`, `MARCA` o `PLANES_INFO`, las páginas legales y
 * las cláusulas listas para copiar reflejan los cambios automáticamente.
 */
export const LEGAL_CONFIG = {
  responsable: '[COMPLETAR: Nombre completo de la persona física titular o razón social]',
  nombreComercial: MARCA.nombre,
  ciudadEstado: '[COMPLETAR: Ciudad y Estado, México]',
  correoContacto: MARCA.email,
  sitioWebUrl: 'https://casa-signato.vercel.app',
  fechaActualizacion: '29 de diciembre de 2026',
  autoridadDatos: 'Secretaría Anticorrupción y Buen Gobierno',
  autoridadConsumo: 'Procuraduría Federal del Consumidor (PROFECO)',
  tiempoEntregaHabiles: '24 a 72 horas hábiles',
  politicaPago:
    '[COMPLETAR: 50% de anticipo al confirmar pedido y 50% restante al aprobar vista previa antes de entrega final / o 100% por adelantado]',
  metodoPago: 'Transferencia bancaria SPEI en pesos mexicanos (MXN)',
  rondasCambios:
    '[COMPLETAR: 2 rondas de ajustes de diseño incluidas antes de aprobar la publicación final]',
  politicaCancelacion:
    '[COMPLETAR: Reembolso del 100% si aún no se ha iniciado el armado; una vez iniciado el diseño o entregada la primera vista previa, el anticipo cubre el trabajo realizado y no es reembolsable]',
  vigenciaDiasPostEvento: 30,
  plazoRespuestaARCO: '20 días hábiles',
  plazoEjecucionARCO: '15 días hábiles',
  notaFactura:
    '[COMPLETAR: Indicar si se entrega comprobante digital de pago / recibo simple o factura fiscal CFDI más IVA en caso de requerirse]',
} as const;

export const ENLACES_LEGALES_ABSOLUTOS = {
  privacidad: `${LEGAL_CONFIG.sitioWebUrl}/privacidad`,
  terminos: `${LEGAL_CONFIG.sitioWebUrl}/terminos`,
} as const;

const resumenPaquetesTexto = PLANES_ORDEN.map((id) => {
  const plan = PLANES_INFO[id];
  const fotosTexto =
    plan.limiteFotos > 0
      ? `galería de hasta ${plan.limiteFotos} fotografías`
      : 'portada con 1 fotografía';
  return `${plan.nombre} ($${plan.precioMXN} MXN, ${fotosTexto})`;
}).join(', ');

export const SECCIONES_PRIVACIDAD: SeccionLegal[] = [
  {
    numero: '01',
    id: 'responsable',
    titulo: 'Identidad y medio de contacto del responsable',
    parrafos: [
      `${LEGAL_CONFIG.responsable}, operando comercialmente bajo el nombre ${LEGAL_CONFIG.nombreComercial}, con ubicación de operación en ${LEGAL_CONFIG.ciudadEstado} y correo electrónico oficial de contacto y privacidad ${LEGAL_CONFIG.correoContacto}, es responsable del uso y protección de los datos personales recabados conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) vigente en México.`,
      `Este Aviso de Privacidad Integral aplica al sitio web de ${LEGAL_CONFIG.nombreComercial}, al proceso de cotización y contratación por medios digitales, a las invitaciones publicadas bajo nuestro dominio y a los formularios de confirmación de asistencia (RSVP) que configuramos para eventos de nuestros clientes.`,
    ],
  },
  {
    numero: '02',
    id: 'datos-recabados',
    titulo: 'Datos personales que recabamos',
    parrafos: [
      'Recabamos únicamente los datos necesarios para diseñar, publicar y operar la invitación digital contratada, diferenciando tres categorías según tu relación con el evento:',
    ],
    puntos: [
      {
        etiqueta: 'Clientes contratantes',
        texto:
          'Nombre completo, número telefónico o WhatsApp, correo electrónico, comprobante de transferencia SPEI (sin acceso a contraseñas bancarias ni números integrales de tarjetas) y, únicamente cuando solicites comprobante fiscal y este aplique, datos de facturación.',
      },
      {
        etiqueta: 'Contenido del evento, terceros y menores de edad',
        texto:
          'Nombres de festejados, pareja, padres y padrinos; fecha, horarios y direcciones de ceremonia, recepción u hoteles sugeridos; fotografías, enlaces a mesas de regalos y, solo si el cliente decide incluir la sección de Lluvia de sobres, banco, nombre del beneficiario y cuenta CLABE o número de tarjeta que el propio cliente instruye mostrar en la invitación.',
      },
      {
        etiqueta: 'Invitados en confirmación (RSVP) y álbum compartido',
        texto:
          'En eventos que cuentan con confirmación mediante formulario en línea (paquete Diamante o módulo adicional), recabamos por cuenta del anfitrión: nombre del invitado o familia, confirmación de asistencia, número de acompañantes confirmados y mensaje opcional. En los paquetes Plata y Oro, la confirmación por WhatsApp se envía directo al teléfono del anfitrión sin almacenarse en registros de Casa Signato.',
      },
    ],
    notaDestacada:
      'Datos sensibles y menores de edad: Casa Signato no solicita datos personales sensibles para contratar. En formularios RSVP, solo si el cliente anfitrión pide incluir un campo opcional sobre alergias o restricciones alimenticias para logística de banquete, el invitado lo responde de forma voluntaria. Cuando el evento involucra fotografías o nombres de menores de edad (XV Años, bautizos o cumpleaños) o de familiares, el cliente contratante declara ser padre, madre o tutor legal, o contar con autorización expresa de los titulares para su publicación en el enlace del evento.',
  },
  {
    numero: '03',
    id: 'finalidades',
    titulo: 'Finalidades del tratamiento de datos',
    parrafos: [
      'Los datos personales que recabamos se utilizan exclusivamente para las siguientes finalidades primarias, indispensables para prestar el servicio contratado:',
    ],
    puntos: [
      {
        etiqueta: 'Cotización y armado editorial',
        texto:
          'Elaborar propuestas, personalizar textos, optimizar fotografías, configurar mapas, música e itinerarios y publicar la invitación digital en su enlace asignado.',
      },
      {
        etiqueta: 'Gestión de confirmaciones y logística del evento',
        texto:
          'Configurar el formulario RSVP en Google Forms y sincronizar las respuestas en una hoja de Google Sheets compartida exclusivamente con el cliente anfitrión, así como habilitar enlaces o códigos QR hacia el álbum fotográfico del evento cuando el paquete lo incluya.',
      },
      {
        etiqueta: 'Soporte, actualizaciones y administración',
        texto:
          'Aplicar ajustes de horario, fecha o dirección durante la vigencia de la invitación, validar pagos y atender consultas o solicitudes de derechos ARCO.',
      },
      {
        etiqueta: 'Finalidades secundarias (portafolio opcional)',
        texto:
          'No utilizamos tus datos ni los de tus invitados para envío de publicidad masiva ni prospección comercial ajena a tu pedido. Únicamente podremos mostrar capturas de diseño como referencia de portafolio si otorgas tu autorización previa y expresa; en ausencia de dicha autorización, empleamos muestras demostrativas con información ficticia.',
      },
    ],
  },
  {
    numero: '04',
    id: 'encargados-y-visibilidad',
    titulo: 'Visibilidad del enlace e infraestructura tecnológica',
    parrafos: [
      `Las invitaciones reales de clientes incluyen directivas técnicas (noindex, nofollow) para evitar que buscadores públicos las indexen. No obstante, para que tus invitados abran la invitación desde cualquier celular sin crear cuentas ni contraseñas, el acceso opera mediante enlace directo: cualquier dato que el cliente apruebe mostrar en la invitación será visible para las personas con quienes comparta dicha URL.`,
      `${LEGAL_CONFIG.nombreComercial} no vende, renta ni comercializa datos personales con terceros. Para alojar y operar el servicio nos apoyamos en proveedores tecnológicos que actúan bajo sus propios estándares de seguridad:`,
    ],
    puntos: [
      {
        etiqueta: 'Google LLC (Drive, Forms y Sheets)',
        texto:
          'Almacenamiento temporal de fotografías e insumos del pedido en una cuenta oficial de Casa Signato, recepción de confirmaciones RSVP y hojas de control compartidas con el cliente anfitrión.',
      },
      {
        etiqueta: 'Vercel Inc.',
        texto:
          'Hospedaje web estático y red global de entrega de contenido (CDN) mediante la cual se sirven el sitio de Casa Signato y las invitaciones publicadas con cifrado HTTPS.',
      },
      {
        etiqueta: 'WhatsApp LLC (Meta Platforms)',
        texto:
          'Canal externo de mensajería cuando el usuario decide escribirnos para cotizar o cuando un invitado confirma asistencia directamente al número del anfitrión.',
      },
    ],
    notaDestacada:
      'Fuera de la operación técnica descrita y del acceso que el propio cliente anfitrión tiene a su lista de invitados confirmados, solo podríamos compartir información ante requerimiento fundado y motivado de autoridad competente en México.',
  },
  {
    numero: '05',
    id: 'conservacion',
    titulo: 'Plazo de conservación y baja de datos',
    parrafos: [
      `La invitación digital publicada, sus fotografías optimizadas y, en su caso, el formulario RSVP vinculado permanecen activos hasta ${LEGAL_CONFIG.vigenciaDiasPostEvento} días naturales posteriores a la fecha del evento celebrada, salvo que el cliente contrate una extensión de vigencia o solicite por escrito la baja anticipada del enlace.`,
      `Transcurridos los ${LEGAL_CONFIG.vigenciaDiasPostEvento} días posteriores al evento, desactivamos el enlace público y programamos la eliminación periódica de fotografías, audios y formularios operativos alojados en nuestro entorno de trabajo, conservando únicamente comprobantes administrativos o fiscales por los plazos que exija la legislación aplicable.`,
    ],
  },
  {
    numero: '06',
    id: 'derechos-arco',
    titulo: 'Derechos ARCO y revocación del consentimiento',
    parrafos: [
      `Como titular de tus datos personales (o a través de tu representante legal, padre, madre o tutor en el caso de menores), puedes ejercer en cualquier momento tus derechos de Acceso, Rectificación, Cancelación u Oposición (ARCO), así como revocar el consentimiento otorgado para su tratamiento, enviando un correo electrónico a ${LEGAL_CONFIG.correoContacto} con el asunto "Solicitud ARCO — ${LEGAL_CONFIG.nombreComercial}".`,
      'Para dar trámite conforme a la LFPDPPP, tu solicitud deberá incluir de forma sencilla:',
    ],
    puntos: [
      {
        etiqueta: 'Identificación y contacto',
        texto:
          'Nombre completo de la persona titular, correo electrónico para recibir la respuesta y copia o fotografía legible de una identificación oficial vigente (o documento que acredite representación legal o patria potestad).',
      },
      {
        etiqueta: 'Detalle de la solicitud',
        texto:
          'Descripción clara de los datos personales respecto de los cuales buscas ejercer un derecho ARCO o revocar consentimiento, indicando el nombre o enlace del evento relacionado para localizar el registro con rapidez.',
      },
      {
        etiqueta: 'Plazos de respuesta',
        texto: `Te comunicaremos la determinación adoptada en un plazo máximo de ${LEGAL_CONFIG.plazoRespuestaARCO} contados desde la recepción completa de tu solicitud. De resultar procedente, se hará efectiva dentro de los ${LEGAL_CONFIG.plazoEjecucionARCO} siguientes.`,
      },
    ],
    notaDestacada: `Si consideras que tu derecho a la protección de datos personales ha sido lesionado por alguna conducta u omisión de nuestra parte, puedes acudir ante la ${LEGAL_CONFIG.autoridadDatos}, autoridad federal competente conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares vigente.`,
  },
  {
    numero: '07',
    id: 'url-y-cookies',
    titulo: 'Parámetros de enlace, almacenamiento local y cookies',
    parrafos: [
      `${LEGAL_CONFIG.nombreComercial} no utiliza cookies de rastreo publicitario, píxeles de remarketing ni tecnologías para crear perfiles comerciales de quienes visitan nuestra página o abren una invitación.`,
      'Cuando un anfitrión comparte enlaces personalizados con parámetros en la dirección web —como ?pases=4 o ?invitado=Familia+Lopez para el pase digital de acceso—, dichos valores se leen únicamente en el navegador del dispositivo del invitado para mostrar en pantalla los lugares asignados, sin almacenarse en bases de datos ni generar historial de seguimiento.',
    ],
  },
  {
    numero: '08',
    id: 'cambios-aviso',
    titulo: 'Cambios al presente Aviso de Privacidad',
    parrafos: [
      `Cualquier modificación a este Aviso de Privacidad derivada de actualizaciones legislativas en México o ajustes en nuestros servicios digitales se publicará de manera permanente en ${LEGAL_CONFIG.sitioWebUrl}/privacidad, indicando en la parte superior la fecha de su última actualización.`,
    ],
  },
];

export const SECCIONES_TERMINOS: SeccionLegal[] = [
  {
    numero: '01',
    id: 'servicio-y-paquetes',
    titulo: 'Descripción del servicio y paquetes comerciales',
    parrafos: [
      `${LEGAL_CONFIG.nombreComercial} es un estudio digital mexicano dedicado al diseño, configuración y publicación web de invitaciones digitales interactivas para eventos sociales (XV Años, bodas, bautizos, cumpleaños y celebraciones familiares). El servicio consiste en la entrega de una invitación web accesible mediante enlace personalizado durante la vigencia contratada; no incluye papelería física impresa ni entrega o cesión del código fuente base.`,
      `Actualmente ofrecemos tres paquetes oficiales de pago único —${resumenPaquetesTexto}—, además de módulos adicionales individuales (add-ons) que pueden sumarse a un paquete inferior previo acuerdo confirmado por escrito vía WhatsApp o correo electrónico:`,
    ],
    mostrarTablaPaquetes: true,
  },
  {
    numero: '02',
    id: 'proceso-y-entrega',
    titulo: 'Proceso de pedido y tiempos de entrega',
    parrafos: [
      `El tiempo estándar de armado y entrega de la vista previa o enlace listo para compartir es de ${LEGAL_CONFIG.tiempoEntregaHabiles} (lunes a viernes, sin contar días festivos oficiales en México).`,
      'El plazo de entrega comienza a correr únicamente cuando se han cumplido en su totalidad dos requisitos: (1) la recepción del comprobante de pago o anticipo acordado y (2) la entrega completa de la información definitiva del evento (nombres con ortografía final, fecha, horarios, enlaces o direcciones exactas de las sedes y fotografías seleccionadas). Si el material se envía por partes, el plazo se contabiliza a partir del último insumo recibido.',
    ],
  },
  {
    numero: '03',
    id: 'precios-y-pagos',
    titulo: 'Precios, pagos y comprobantes',
    parrafos: [
      `Todos nuestros precios están expresados en pesos mexicanos (MXN) bajo esquema de pago único por evento, con envíos y aperturas ilimitadas del enlace durante su vigencia. El medio oficial de pago es: ${LEGAL_CONFIG.metodoPago}.`,
    ],
    puntos: [
      {
        etiqueta: 'Esquema de pago',
        texto: LEGAL_CONFIG.politicaPago,
      },
      {
        etiqueta: 'Comprobantes y facturación',
        texto: LEGAL_CONFIG.notaFactura,
      },
      {
        etiqueta: 'Respeto de tarifa',
        texto:
          'Los precios publicados en el sitio pueden actualizarse sin previo aviso para futuros pedidos, pero toda cotización confirmada con pago o anticipo conserva el precio acordado para el alcance contratado.',
      },
    ],
  },
  {
    numero: '04',
    id: 'revisiones-y-cambios',
    titulo: 'Revisiones de diseño y ajustes posteriores',
    parrafos: [
      `Antes de aprobar la publicación definitiva de tu invitación, tu pedido contempla: ${LEGAL_CONFIG.rondasCambios}. Estas revisiones cubren correcciones de texto, sustitución puntual de fotografías dentro del límite del paquete y ajustes de acento visual dentro del estilo elegido.`,
      'Una vez aprobada y publicada la invitación, si surge un cambio logístico real en tu evento —como actualización de horario, cambio de salón o templo, o ajuste menor de datos informativos—, lo actualizamos en el mismo enlace sin costo extra mientras la invitación continúe vigente, solicitándolo con al menos 24 horas hábiles de anticipación.',
      'Cambios integrales posteriores a la aprobación (como rehacer la invitación en otro tema visual distinto, reemplazar la galería completa ya procesada o activar módulos adicionales no contratados inicialmente) se cotizarán por separado.',
    ],
  },
  {
    numero: '05',
    id: 'cancelaciones-y-reembolsos',
    titulo: 'Cancelaciones, reembolsos y cambio de fecha',
    parrafos: [
      'Cada invitación se configura y optimiza de manera personalizada para el evento del cliente. Por ello, aplican las siguientes reglas claras de cancelación:',
    ],
    puntos: [
      {
        etiqueta: 'Política de cancelación y reembolso',
        texto: LEGAL_CONFIG.politicaCancelacion,
      },
      {
        etiqueta: 'Posposición del evento',
        texto:
          'Si tu celebración cambia de fecha antes de llevarse a cabo y el enlace continúa activo, actualizamos la nueva fecha y cuenta regresiva sin que tengas que pagar una invitación nueva, acordando únicamente una extensión de hospedaje si la nueva fecha difiere por más de seis meses respecto a la fecha original.',
      },
    ],
  },
  {
    numero: '06',
    id: 'vigencia',
    titulo: 'Vigencia del enlace y descarga de respaldos',
    parrafos: [
      `Tu invitación digital permanece activa en línea desde su entrega y hasta ${LEGAL_CONFIG.vigenciaDiasPostEvento} días naturales después de la fecha del evento. Cumplido ese periodo, el enlace se desactiva y los archivos operativos se depuran conforme a nuestro Aviso de Privacidad.`,
      `Si contrataste confirmación en línea (Google Sheets) o enlace a álbum fotográfico compartido, es responsabilidad del cliente descargar una copia final de su lista de asistencia y fotografías antes de que concluyan los ${LEGAL_CONFIG.vigenciaDiasPostEvento} días posteriores al evento. Si deseas extender la permanencia del enlace como recuerdo digital, puedes solicitarlo antes de su fecha de baja previo acuerdo.`,
    ],
  },
  {
    numero: '07',
    id: 'contenido-del-cliente',
    titulo: 'Fotografías, textos y música enviados por el cliente',
    parrafos: [
      `El cliente contratante es responsable de revisar y aprobar la ortografía final de nombres propios, cargos honoríficos (padres y padrinos), fechas, horarios y ubicaciones antes de difundir el enlace entre sus invitados.`,
      `Asimismo, el cliente declara contar con las autorizaciones, derechos o consentimiento de padres o tutores legales para publicar todas las fotografías (incluyendo imágenes de menores de edad), textos, logotipos y pistas de audio que nos solicite integrar, obligándose a sacar en paz y a salvo a ${LEGAL_CONFIG.nombreComercial} frente a cualquier reclamación de terceros relacionada con dicho material.`,
    ],
    notaDestacada:
      'Nota técnica sobre música en celulares: En paquetes con música de fondo, los navegadores móviles actuales (Safari en iPhone y Chrome en Android) bloquean por norma del sistema operativo cualquier audio automático hasta que el invitado interactúa con la pantalla (por ejemplo, al abrir el sobre de bienvenida o tocar el botón de reproducción). Este comportamiento es estándar en dispositivos móviles y garantiza una experiencia fluida.',
  },
  {
    numero: '08',
    id: 'plataformas-externas',
    titulo: 'Enlaces a plataformas de terceros y disponibilidad técnica',
    parrafos: [
      'Las invitaciones pueden integrar enlaces o funciones apoyadas en servicios externos ajenos a nuestro control directo, incluyendo Google Maps, Waze, tiendas departamentales y mesas de regalos (como Liverpool o Amazon), WhatsApp, Google Forms, Google Sheets, Google Drive, Google Photos, calendarios digitales y la infraestructura de hospedaje de Vercel.',
      `${LEGAL_CONFIG.nombreComercial} verifica que cada enlace entregado funcione correctamente al publicar la invitación, pero no asume responsabilidad por caídas temporales, cambios en políticas o modificaciones de interfaz de dichas plataformas externas. En cualquier escenario de falla técnica atribuible directamente a nuestro servicio, nuestra responsabilidad máxima total quedará limitada al importe efectivamente pagado por el cliente por el paquete contratado.`,
    ],
  },
  {
    numero: '09',
    id: 'pases-y-lluvia-sobres',
    titulo: 'Personalización de pases y verificación de Lluvia de sobres',
    parrafos: [
      'Cuando la invitación incluye Pase de Invitado con parámetros en el enlace (?pases= e ?invitado=), el anfitrión recibe las indicaciones para compartir cada enlace personalizado con sus invitados. Debido a que el acceso no exige registro ni contraseña para facilitar su apertura, el pase cumple una función visual y organizativa para el anfitrión, sin sustituir controles físicos de seguridad si un invitado reenvía o modifica su URL.',
    ],
    notaDestacada:
      'Revisión obligatoria de cuenta bancaria: Cuando el cliente solicite publicar datos bancarios o cuenta CLABE en la sección de Lluvia de sobres, es obligación exclusiva del cliente verificar dígito por dígito la exactitud de la CLABE, número de tarjeta, banco y nombre del beneficiario antes de aprobar la invitación. Casa Signato no procesa cobros ni transferencias de regalos de invitados y no es responsable por envíos dirigidos a datos aprobados con error por el cliente.',
  },
  {
    numero: '10',
    id: 'propiedad-intelectual',
    titulo: 'Propiedad intelectual y crédito editorial',
    parrafos: [
      'Las fotografías, nombres y textos particulares del evento pertenecen en todo momento al cliente y a sus respectivos titulares.',
      `El diseño editorial base, código, arquitectura modular, animaciones, composiciones tipográficas y ornamentos vectoriales son propiedad intelectual de ${LEGAL_CONFIG.nombreComercial}. Al contratar, el cliente recibe una licencia de uso personal, temporal y no exclusiva para compartir el enlace de su evento, quedando prohibida la reproducción, extracción de código, reventa o explotación comercial de las plantillas.`,
      `Todas las invitaciones incluyen al pie de página un sello y crédito discreto de "${LEGAL_CONFIG.nombreComercial}" con enlace a nuestro sitio principal.`,
    ],
  },
  {
    numero: '11',
    id: 'atencion-y-jurisdiccion',
    titulo: 'Atención a clientes, actualizaciones y legislación aplicable',
    parrafos: [
      `Para soporte, dudas sobre tu pedido o aclaraciones, puedes comunicarte al correo oficial ${LEGAL_CONFIG.correoContacto} o a través de nuestro canal oficial de atención publicado en el sitio web.`,
      `${LEGAL_CONFIG.nombreComercial} podrá actualizar estos Términos y Condiciones en ${LEGAL_CONFIG.sitioWebUrl}/terminos indicando su fecha de revisión; todo pedido ya contratado se regirá por las condiciones vigentes en la fecha de confirmación de su anticipo o pago.`,
      `Estos Términos y Condiciones se interpretan y cumplen conforme a las leyes aplicables en los Estados Unidos Mexicanos, incluyendo la Ley Federal de Protección al Consumidor ante la ${LEGAL_CONFIG.autoridadConsumo} y la legislación civil común aplicable.`,
    ],
  },
];

export const CLAUSULAS_FORMULARIOS: Record<ClausulaFormulario['id'], ClausulaFormulario> = {
  pedido: {
    id: 'pedido',
    titulo: 'Cláusula para Google Form de alta de pedido / cotización',
    usoRecomendado:
      'Colocar al final del formulario de cliente como pregunta obligatoria de casilla de verificación.',
    texto: `He leído y acepto el Aviso de Privacidad (${ENLACES_LEGALES_ABSOLUTOS.privacidad}) y los Términos y Condiciones (${ENLACES_LEGALES_ABSOLUTOS.terminos}) de ${LEGAL_CONFIG.nombreComercial}. Confirmo que cuento con autorización para publicar los nombres, fotografías (incluyendo, en su caso, imágenes de menores de edad de quienes ejerzo patria potestad o cuento con permiso de sus padres/tutores) y datos del evento que envío en este formulario, y me comprometo a revisar la ortografía final y, si aplica, mi cuenta CLABE antes de aprobar la publicación.`,
  },
  rsvp: {
    id: 'rsvp',
    titulo: 'Cláusula para Google Form de confirmación (RSVP — Paquete Diamante)',
    usoRecomendado:
      'Colocar en la descripción superior o al pie del formulario RSVP de invitados antes del botón Enviar.',
    texto: `Aviso de privacidad para invitados: Los datos que registres en este formulario (nombre, confirmación de asistencia, número de acompañantes y, en su caso, mensaje o preferencias alimenticias opcionales) se recaban únicamente para organizar la lista de asistencia de este evento y se comparten en vivo con los anfitriones. El formulario es operado tecnológicamente por ${LEGAL_CONFIG.nombreComercial} sin fines publicitarios ni venta de datos. Consulta el Aviso de Privacidad Integral en: ${ENLACES_LEGALES_ABSOLUTOS.privacidad}`,
  },
  whatsapp: {
    id: 'whatsapp',
    titulo: 'Mensaje corto de cierre de pedido por WhatsApp',
    usoRecomendado:
      'Enviar al cliente justo antes de compartir los datos SPEI para recibir el anticipo o pago.',
    texto: `Perfecto, con gusto apartamos y comenzamos tu invitación digital en ${LEGAL_CONFIG.nombreComercial}.\n\nResumen de tu pedido:\n- Paquete: [Plata $349 / Oro $499 / Diamante $749] MXN (pago único)\n- Esquema de pago: ${LEGAL_CONFIG.politicaPago}\n- Entrega estimada: ${LEGAL_CONFIG.tiempoEntregaHabiles} a partir de recibir tu comprobante y tu información + fotos completas\n- Revisiones incluidas: ${LEGAL_CONFIG.rondasCambios}\n- Vigencia en línea: hasta ${LEGAL_CONFIG.vigenciaDiasPostEvento} días después de tu evento\n\nAl enviarnos tu comprobante confirmas estar de acuerdo con nuestros Términos (${ENLACES_LEGALES_ABSOLUTOS.terminos}) y Aviso de Privacidad (${ENLACES_LEGALES_ABSOLUTOS.privacidad}).`,
  },
};

export const NOTA_LEGAL_INFORMATIVA =
  'Nota informativa: Este documento constituye una base operativa redactada para el modelo de servicio digital de Casa Signato conforme al marco vigente en México. A medida que la operación escale o incorpore nuevos esquemas comerciales, se recomienda su revisión periódica por un abogado especializado en derecho digital y protección de datos en México.';
