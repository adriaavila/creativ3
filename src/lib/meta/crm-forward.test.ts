import assert from "node:assert/strict";
import { test } from "node:test";
import { CRM_META_PATHS, forwardSignedRequestToCrm } from "./crm-forward";

test("pasa el signed_request tal cual al CRM, como formulario", async () => {
  let seen: { url: string; init?: RequestInit } | undefined;
  const fake = (async (url: string, init?: RequestInit) => {
    seen = { url, init };
    return new Response("{}", { status: 200 });
  }) as unknown as typeof fetch;
  const r = await forwardSignedRequestToCrm(CRM_META_PATHS.eliminarDatos, "sig.payload", fake);
  assert.deepEqual(r, { ok: true, status: 200 });
  assert.equal(seen?.url, "https://whatsapp.allok.fun/api/meta/eliminar-datos");
  assert.equal(String(seen?.init?.body), "signed_request=sig.payload");
});

test("un CRM caído no lanza", async () => {
  const roto = (async () => { throw new Error("down"); }) as unknown as typeof fetch;
  assert.deepEqual(await forwardSignedRequestToCrm(CRM_META_PATHS.desautorizar, "x", roto), { ok: false, status: 0 });
});
