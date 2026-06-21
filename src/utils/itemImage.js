/**
 * Caminho da imagem (webp) de um item, servida pelo CDN da Hype.
 * @param {string|number} index
 * @returns {string}
 */
export default function itemImage(index) {
  return `https://cdn.hyperoleplay.com/nn/inventory/images/${index}.webp`;
}
