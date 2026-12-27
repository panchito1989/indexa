import { describe, expect, it } from "vitest";
import { buildAgenciaPageGraph } from "./agenciaSeoSchemas";

describe("datos estructurados de INDEXA", () => {
  it("no declaran calificaciones: no hay reseñas verificables que las respalden", () => {
    const graph = buildAgenciaPageGraph({
      name: "Prueba",
      serviceType: "Prueba",
      pagePath: "/prueba",
      description: "Prueba",
    });
    expect(JSON.stringify(graph)).not.toContain("aggregateRating");
  });
});
