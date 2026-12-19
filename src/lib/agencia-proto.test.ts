import assert from "node:assert/strict";
import { test } from "node:test";
import { CAPITULOS, OBRAS, PLANES, PUERTAS, obra } from "./agencia-proto";

test("cada pieza que nombran los prototipos existe y tiene captura", () => {
  const ids = [...PUERTAS.flatMap((p) => p.obras), ...CAPITULOS.flatMap((c) => c.obras), "samer", "mistica", "rei-fm"];
  for (const id of ids) assert.ok(obra(id).images.length > 0, id);
});

test("ni Cuadra (no está en uso) ni Vocero (es de Kevin) salen en la web de agencia", () => {
  for (const o of OBRAS) assert.ok(!["cuadra", "vocero-crm"].includes(o.id), o.id);
});

test("los planes son los de la escalera aprobada", () => {
  assert.deepEqual(
    PLANES.map((p) => p.precio),
    [49, 99, 199],
  );
});
