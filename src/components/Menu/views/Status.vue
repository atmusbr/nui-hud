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
import StatusMode11 from "@components/Status/Mode11.vue";
import StatusMode12 from "@components/Status/Mode12.vue";
import StatusMode13 from "@components/Status/Mode13.vue";
import StatusMode14 from "@components/Status/Mode14.vue";
import StatusMode15 from "@components/Status/Mode15.vue";
import StatusMode16 from "@components/Status/Mode16.vue";
import StatusMode17 from "@components/Status/Mode17.vue";
import StatusMode18 from "@components/Status/Mode18.vue";
import StatusMode19 from "@components/Status/Mode19.vue";
import StatusMode20 from "@components/Status/Mode20.vue";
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
  StatusMode1,
  StatusMode2,
  StatusMode3,
  StatusMode4,
  StatusMode5,
  StatusMode6,
  StatusMode7,
  StatusMode8,
  StatusMode9,
  StatusMode10,
  StatusMode11,
  StatusMode12,
  StatusMode13,
  StatusMode14,
  StatusMode15,
  StatusMode16,
  StatusMode17,
  StatusMode18,
  StatusMode19,
  StatusMode20,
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
    <div class="flex items-center gap-4">
      <button
        class="size-8 text-white/50 hover:text-white transition-colors"
        @click="settings.menu.option = ''"
      >
        <ChevronLeft class="size-7" />
      </button>
      <div>
        <h2 class="text-2xl font-bold">Status</h2>
        <p class="text-white/50">Selecione o estilo do status</p>
      </div>
    </div>
    <div
      v-for="(comp, index) in modeComponents"
      :key="index"
      :class="[
        'mt-2 rounded-md py-4 px-8 border transition-colors flex items-center justify-between gap-4',
        settings.modes.status == index + 1
          ? 'border-main bg-main/10'
          : 'border-white/15 hover:bg-white/5 hover:border-white/30 cursor-pointer',
      ]"
      @click="select(index + 1)"
    >
      <div>
        <h3 class="text-xl font-bold">Estilo {{ index + 1 }}</h3>
        <p class="text-white/50">Clique para selecionar esse estilo</p>
      </div>
      <div class="flex items-center gap-4">
        <component
          :is="comp"
          :icon="icon('Health')"
          color="health"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Armor')"
          color="armor"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Hunger')"
          color="hunger"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Thirst')"
          color="thirst"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Stress')"
          color="stress"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Luck')"
          color="luck"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Dexterity')"
          color="dexterity"
          :percentage="50"
        />
        <component
          :is="comp"
          :icon="icon('Repose')"
          color="repose"
          :percentage="50"
        />
      </div>
    </div>
  </div>
</template>
