<script setup>
import { useSettingsStore } from "@stores/settings";
import StatusMode1 from "@components/Status/Mode1.vue";
import StatusMode3 from "@components/Status/Mode3.vue";
import StatusMode5 from "@components/Status/Mode5.vue";
import StatusMode7 from "@components/Status/Mode7.vue";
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
    class="group flex cursor-pointer flex-col items-stretch rounded-xl border border-white/10 bg-white/[.02] p-4 transition-colors hover:border-white/15 hover:bg-white/[.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/60"
    @click="settings.menu.option = 'status'"
  >
    <h2 class="text-xl font-semibold leading-tight tracking-tight">Barra de status</h2>
    <p class="mt-1 text-[13px] text-white/45">Selecione o estilo da barra de status</p>
    <div class="relative mt-3 flex-1 overflow-hidden effect-at-middle">
      <div
        class="-rotate-3 h-full flex flex-col items-center justify-center gap-3"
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
          <StatusMode3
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
          <StatusMode5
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
          <StatusMode7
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
