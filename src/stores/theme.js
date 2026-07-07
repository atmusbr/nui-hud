import { ref } from "vue";

/**
 * Estado reativo de tema/config visual do HUD. Preenchido por `registerTheme`
 * (cores via CSS vars + variáveis: grayscale, groups, modes, percentage,
 * iconColor, logo).
 */
export const theme = ref({
  grayscale: false,
  groups: {},
  levels: [],
  modes: { info: 3, icon: "fill", status: 10, vehicle: 3 },
  percentage: true,
  iconColor: null,
  logo: { image: "logo.webp", size: 75 },
  alwaysWanted: false,
});
