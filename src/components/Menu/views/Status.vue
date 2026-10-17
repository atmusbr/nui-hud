<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import ChevronLeft from "@icons/ChevronLeft.vue";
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

const modeComponents = [
  { style: 1, component: StatusMode1 },
  { style: 2, component: StatusMode2 },
  { style: 3, component: StatusMode3 },
  { style: 4, component: StatusMode4 },
  { style: 5, component: StatusMode5 },
  { style: 6, component: StatusMode6 },
  { style: 7, component: StatusMode7 },
  { style: 8, component: StatusMode8 },
  { style: 9, component: StatusMode9 },
  { style: 10, component: StatusMode10 },
];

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

const icon = (name) =>
  iconMap[name][
    ["fill", "line"].includes(settings.modes.icon)
      ? settings.modes.icon
      : "fill"
  ];

const select = (style) => {
  if (settings.modes.status !== style) {
    localStorage.setItem("hud-status-mode", style.toString());
    settings.modes.status = style;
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
    <div class="flex items-center gap-3 border-b border-white/10 pb-3">
      <button
        class="flex size-7 shrink-0 items-center justify-center rounded-md text-white/40 transition-colors hover:bg-white/5 hover:text-white"
        @click="settings.menu.option = ''"
      >
        <ChevronLeft class="size-6" />
      </button>
      <div class="min-w-0">
        <h2 class="text-xl font-semibold leading-tight tracking-tight">Status</h2>
        <p class="mt-0.5 text-sm text-white/45">Selecione o estilo do status</p>
      </div>
    </div>
    <div
      v-for="mode in modeComponents"
      :key="mode.style"
      role="button"
      tabindex="0"
      :aria-pressed="settings.modes.status === mode.style"
      @keydown.enter="select(mode.style)"
      @keydown.space.prevent="select(mode.style)"
      :class="[
        'rounded-xl border bg-white/[.02] px-5 py-4 transition-colors flex items-center justify-between gap-4',
        settings.modes.status == mode.style
          ? 'border-main bg-main/10'
          : 'border-white/10 hover:bg-white/[.045] hover:border-white/15 cursor-pointer',
      ]"
      @click="select(mode.style)"
    >
      <div>
        <h3 class="text-xl font-bold">Estilo {{ mode.style }}</h3>
        <p class="text-white/50">Clique para selecionar esse estilo</p>
      </div>
      <div class="flex flex-wrap items-center justify-end gap-4">
        <component
          :is="mode.component"
          :icon="icon('Health')"
          color="health"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Armor')"
          color="armor"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Hunger')"
          color="hunger"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Thirst')"
          color="thirst"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Stress')"
          color="stress"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Luck')"
          color="luck"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Dexterity')"
          color="dexterity"
          :percentage="50"
        />
        <component
          :is="mode.component"
          :icon="icon('Repose')"
          color="repose"
          :percentage="50"
        />
      </div>
    </div>
  </div>
</template>
