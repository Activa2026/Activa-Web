// Datos del negocio usados en todo el sitio. No agregar datos que no estén en CLAUDE.md.

export const SITE = {
  name: 'Activa Corredores',
  legalName: 'Activa Corredores SpA',
  url: 'https://activacorredores.cl',
  email: 'andres@activacorredores.cl',
  whatsappDisplay: '+56 9 9024 1794',
  whatsappNumber: '56990241794',
  instagram: 'activa_corredores',
  hours: 'Lunes a sábado, de 9:00 a 19:00 hrs.',
  comunas: ['La Florida', 'Macul', 'Peñalolén', 'La Reina'],
  // Pixel de Meta: conjunto de datos "Activa Corredores_2026" (Administrador de eventos)
  metaPixelId: '1195922356025615',
} as const;

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsappNumber}`;
export const INSTAGRAM_URL = `https://instagram.com/${SITE.instagram}`;

// Acceso del equipo a la intranet (aplicación aparte, en su propio subdominio).
export const INTRANET_URL = 'https://intranet.activacorredores.cl';
// Portal de postulación en línea para arrendatarios (sistema de screening)
export const POSTULA_URL = 'https://postula.activacorredores.cl';

export function whatsappWithText(text: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

// Mensajes iniciales por origen: permiten saber de dónde llega cada WhatsApp (medición mensual).
// Guías y propiedades usan su propio texto; Instagram usa la página /ig.
export const WHATSAPP_WEB_URL = whatsappWithText('Hola, vengo del sitio web de Activa Corredores y quiero hacer una consulta.');
export const WHATSAPP_IG_URL = whatsappWithText('Hola, los vi en Instagram y quiero hacer una consulta.');

// El enlace a "Propiedades" se calcula en lib/propiedades.ts (enlacePropiedades).

// Destino del formulario. Por defecto, public/api/lead.php (correo + registro en Hostinger).
// Para el agente futuro (n8n), definir PUBLIC_LEADS_ENDPOINT con la URL del webhook.
// Si el envío falla, el formulario ofrece continuar por WhatsApp.
export const LEADS_ENDPOINT = import.meta.env.PUBLIC_LEADS_ENDPOINT || '/api/lead.php';

export const NAV = [
  { href: '/sistema', label: 'Ruta Activa' },
  { href: '/vender', label: 'Vender' },
  { href: '/arrendar', label: 'Arrendar' },
  { href: '/administracion', label: 'Administración' },
] as const;
// "Nosotros" (/#nosotros) va en el pie de página: el menú no tiene espacio para más enlaces.
