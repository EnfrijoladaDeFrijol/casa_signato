export type RedSocialId =
  | 'correo'
  | 'instagram'
  | 'tiktok'
  | 'facebook'
  | 'pinterest'
  | 'youtube'
  | 'x'
  | 'threads'
  | 'linkedin'
  | 'whatsapp'
  | 'enlace';

export interface RedSocialMarca {
  id: RedSocialId;
  nombre: string;
  url: string;
}

export interface RedSocialAdicional {
  url: string;
  nombre?: string;
  id?: RedSocialId;
}

export const MARCA = {
  nombre: 'Casa Signato',
  email: 'casasignato@gmail.com',
  whatsappNumero: '',
  // Redes sociales: pega el enlace completo en cualquiera para mostrar su ícono automáticamente
  instagramUrl: 'https://www.instagram.com/casasignato/',
  tiktokUrl: '',
  facebookUrl: '',
  pinterestUrl: '',
  youtubeUrl: '',
  xUrl: '',
  threadsUrl: '',
  redesAdicionales: [] as readonly RedSocialAdicional[],
  ubicacion: 'México',
  tiempoEntrega: '24 a 72 horas',
} as const;

export function esWhatsappActivo(): boolean {
  return MARCA.whatsappNumero.replace(/\D/g, '').length >= 10;
}

export function obtenerMensajeCotizacion(paquete?: string): string {
  if (paquete) {
    return `Hola Casa Signato, me gustaría cotizar una invitación digital con el paquete ${paquete}. Mi evento es: [XV Años / Boda / Bautizo / Cumpleaños] y la fecha aproximada es: [Fecha].`;
  }

  return 'Hola Casa Signato, me gustaría cotizar una invitación digital para mi evento. Tipo de evento: [XV Años / Boda / Bautizo / Cumpleaños], fecha aproximada: [Fecha].';
}

export function obtenerEnlaceCotizacion(paquete?: string): string {
  const mensaje = obtenerMensajeCotizacion(paquete);
  const numeroLimpio = MARCA.whatsappNumero.replace(/\D/g, '');

  if (numeroLimpio.length >= 10) {
    return `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
  }

  const asunto = paquete
    ? `Cotización Casa Signato — Paquete ${paquete}`
    : 'Cotización de invitación digital — Casa Signato';

  return `mailto:${MARCA.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
}

export function obtenerEnlaceExtras(): string {
  const mensaje =
    'Hola Casa Signato, me gustaría cotizar una invitación digital y sumar extras sueltos. Mi evento es: [XV Años / Boda / Bautizo / Cumpleaños] y me interesa agregar: [Música / Pase con boletos / Galería / Confirmación en vivo / Mesa de regalos].';
  const numeroLimpio = MARCA.whatsappNumero.replace(/\D/g, '');

  if (numeroLimpio.length >= 10) {
    return `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
  }

  const asunto = 'Cotización con módulos adicionales — Casa Signato';
  return `mailto:${MARCA.email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(mensaje)}`;
}

export function obtenerEtiquetaCtaCotizar(paquete?: string): string {
  if (paquete) {
    return esWhatsappActivo()
      ? `Cotizar ${paquete}`
      : `Elegir ${paquete}`;
  }

  return esWhatsappActivo() ? 'Cotizar por WhatsApp' : 'Cotizar mi evento';
}

const REDES_POR_DOMINIO: ReadonlyArray<{
  patron: RegExp;
  id: RedSocialId;
  nombre: string;
}> = [
  { patron: /(^|\.)(instagram\.com|instagr\.am)$/i, id: 'instagram', nombre: 'Instagram' },
  { patron: /(^|\.)tiktok\.com$/i, id: 'tiktok', nombre: 'TikTok' },
  { patron: /(^|\.)(facebook\.com|fb\.com|fb\.me)$/i, id: 'facebook', nombre: 'Facebook' },
  { patron: /(^|\.)(pinterest\.[a-z.]+|pin\.it)$/i, id: 'pinterest', nombre: 'Pinterest' },
  { patron: /(^|\.)(youtube\.com|youtu\.be)$/i, id: 'youtube', nombre: 'YouTube' },
  { patron: /(^|\.)(x\.com|twitter\.com)$/i, id: 'x', nombre: 'X' },
  { patron: /(^|\.)(threads\.net|threads\.com)$/i, id: 'threads', nombre: 'Threads' },
  { patron: /(^|\.)linkedin\.com$/i, id: 'linkedin', nombre: 'LinkedIn' },
  { patron: /(^|\.)(whatsapp\.com|wa\.me)$/i, id: 'whatsapp', nombre: 'WhatsApp' },
];

function normalizarUrlRed(valor: string): string {
  const limpia = valor.trim();
  if (!limpia) return '';
  return /^https?:\/\//i.test(limpia) ? limpia : `https://${limpia}`;
}

function capitalizarEtiqueta(texto: string): string {
  if (!texto) return 'Red social';
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function resolverMetadatosRed(
  urlNormalizada: string,
  opciones?: { id?: RedSocialId; nombre?: string; clave?: string },
): RedSocialMarca {
  try {
    const host = new URL(urlNormalizada).hostname.replace(/^www\./i, '');
    const coincidencia = REDES_POR_DOMINIO.find(({ patron }) => patron.test(host));

    if (coincidencia) {
      return {
        id: opciones?.id ?? coincidencia.id,
        nombre: opciones?.nombre ?? coincidencia.nombre,
        url: urlNormalizada,
      };
    }

    const dominioBase = host.split('.')[0] ?? '';
    return {
      id: opciones?.id ?? 'enlace',
      nombre: opciones?.nombre ?? capitalizarEtiqueta(opciones?.clave ?? dominioBase),
      url: urlNormalizada,
    };
  } catch {
    return {
      id: opciones?.id ?? 'enlace',
      nombre: opciones?.nombre ?? capitalizarEtiqueta(opciones?.clave ?? ''),
      url: urlNormalizada,
    };
  }
}

export function obtenerRedesActivas(): RedSocialMarca[] {
  const base: ReadonlyArray<{ id: RedSocialId; nombre: string; raw: string; clave: string }> = [
    { id: 'instagram', nombre: 'Instagram', raw: MARCA.instagramUrl, clave: 'instagramUrl' },
    { id: 'tiktok', nombre: 'TikTok', raw: MARCA.tiktokUrl, clave: 'tiktokUrl' },
    { id: 'facebook', nombre: 'Facebook', raw: MARCA.facebookUrl, clave: 'facebookUrl' },
    { id: 'pinterest', nombre: 'Pinterest', raw: MARCA.pinterestUrl, clave: 'pinterestUrl' },
    { id: 'youtube', nombre: 'YouTube', raw: MARCA.youtubeUrl, clave: 'youtubeUrl' },
    { id: 'x', nombre: 'X', raw: MARCA.xUrl, clave: 'xUrl' },
    { id: 'threads', nombre: 'Threads', raw: MARCA.threadsUrl, clave: 'threadsUrl' },
  ];

  const clavesConocidas = new Set(base.map((item) => item.clave));
  const resultado: RedSocialMarca[] = [];
  const urlsVistas = new Set<string>();

  const registrar = (red: RedSocialMarca) => {
    const llave = red.url.toLowerCase();
    if (urlsVistas.has(llave)) return;
    urlsVistas.add(llave);
    resultado.push(red);
  };

  for (const item of base) {
    const url = normalizarUrlRed(item.raw);
    if (!url) continue;
    registrar({ id: item.id, nombre: item.nombre, url });
  }

  // Detecta automáticamente cualquier nueva propiedad *Url que se agregue en MARCA
  for (const [clave, valor] of Object.entries(MARCA)) {
    if (clavesConocidas.has(clave) || !clave.endsWith('Url') || typeof valor !== 'string') {
      continue;
    }
    const url = normalizarUrlRed(valor);
    if (!url) continue;
    const nombreClave = clave.slice(0, -3);
    registrar(resolverMetadatosRed(url, { clave: nombreClave }));
  }

  for (const extra of MARCA.redesAdicionales) {
    const url = normalizarUrlRed(extra.url);
    if (!url) continue;
    registrar(resolverMetadatosRed(url, { id: extra.id, nombre: extra.nombre }));
  }

  return resultado;
}
