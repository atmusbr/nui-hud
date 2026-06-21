<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import ChevronLeft from "@icons/ChevronLeft.vue";
import HealthFill from "@icons/HealthFill.vue";
import HealthLine from "@icons/HealthLine.vue";
import ArmorFill from "@icons/ArmorFill.vue";
import ArmorLine from "@icons/ArmorLine.vue";
import HungerFill from "@icons/HungerFill.vue";
import HungerLine from "@icons/HungerLine.vue";
import ThirstFill from "@icons/ThirstFill.vue";
import ThirstLine from "@icons/ThirstLine.vue";
import StressFill from "@icons/StressFill.vue";
import StressLine from "@icons/StressLine.vue";
import LuckFill from "@icons/LuckFill.vue";
import LuckLine from "@icons/LuckLine.vue";
import DexterityFill from "@icons/DexterityFill.vue";
import DexterityLine from "@icons/DexterityLine.vue";
import ReposeFill from "@icons/ReposeFill.vue";
import ReposeLine from "@icons/ReposeLine.vue";

const settings = useSettingsStore();

const styles = ["fill", "line"];

const iconMap = {
  Health: { fill: HealthFill, line: HealthLine },
  Armor: { fill: ArmorFill, line: ArmorLine },
  Hunger: { fill: HungerFill, line: HungerLine },
  Thirst: { fill: ThirstFill, line: ThirstLine },
  Stress: { fill: StressFill, line: StressLine },
  Luck: { fill: LuckFill, line: LuckLine },
  Dexterity: { fill: DexterityFill, line: DexterityLine },
  Repose: { fill: ReposeFill, line: ReposeLine },
};

const select = (style) => {
  if (settings.modes.icon !== style) {
    localStorage.setItem("hud-icon-mode", style);
    settings.modes.icon = style;
  }
};
</script>

<template>
  <div
    :class="[
      'size-full overflow-hidden overflow-y-auto space-y-4',
      theme.grayscale ? 'scrollbar-custom-grayscale' : 'scrollbar-custom',
    ]"
  >
    <div class="flex items-center gap-4">
      <button
        class="size-8 text-white/50 hover:text-white transition-colors"
        @click="settings.menu.option = ''"
      >
        <ChevronLeft class="size-7" />
      </button>
      <div>
        <h2 class="text-2xl font-bold">Tipo de ícones</h2>
        <p class="text-white/50">Selecione o estilo dos ícones</p>
      </div>
    </div>
    <div
      v-for="(style, index) in styles"
      :key="index"
      :class="[
        'mt-2 rounded-md py-4 px-8 border transition-colors flex items-center justify-between gap-4',
        settings.modes.icon == style
          ? 'border-main bg-main/10'
          : 'border-white/15 hover:bg-white/5 hover:border-white/30 cursor-pointer',
      ]"
      @click="select(style)"
    >
      <div>
        <h3 class="text-xl font-bold">Estilo {{ index + 1 }}</h3>
        <p class="text-white/50">Clique para selecionar esse estilo</p>
      </div>
      <div class="flex items-center gap-6">
        <component :is="iconMap.Health[style]" class="size-7" />
        <component :is="iconMap.Armor[style]" class="size-7" />
        <component :is="iconMap.Hunger[style]" class="size-7" />
        <component :is="iconMap.Thirst[style]" class="size-7" />
        <component :is="iconMap.Stress[style]" class="size-7" />
        <component :is="iconMap.Luck[style]" class="size-7" />
        <component :is="iconMap.Dexterity[style]" class="size-7" />
        <component :is="iconMap.Repose[style]" class="size-7" />
      </div>
    </div>
  </div>
</template>
