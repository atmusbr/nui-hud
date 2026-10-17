import { defineStore } from "pinia";
import { ref, computed } from "vue";
import fetchNui from "@utils/fetchNui";
import useColors from "@utils/useColors";
const { hexToRgb } = useColors;
import { theme } from "@stores/theme";
import { useCustomizationStore } from "@stores/customization";

import InfoMode1 from "@components/Info/Mode1.vue";
import InfoMode2 from "@components/Info/Mode2.vue";
import InfoMode3 from "@components/Info/Mode3.vue";
import InfoMode4 from "@components/Info/Mode4.vue";
import InfoMode5 from "@components/Info/Mode5.vue";
import InfoMode6 from "@components/Info/Mode6.vue";
import InfoMode7 from "@components/Info/Mode7.vue";
import InfoMode8 from "@components/Info/Mode8.vue";
import InfoMode9 from "@components/Info/Mode9.vue";
import InfoMode10 from "@components/Info/Mode10.vue";
import LocationMode1 from "@components/Location/Mode1.vue";
import LocationMode2 from "@components/Location/Mode2.vue";
import VehicleMode1 from "@components/Vehicle/Mode1.vue";
import VehicleMode2 from "@components/Vehicle/Mode2.vue";
import VehicleMode3 from "@components/Vehicle/Mode3.vue";
import StatusMode1 from "@components/Status/Mode1.vue";
import StatusMode2 from "@components/Status/Mode2.vue";
import StatusMode3 from "@components/Status/Mode3.vue";
import StatusMode4 from "@components/Status/Mode4.vue";
import StatusMode5 from "@components/Status/Mode5.vue";
import StatusMode6 from "@components/Status/Mode6.vue";
import StatusMode7 from "@components/Status/Mode7.vue";
import StatusMode8 from "@components/Status/Mode8.vue";
import StatusMode9 from "@components/Status/Mode9.vue";
import StatusMode10 from "@components/Status/Mode10.vue";

export const useSettingsStore = defineStore("settings", () => {
  const custom = useCustomizationStore();
  const showPercentage = computed(() => custom.showPercentage);
  const display = ref(false);
  const map = ref(false);
  const voiceState = ref(false);
  const menu = ref({ display: false, option: "" });
  const domination = ref({ display: false, max: 0, list: {} });
  const video = ref({ display: false, code: "" });
  const request = ref({ display: false, title: "", message: "" });
  const modes = ref({ info: 1, icon: "fill", status: 1, vehicle: 1 });
  const experience = ref({ display: false, amount: 0 });
  const battlepass = ref({ display: false, amount: 0 });
  const hoverfy = ref({ display: false, title: "", key: "", legend: "" });
  const blood = ref(false);
  const shortcuts = ref({ display: false, items: [] });

  const icons = computed(() => {
    if (!theme.value.iconColor) return null;
    const rgb = hexToRgb(theme.value.iconColor);
    return rgb ? `${rgb.r} ${rgb.g} ${rgb.b}` : null;
  });

  const info = computed(() => {
    switch (modes.value.info) {
      case 1:
      default:
        return InfoMode1;
      case 2:
        return InfoMode2;
      case 3:
        return InfoMode3;
      case 4:
        return InfoMode4;
      case 5:
        return InfoMode5;
      case 6:
        return InfoMode6;
      case 7:
        return InfoMode7;
      case 8:
        return InfoMode8;
      case 9:
        return InfoMode9;
      case 10:
        return InfoMode10;
    }
  });

  const location = computed(() => {
    switch (modes.value.info) {
      case 1:
      default:
        return LocationMode1;
      case 2:
        return LocationMode2;
    }
  });

  const vehicle = computed(() => {
    switch (modes.value.vehicle) {
      case 1:
      default:
        return VehicleMode1;
      case 2:
        return VehicleMode2;
      case 3:
        return VehicleMode3;
    }
  });

  const status = computed(() => {
    switch (modes.value.status) {
      case 1:
      default:
        return StatusMode1;
      case 2:
        return StatusMode2;
      case 3:
        return StatusMode3;
      case 4:
        return StatusMode4;
      case 5:
        return StatusMode5;
      case 6:
        return StatusMode6;
      case 7:
        return StatusMode7;
      case 8:
        return StatusMode8;
      case 9:
        return StatusMode9;
      case 10:
        return StatusMode10;
    }
  });

  const closeMenu = () => {
    if (custom.editing) { custom.finish(false); return; }
    fetchNui("CloseMenu");
    menu.value.display = false;
    menu.value.option = "";
  };

  const requestResponse = async (accepted) => {
    await fetchNui(accepted ? "RequestSuccess" : "RequestFailure");
    request.value.display = false;
  };

  return {
    showPercentage,
    resetStyles: () => {
      modes.value = { info: 3, icon: "fill", status: 10, vehicle: 3, ...theme.value.modes };
      for (const [key, value] of Object.entries(modes.value)) {
        try { localStorage.setItem("hud-" + key + "-mode", String(value)); } catch {}
      }
    },
    display,
    map,
    voiceState,
    menu,
    domination,
    video,
    request,
    modes,
    experience,
    battlepass,
    blood,
    shortcuts,
    icons,
    info,
    location,
    vehicle,
    status,
    hoverfy,
    closeMenu,
    requestResponse
  };
});
