import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { theme } from "@stores/theme";
import useColors from "@utils/useColors";

export const colorFields = [
  ["health", "Vida"], ["armor", "Colete"], ["stamina", "Stamina"],
  ["hunger", "Fome"], ["thirst", "Sede"], ["oxygen", "Oxigênio"],
  ["stress", "Estresse"], ["luck", "Sorte"], ["dexterity", "Destreza"],
  ["repose", "Repouso"], ["icons", "Ícones"], ["fuel", "Combustível"],
  ["nitro", "Nitro"], ["rpm", "Conta-giros"], ["engine", "Motor"],
  ["pointer", "Ponteiro"], ["progress-background", "Fundo do progresso"],
  ["progress-circle", "Preenchimento do progresso"], ["progress-letter", "Texto do progresso"],
];
export const layoutBlocks = {
  compass: "Bússola", logo: "Logo", info: "Informações",
  voice: "Voz e rádio", wanted: "Procurado", rewards: "Recompensas", killfeed: "Killfeed",
  weapon: "Armamento", vehicle: "Velocímetro", status: "Status",
  location: "Localização", radio: "Rádio",
  progress: "Progresso", safezone: "Safezone", shortcuts: "Atalhos", radar: "Radar",
};
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
const validColor = value => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);
const clone = value => JSON.parse(JSON.stringify(value));

export const useCustomizationStore = defineStore("customization", () => {
  const storedColors = read("hud-colors", {});
  const colors = ref(Object.fromEntries(colorFields
    .filter(([key]) => validColor(storedColors?.[key]))
    .map(([key]) => [key, storedColors[key]])));
  const storedPositions = read("hud-layout", {});
  const positions = ref(Object.fromEntries(Object.keys(layoutBlocks)
    .filter(key => Number.isFinite(storedPositions?.[key]?.x) && Number.isFinite(storedPositions?.[key]?.y))
    .map(key => [key, { x: Math.max(0, Math.min(100, storedPositions[key].x)), y: Math.max(0, Math.min(100, storedPositions[key].y)) }])));
  const compass = ref(read("hud-compass-enabled", true) !== false);
  const storedPercentage = read("hud-percentage-enabled", null);
  const percentage = ref(typeof storedPercentage === "boolean" ? storedPercentage : null);
  const storedStatusOrientation = read("hud-status-orientation", "horizontal");
  const statusOrientation = ref(storedStatusOrientation === "vertical" ? "vertical" : "horizontal");
  const showPercentage = computed(() => percentage.value ?? theme.value.percentage);
  const editing = ref(false);
  const storageError = ref("");
  const defaults = ref({});
  const defaultIcons = ref(theme.value.iconColor);
  let snapshot = null;

  function captureTheme() {
    for (const [key] of colorFields) {
      const rgb = getComputedStyle(document.documentElement).getPropertyValue("--hud-" + key).trim();
      defaults.value[key] = rgb || "255 255 255";
    }
    defaultIcons.value = theme.value.iconColor;
    applyColors();
  }
  function applyColors() {
    for (const [key] of colorFields) {
      const rgb = colors.value[key] ? useColors.hexToRgb(colors.value[key]) : null;
      document.documentElement.style.setProperty("--hud-" + key, rgb ? `${rgb.r} ${rgb.g} ${rgb.b}` : defaults.value[key] || "255 255 255");
    }
    theme.value.iconColor = colors.value.icons || defaultIcons.value;
  }
  function persist(key, value) {
    storageError.value = save(key, value) ? "" : "Não foi possível salvar as preferências neste dispositivo.";
  }
  function colorHex(key) {
    if (colors.value[key]) return colors.value[key];
    const values = (defaults.value[key] || "255 255 255").split(/\s+/).map(Number);
    return "#" + values.slice(0, 3).map(v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0")).join("");
  }
  function setColor(key, value) {
    if (!colorFields.some(([field]) => field === key) || !validColor(value)) return;
    colors.value[key] = value;
    applyColors();
    persist("hud-colors", colors.value);
  }
  function resetColor(key) {
    delete colors.value[key];
    applyColors();
    persist("hud-colors", colors.value);
  }
  function toggleCompass() { compass.value = !compass.value; persist("hud-compass-enabled", compass.value); }
  function togglePercentage() { percentage.value = !showPercentage.value; persist("hud-percentage-enabled", percentage.value); }
  function toggleStatusOrientation() {
    statusOrientation.value = statusOrientation.value === "horizontal" ? "vertical" : "horizontal";
    persist("hud-status-orientation", statusOrientation.value);
  }
  function styleOf(key) {
    const point = positions.value[key];
    return point ? { left: point.x + "%", top: point.y + "%", right: "auto", bottom: "auto", transform: "none" } : {};
  }
  function begin() {
    snapshot = { positions: clone(positions.value), statusOrientation: statusOrientation.value };
    editing.value = true;
  }
  function finish(accepted) {
    if (!accepted && snapshot) {
      positions.value = snapshot.positions;
      statusOrientation.value = snapshot.statusOrientation;
      persist("hud-status-orientation", statusOrientation.value);
    }
    if (accepted) persist("hud-layout", positions.value);
    snapshot = null;
    editing.value = false;
  }
  function restorePosition(key) { delete positions.value[key]; if (!editing.value) persist("hud-layout", positions.value); }
  function restorePositions() { positions.value = {}; if (!editing.value) persist("hud-layout", positions.value); }
  function reset() {
    colors.value = {};
    applyColors();
    persist("hud-colors", {});
    restorePositions();
    compass.value = true;
    percentage.value = null;
    statusOrientation.value = "horizontal";
    persist("hud-compass-enabled", true);
    persist("hud-percentage-enabled", null);
    persist("hud-status-orientation", statusOrientation.value);
  }
  return { colors, positions, compass, showPercentage, statusOrientation, editing, storageError,
    captureTheme, colorHex, setColor, resetColor, toggleCompass, togglePercentage,
    toggleStatusOrientation, styleOf, begin, finish, restorePosition, restorePositions, reset };
});
