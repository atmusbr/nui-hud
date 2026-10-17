<script setup>
import { useSettingsStore } from "@stores/settings";
import HealthFill from "@icons/HealthFill.vue";
import ArmorFill from "@icons/ArmorFill.vue";
import HungerFill from "@icons/HungerFill.vue";
import ThirstFill from "@icons/ThirstFill.vue";
import StressFill from "@icons/StressFill.vue";
import LuckFill from "@icons/LuckFill.vue";
import DexterityFill from "@icons/DexterityFill.vue";
import ReposeFill from "@icons/ReposeFill.vue";
import HealthLine from "@icons/HealthLine.vue";
import ArmorLine from "@icons/ArmorLine.vue";
import HungerLine from "@icons/HungerLine.vue";
import ThirstLine from "@icons/ThirstLine.vue";
import StressLine from "@icons/StressLine.vue";
import LuckLine from "@icons/LuckLine.vue";
import DexterityLine from "@icons/DexterityLine.vue";
import ReposeLine from "@icons/ReposeLine.vue";

const settings = useSettingsStore();

const fill = [
  HealthFill,
  ArmorFill,
  HungerFill,
  ThirstFill,
  StressFill,
  LuckFill,
  DexterityFill,
  ReposeFill,
];
const line = [
  HealthLine,
  ArmorLine,
  HungerLine,
  ThirstLine,
  StressLine,
  LuckLine,
  DexterityLine,
  ReposeLine,
];
const fillRow = [...fill, ...fill, ...fill].slice(0, 20);
const lineRow = [...line, ...line, ...line].slice(0, 20);
</script>

<template>
  <div
    class="group flex cursor-pointer flex-col items-stretch rounded-xl border border-white/10 bg-white/[.02] p-4 transition-colors hover:border-white/15 hover:bg-white/[.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/60"
    @click="settings.menu.option = 'icons'"
  >
    <h2 class="text-xl font-semibold leading-tight tracking-tight">Tipo de ícones</h2>
    <p class="mt-1 text-[13px] text-white/45">Selecione o estilo dos ícones</p>
    <div class="relative mt-3 flex-1 overflow-hidden effect-at-middle">
      <div
        class="-rotate-3 h-full flex flex-col items-center justify-center gap-16"
      >
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-iconbar1"
        >
          <div v-for="(icon, i) in fillRow" :key="i" class="relative size-11">
            <component :is="icon" class="size-8" />
          </div>
        </div>
        <div
          class="relative w-full flex items-center gap-[1.45rem] animate-iconbar2"
        >
          <div v-for="(icon, i) in lineRow" :key="i" class="relative size-11">
            <component :is="icon" class="size-8" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
