<script setup>
import { useHudPreview } from "@composables/useHudPreview";
import { useSettingsStore } from "@stores/settings";
import { useCustomizationStore } from "@stores/customization";
import HealthFill from "@icons/HealthFill.vue";
import HealthLine from "@icons/HealthLine.vue";
import ArmorFill from "@icons/ArmorFill.vue";
import ArmorLine from "@icons/ArmorLine.vue";
import HungerFill from "@icons/HungerFill.vue";
import HungerLine from "@icons/HungerLine.vue";
import ThirstFill from "@icons/ThirstFill.vue";
import ThirstLine from "@icons/ThirstLine.vue";
import OxygenFill from "@icons/OxygenFill.vue";
import OxygenLine from "@icons/OxygenLine.vue";
import StressFill from "@icons/StressFill.vue";
import StressLine from "@icons/StressLine.vue";
import LuckFill from "@icons/LuckFill.vue";
import LuckLine from "@icons/LuckLine.vue";
import DexterityFill from "@icons/DexterityFill.vue";
import DexterityLine from "@icons/DexterityLine.vue";
import ReposeFill from "@icons/ReposeFill.vue";
import ReposeLine from "@icons/ReposeLine.vue";
import Stamina from "@icons/Stamina.vue";

const { info } = useHudPreview();
const settings = useSettingsStore();
const custom = useCustomizationStore();

const icons = {
  Health: { fill: HealthFill, line: HealthLine },
  Armor: { fill: ArmorFill, line: ArmorLine },
  Hunger: { fill: HungerFill, line: HungerLine },
  Thirst: { fill: ThirstFill, line: ThirstLine },
  Oxygen: { fill: OxygenFill, line: OxygenLine },
  Stress: { fill: StressFill, line: StressLine },
  Luck: { fill: LuckFill, line: LuckLine },
  Dexterity: { fill: DexterityFill, line: DexterityLine },
  Repose: { fill: ReposeFill, line: ReposeLine },
  Stamina: { fill: Stamina, line: Stamina },
};

const icon = (name) =>
  icons[name][
    ["fill", "line"].includes(settings.modes.icon)
      ? settings.modes.icon
      : "fill"
  ];
</script>

<template>
  <div class="flex items-center gap-3.5" :class="custom.statusOrientation === 'vertical' ? 'flex-col' : 'flex-row'">
    <component
      v-if="info.stamina < 100"
      :is="settings.status"
      :icon="icon('Stamina')"
      color="stamina"
      :percentage="info.stamina"
    />
    <component
      :is="settings.status"
      :icon="icon('Health')"
      color="health"
      :percentage="info.health"
    />
    <component
      v-if="info.armor > 0"
      :is="settings.status"
      :icon="icon('Armor')"
      color="armor"
      :percentage="info.armor"
    />
    <component
      :is="settings.status"
      :icon="icon('Hunger')"
      color="hunger"
      :percentage="info.hunger"
    />
    <component
      :is="settings.status"
      :icon="icon('Thirst')"
      color="thirst"
      :percentage="info.thirst"
    />
    <component
      v-if="info.oxygen.display"
      :is="settings.status"
      :icon="icon('Oxygen')"
      color="oxygen"
      :percentage="info.oxygen.value"
    />
    <component
      v-if="info.stress > 0"
      :is="settings.status"
      :icon="icon('Stress')"
      color="stress"
      :percentage="info.stress"
    />
    <component
      v-if="info.luckPercentage > 0"
      :is="settings.status"
      :icon="icon('Luck')"
      color="luck"
      :percentage="info.luckPercentage"
    />
    <component
      v-if="info.dexterityPercentage > 0"
      :is="settings.status"
      :icon="icon('Dexterity')"
      color="dexterity"
      :percentage="info.dexterityPercentage"
    />
    <component
      v-if="info.reposePercentage > 0"
      :is="settings.status"
      :icon="icon('Repose')"
      color="repose"
      :percentage="info.reposePercentage"
    />
  </div>
</template>
