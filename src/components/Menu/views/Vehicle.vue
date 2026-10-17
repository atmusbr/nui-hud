<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import ChevronLeft from "@icons/ChevronLeft.vue";
import VehicleMode1 from "@components/Vehicle/Mode1.vue";
import VehicleMode2 from "@components/Vehicle/Mode2.vue";
import VehicleMode3 from "@components/Vehicle/Mode3.vue";

const settings = useSettingsStore();

const vehicle = {
  speed: 55,
  gear: 3,
  rpm: 0.45,
  fuel: 50,
  nitro: 1000,
  seatbelt: true,
  doors: true,
  engine: 800,
};

const modeComponents = [
  { style: 1, component: VehicleMode1 },
  { style: 2, component: VehicleMode2 },
  { style: 3, component: VehicleMode3 },
];

const select = (style) => {
  if (settings.modes.vehicle !== style) {
    localStorage.setItem("hud-vehicle-mode", style.toString());
    settings.modes.vehicle = style;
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
        <h2 class="text-xl font-semibold leading-tight tracking-tight">Velocímetro</h2>
        <p class="mt-0.5 text-sm text-white/45">Selecione o estilo do velocímetro</p>
      </div>
    </div>
    <div
      v-for="mode in modeComponents"
      :key="mode.style"
      role="button"
      tabindex="0"
      :aria-pressed="settings.modes.vehicle === mode.style"
      @keydown.enter="select(mode.style)"
      @keydown.space.prevent="select(mode.style)"
      :class="[
        'rounded-xl border bg-white/[.02] px-5 py-4 transition-colors flex items-center justify-between gap-4',
        settings.modes.vehicle == mode.style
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
        <component :is="mode.component" :vehicle="vehicle" />
      </div>
    </div>
  </div>
</template>
