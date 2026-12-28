import type {
  ClienteInvitacion,
  ModulosInvitacion,
  PlanTipo,
} from '../types/invitacion';
import { esFechaValida } from './fechas';

export interface PlanInfo {
  id: PlanTipo;
  nombre: string;
  precioMXN: number;
  etiqueta: string;
  destacado: boolean;
  limiteFotos: number;
  descripcion: string;
  beneficios: string[];
}

export const PLANES_ORDEN: PlanTipo[] = ['plata', 'oro', 'diamante'];

export const PLANES_INFO: Record<PlanTipo, PlanInfo> = {
  plata: {
    id: 'plata',
    nombre: 'Plata',
    precioMXN: 349,
    etiqueta: 'Esencial',
    destacado: false,
    limiteFotos: 0,
    descripcion:
      'Para eventos íntimos.',
    beneficios: [
      'Enlace personalizado para celular',
      'Portada con 1 foto y frase',
      'Padres y padrinos',
      'Cuenta regresiva',
      'Ubicaciones en Google Maps',
      'Confirmación por WhatsApp',
    ],
  },
  oro: {
    id: 'oro',
    nombre: 'Oro',
    precioMXN: 499,
    etiqueta: 'Más vendido',
    destacado: true,
    limiteFotos: 6,
    descripcion:
      'El favorito para XV Años y bodas.',
    beneficios: [
      'Todo lo de Plata',
      'Música de fondo',
      'Galería de hasta 6 fotos',
      'Itinerario con horarios',
      'Código de vestimenta y colores',
      'Mesa de regalos y lluvia de sobres',
    ],
  },
  diamante: {
    id: 'diamante',
    nombre: 'Diamante',
    precioMXN: 749,
    etiqueta: 'Control VIP',
    destacado: false,
    limiteFotos: 12,
    descripcion:
      'Control total de invitados y logística.',
    beneficios: [
      'Todo lo de Oro',
      'Galería de hasta 12 fotos',
      'Pase digital con lugares asignados',
      'Confirmación en línea en vivo',
      'Agendar en Google y Apple Calendar',
      'Hoteles y álbum con código QR',
    ],
  },
};

export const PLANES_MODULOS_BASE: Record<PlanTipo, ModulosInvitacion> = {
  plata: {
    padresPadrinos: true,
    contador: true,
    ubicaciones: true,
    musica: false,
    galeria: false,
    itinerario: false,
    dressCode: false,
    mesaRegalos: false,
    rsvpWhatsapp: true,
    rsvpGoogleForm: false,
    paseBoletos: false,
    calendario: false,
    hoteles: false,
    albumQr: false,
  },
  oro: {
    padresPadrinos: true,
    contador: true,
    ubicaciones: true,
    musica: true,
    galeria: true,
    itinerario: true,
    dressCode: true,
    mesaRegalos: true,
    rsvpWhatsapp: true,
    rsvpGoogleForm: false,
    paseBoletos: false,
    calendario: false,
    hoteles: false,
    albumQr: false,
  },
  diamante: {
    padresPadrinos: true,
    contador: true,
    ubicaciones: true,
    musica: true,
    galeria: true,
    itinerario: true,
    dressCode: true,
    mesaRegalos: true,
    rsvpWhatsapp: true,
    rsvpGoogleForm: true,
    paseBoletos: true,
    calendario: true,
    hoteles: true,
    albumQr: true,
  },
};

export function obtenerLimiteGaleria(plan: PlanTipo): number {
  if (plan === 'diamante') return 12;
  return 6;
}

function tieneTexto(valor?: string): boolean {
  return typeof valor === 'string' && valor.trim().length > 0;
}

function tieneDatosModulo(cliente: ClienteInvitacion): ModulosInvitacion {
  const tienePadres = Boolean(
    cliente.padresPadrinos &&
      cliente.padresPadrinos.grupos.some((g) => g.nombres.length > 0),
  );
  const tieneFecha = esFechaValida(cliente.fechaISO);
  const tieneUbicaciones = Boolean(
    cliente.ubicaciones && cliente.ubicaciones.length > 0,
  );
  const tieneMusica = Boolean(
    cliente.musica &&
      tieneTexto(cliente.musica.titulo) &&
      (Boolean(cliente.musica.modoDemo) || tieneTexto(cliente.musica.audioUrl)),
  );
  const tieneGaleria = Boolean(cliente.galeria && cliente.galeria.length > 0);
  const tieneItinerario = Boolean(
    cliente.itinerario && cliente.itinerario.length > 0,
  );
  const tieneDressCode = Boolean(
    cliente.dressCode && tieneTexto(cliente.dressCode.etiqueta),
  );
  const tieneMesaRegalos = Boolean(
    cliente.mesaRegalos &&
      ((cliente.mesaRegalos.tiendas && cliente.mesaRegalos.tiendas.length > 0) ||
        Boolean(
          cliente.mesaRegalos.lluviaSobres &&
            tieneTexto(cliente.mesaRegalos.lluviaSobres.clabe),
        )),
  );
  const tieneRsvpWhatsapp = Boolean(
    cliente.rsvpWhatsapp && tieneTexto(cliente.rsvpWhatsapp.telefono),
  );
  const tieneRsvpGoogleForm = Boolean(
    cliente.rsvpGoogleForm && tieneTexto(cliente.rsvpGoogleForm.url),
  );
  const tienePaseBoletos = Boolean(
    cliente.paseBoletos && cliente.paseBoletos.pasesDefault > 0,
  );
  const tieneCalendario = Boolean(
    tieneFecha &&
      cliente.calendario &&
      tieneTexto(cliente.calendario.titulo),
  );
  const tieneHoteles = Boolean(cliente.hoteles && cliente.hoteles.length > 0);
  const tieneAlbumQr = Boolean(
    cliente.albumQr && tieneTexto(cliente.albumQr.url),
  );

  return {
    padresPadrinos: tienePadres,
    contador: tieneFecha,
    ubicaciones: tieneUbicaciones,
    musica: tieneMusica,
    galeria: tieneGaleria,
    itinerario: tieneItinerario,
    dressCode: tieneDressCode,
    mesaRegalos: tieneMesaRegalos,
    rsvpWhatsapp: tieneRsvpWhatsapp,
    rsvpGoogleForm: tieneRsvpGoogleForm,
    paseBoletos: tienePaseBoletos,
    calendario: tieneCalendario,
    hoteles: tieneHoteles,
    albumQr: tieneAlbumQr,
  };
}

export function resolverModulos(cliente: ClienteInvitacion): ModulosInvitacion {
  const base = PLANES_MODULOS_BASE[cliente.plan];
  const overrides = cliente.modulosOverride ?? {};
  const combinados: ModulosInvitacion = {
    ...base,
    ...overrides,
  };
  const datosValidos = tieneDatosModulo(cliente);

  return {
    padresPadrinos: combinados.padresPadrinos && datosValidos.padresPadrinos,
    contador: combinados.contador && datosValidos.contador,
    ubicaciones: combinados.ubicaciones && datosValidos.ubicaciones,
    musica: combinados.musica && datosValidos.musica,
    galeria: combinados.galeria && datosValidos.galeria,
    itinerario: combinados.itinerario && datosValidos.itinerario,
    dressCode: combinados.dressCode && datosValidos.dressCode,
    mesaRegalos: combinados.mesaRegalos && datosValidos.mesaRegalos,
    rsvpWhatsapp: combinados.rsvpWhatsapp && datosValidos.rsvpWhatsapp,
    rsvpGoogleForm: combinados.rsvpGoogleForm && datosValidos.rsvpGoogleForm,
    paseBoletos: combinados.paseBoletos && datosValidos.paseBoletos,
    calendario: combinados.calendario && datosValidos.calendario,
    hoteles: combinados.hoteles && datosValidos.hoteles,
    albumQr: combinados.albumQr && datosValidos.albumQr,
  };
}

export function contarModulosActivos(modulos: ModulosInvitacion): number {
  return Object.values(modulos).filter(Boolean).length;
}
