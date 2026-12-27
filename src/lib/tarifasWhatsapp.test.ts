import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { costoMensualMXN } from "./tarifasWhatsapp";

const ROOT = path.resolve(__dirname, "..", "..");

describe("tarifas de WhatsApp para México", () => {
  it("no cobra los primeros 1,000 mensajes de servicio", () => {
    expect(costoMensualMXN({ servicio: 1000 })).toBe(0);
    expect(costoMensualMXN({ servicio: 5000 })).toBe(626);
  });

  it("suma utilidad y marketing por mensaje", () => {
    expect(costoMensualMXN({ servicio: 500, utilidad: 230, marketing: 200 })).toBe(182);
  });

  it("la guía no vuelve al modelo de cobro por conversación", () => {
    const guia = readFileSync(
      path.join(ROOT, "src/app/guia/whatsapp-business-api-precio-mexico/page.tsx"),
      "utf8",
    );
    for (const viejo of ["0.0822", "0.0344", "0.0044", "costo por conversación", "Por conversación<"]) {
      expect(guia).not.toContain(viejo);
    }
  });
});
