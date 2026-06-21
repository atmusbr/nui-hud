<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import ChevronLeft from "@icons/ChevronLeft.vue";
import VehicleMode1 from "@components/Vehicle/Mode1.vue";
import VehicleMode2 from "@components/Vehicle/Mode2.vue";
import VehicleMode3 from "@components/Vehicle/Mode3.vue";
import VehicleMode4 from "@components/Vehicle/Mode4.vue";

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

const modeComponents = [VehicleMode1, VehicleMode2, VehicleMode3, VehicleMode4];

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
    <div class="flex items-center gap-4">
      <button
        class="size-8 text-white/50 hover:text-white transition-colors"
        @click="settings.menu.option = ''"
      >
        <ChevronLeft class="size-7" />
      </button>
      <div>
        <h2 class="text-2xl font-bold">Velocímetro</h2>
        <p class="text-white/50">Selecione o estilo do velocímetro</p>
      </div>
    </div>
    <div
      v-for="(comp, index) in modeComponents"
      :key="index"
      :class="[
        'mt-2 rounded-md py-4 px-8 border transition-colors flex items-center justify-between gap-4',
        settings.modes.vehicle == index + 1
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
        <component :is="comp" :vehicle="vehicle" />
      </div>
    </div>
  </div>
</template>
