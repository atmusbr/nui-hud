/**
 * `true` quando rodando num navegador comum (fora do CEF do FiveM).
 * @returns {boolean}
 */
export default function isBrowser() {
  return typeof window !== "undefined" && !("invokeNative" in window);
}
