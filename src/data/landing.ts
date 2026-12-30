export type IconoPaso = 'estilo' | 'datos' | 'enlace';

export interface PasoProceso {
  numero: string;
  titulo: string;
  descripcion: string;
  icono: IconoPaso;
  destacado?: boolean;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export const PASOS_PROCESO: PasoProceso[] = [
  {
    numero: '01',
    titulo: 'Elige tu estilo',
    descripcion: 'Escoge tu diseño y paquete.',
    icono: 'estilo',
  },
  {
    numero: '02',
    titulo: 'Envía tus datos',
    descripcion: 'Mándanos fotos, horarios, ubicación y detalles.',
    icono: 'datos',
  },
  {
    numero: '03',
    titulo: 'Comparte tu enlace',
    descripcion: 'Recíbela en 24–72 hrs, lista para compartir.',
    icono: 'enlace',
    destacado: true,
  },
];

export const PREGUNTAS_FRECUENTES: PreguntaFrecuente[] = [
  {
    pregunta: '¿Cuántas personas pueden abrir mi invitación?',
    respuesta:
      'Ilimitadas. Compártela por WhatsApp, mensaje o correo sin costo extra.',
  },
  {
    pregunta: '¿En cuánto tiempo la entregan?',
    respuesta:
      'De 24 a 72 horas hábiles tras recibir tus textos y fotos.',
  },
  {
    pregunta: '¿Puedo sumar funciones de otro paquete?',
    respuesta:
      'Sí. Puedes agregar música, boletos o formulario a Plata u Oro con un cargo individual por módulo, sin subir de paquete.',
  },
  {
    pregunta: '¿Cómo confirman asistencia?',
    respuesta:
      'Por WhatsApp en Plata y Oro. En Diamante, con formulario conectado a tu lista en vivo.',
  },
  {
    pregunta: '¿Qué pasa si cambia un horario o lugar?',
    respuesta:
      'Lo actualizamos en el mismo enlace, sin reenviar nada.',
  },
  {
    pregunta: '¿Cuánto dura activa y cómo se paga?',
    respuesta:
      'Pago único por transferencia en México. Activa hasta 30 días después del evento.',
  },
];
