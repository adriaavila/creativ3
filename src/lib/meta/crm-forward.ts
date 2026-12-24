import { CRM_APP_URL } from "@/lib/crm-app";

/**
 * Meta acepta un solo callback de desautorizar y uno de borrar datos por app,
 * y la app «allok» los apunta aquí. Quien conectó su WhatsApp desde el CRM
 * tiene sus datos allá, así que el mismo `signed_request` (firmado con el
 * mismo secreto de la app) se le pasa tal cual al CRM, que lo verifica solo.
 * Nunca lanza: un CRM caído no le cambia la respuesta a Meta.
 */
export const CRM_META_PATHS = {
  desautorizar: "/api/meta/desautorizar",
  eliminarDatos: "/api/meta/eliminar-datos",
} as const;

export async function forwardSignedRequestToCrm(
  path: (typeof CRM_META_PATHS)[keyof typeof CRM_META_PATHS],
  signedRequest: string,
  fetchImpl: typeof fetch = fetch,
): Promise<{ ok: boolean; status: number }> {
  try {
    const response = await fetchImpl(`${CRM_APP_URL}${path}`, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ signed_request: signedRequest }).toString(),
      signal: AbortSignal.timeout(8000),
    });
    return { ok: response.ok, status: response.status };
  } catch {
    return { ok: false, status: 0 };
  }
}
