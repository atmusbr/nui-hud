import { computed } from "vue";
import { useCustomizationStore } from "@stores/customization";
import { useInfoStore } from "@stores/info";
import { useSettingsStore } from "@stores/settings";
import { useVehicleStore } from "@stores/vehicle";
import { useProgressStore } from "@stores/progress";
import { toasts } from "@stores/notifications";

// Presentation-only samples. Live stores and NUI events are never overwritten.
const sampleInfo = {
  health: 85, armor: 60, stamina: 45, hunger: 75, thirst: 50,
  oxygen: { display: true, value: 80 }, stress: 25,
  luckPercentage: 60, dexterityPercentage: 70, reposePercentage: 40,
  voice: { distance: "NORMAL", isTalking: false }, radio: "190",
  radioList: [{ Source: "preview-1", Name: "Oficial Silva" }, { Source: "preview-2", Name: "Oficial Souza" }],
  clock: [14, 25], id: 1234, players: 64, gemstone: 5,
  wantedLevel: 3, safezone: true,
  weapon: { display: true, name: "Pistola", image: "WEAPON_PISTOL", ammo: { current: 12, clip: 12, stored: 120 } },
  location: { top: "Del Perro Freeway", bottom: "Los Santos" },
};
const sampleVehicle = { display: true, speed: 55, rpm: 0.45, gear: 3, fuel: 65, nitro: 1200, engine: 850, doors: true, seatbelt: true };
const sampleProgress = { display: true, percentage: 55, description: "Usando bandagem", image: "bandage" };
const sampleShortcuts = { display: true, items: [{ Letter: "K", Text: "Celular" }, { Letter: "G", Text: "Grupos" }, { Letter: "F5", Text: "Animações" }] };
const sampleToasts = [{ id: "preview-kill", killer: "Jogador 01", victim: "Jogador 02" }];

export const previewRadar = [
  { Plate: "ABC1D23", Model: "Sultan", Speed: 112, Class: "Esportivo", Owner: "João Silva" },
  { Plate: "XYZ9K88", Model: "Blista", Speed: 54, Class: "Compacto", Owner: false },
];

export function useHudPreview() {
  const custom = useCustomizationStore();
  const liveInfo = useInfoStore();
  const settings = useSettingsStore();
  const liveVehicle = useVehicleStore();
  const liveProgress = useProgressStore();
  return {
    info: computed(() => custom.editing ? sampleInfo : liveInfo),
    vehicle: computed(() => custom.editing ? sampleVehicle : liveVehicle),
    progress: computed(() => custom.editing ? sampleProgress : liveProgress),
    shortcuts: computed(() => custom.editing ? sampleShortcuts : settings.shortcuts),
    experience: computed(() => custom.editing ? { display: true, amount: 250 } : settings.experience),
    battlepass: computed(() => custom.editing ? { display: true, amount: 1 } : settings.battlepass),
    killfeed: computed(() => custom.editing ? sampleToasts : toasts),
  };
}
