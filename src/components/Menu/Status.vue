<script setup>
import { useSettingsStore } from "@stores/settings";
import StatusMode1 from "@components/Status/Mode1.vue";
import StatusMode5 from "@components/Status/Mode5.vue";
import StatusMode9 from "@components/Status/Mode9.vue";
import StatusMode13 from "@components/Status/Mode13.vue";
import HealthFill from "@icons/HealthFill.vue";
import ArmorFill from "@icons/ArmorFill.vue";
import HungerFill from "@icons/HungerFill.vue";
import ThirstFill from "@icons/ThirstFill.vue";
import StressFill from "@icons/StressFill.vue";
import LuckFill from "@icons/LuckFill.vue";
import DexterityFill from "@icons/DexterityFill.vue";
import ReposeFill from "@icons/ReposeFill.vue";

const settings = useSettingsStore();

const base = [
  { icon: HealthFill, color: "health" },
  { icon: ArmorFill, color: "armor" },
  { icon: HungerFill, color: "hunger" },
  { icon: ThirstFill, color: "thirst" },
  { icon: StressFill, color: "stress" },
  { icon: LuckFill, color: "luck" },
  { icon: DexterityFill, color: "dexterity" },
  { icon: ReposeFill, color: "repose" },
];
const row = [...base, ...base];
</script>

<template>
  <div
    class="border border-white/15 rounded-lg p-6 flex flex-col items-stretch hover:bg-white/5 transition-colors cursor-pointer"
    @click="settings.menu.option = 'status'"
  >
    <h2 class="text-2xl font-bold">Barra de status</h2>
    <p class="text-white/50">Selecione o estilo da barra de status</p>
    <div class="mt-4 flex-1 overflow-hidden effect-at-middle relative">
      <div
        class="-rotate-3 h-full flex flex-col items-center justify-center gap-4"
      >
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-statusbar1"
        >
          <StatusMode1
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :color="item.color"
            :percentage="50"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-statusbar2"
        >
          <StatusMode5
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :color="item.color"
            :percentage="50"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-statusbar3"
        >
          <StatusMode9
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :color="item.color"
            :percentage="50"
          />
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-statusbar2"
        >
          <StatusMode13
            v-for="(item, i) in row"
            :key="i"
            :icon="item.icon"
            :color="item.color"
            :percentage="50"
          />
        </div>
      </div>
    </div>
  </div>
</template>
