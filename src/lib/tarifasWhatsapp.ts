/**
 * Tarifas de WhatsApp Business Platform para México — fuente única de la guía
 * `/guia/whatsapp-business-api-precio-mexico`.
 *
 * Meta cobra por mensaje entregado desde el 2025-07-01 (ya no por conversación
 * de 24 h) y sólo cambia tarifas el primer día de cada trimestre. Al revisar:
 * actualiza las cifras, `vigenteDesde` y `verificado` juntos.
 *
 * Reglas de cobro: documentación de Meta (`FUENTE_META`). Importes de México:
 * contrastados entre varias publicaciones que reproducen la tarifa de octubre
 * de 2026; la tarifa oficial se descarga desde `FUENTE_META`.
 */
export const FUENTE_META = "https://developers.facebook.com/docs/whatsapp/pricing";

export const TARIFAS_WHATSAPP_MX = {
  vigenteDesde: "2026-10-01",
  verificado: "2026-12-27",
  /** Mensajes de servicio gratis al mes por número de teléfono. */
  servicioGratisMes: 1000,
  marketing: { usd: 0.0397, mxn: 0.7298 },
  utilidad: { usd: 0.0085, mxn: 0.1565 },
  autenticacion: { usd: 0.0085, mxn: 0.1565 },
  servicio: { usd: 0.0085, mxn: 0.1565 },
} as const;

export interface VolumenMensual {
  servicio?: number;
  utilidad?: number;
  marketing?: number;
}

/** Costo de Meta en MXN al mes para un volumen dado, redondeado al peso. */
export function costoMensualMXN({ servicio = 0, utilidad = 0, marketing = 0 }: VolumenMensual): number {
  const t = TARIFAS_WHATSAPP_MX;
  const servicioCobrado = Math.max(0, servicio - t.servicioGratisMes);
  return Math.round(
    servicioCobrado * t.servicio.mxn + utilidad * t.utilidad.mxn + marketing * t.marketing.mxn,
  );
}
