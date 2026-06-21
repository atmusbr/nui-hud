/**
 * Realiza uma chamada NUI para o resource do FiveM via fetch nativo.
 * @param {string} method
 * @param {object} [data]
 * @param {string} [resource]
 * @returns {Promise<any>}
 */
export default async function fetchNui(method, data, resource) {
  const resourceName =
    resource ??
    (typeof GetParentResourceName === "function"
      ? GetParentResourceName()
      : "nui-fallback");

  const response = await fetch(`https://${resourceName}/${String(method)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data ?? {}),
  });

  if (!response.ok) {
    throw new Error(`HTTP error on ${String(method)}: ${response.status}`);
  }

  return await response.json();
}
