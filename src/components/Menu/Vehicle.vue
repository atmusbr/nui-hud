<script setup>
import { useSettingsStore } from "@stores/settings";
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
  engine: 800,
  doors: true,
  seatbelt: true,
};
</script>

<template>
  <div
    class="border border-white/15 rounded-lg p-6 flex flex-col items-stretch hover:bg-white/5 transition-colors cursor-pointer"
    @click="settings.menu.option = 'vehicle'"
  >
    <h2 class="text-2xl font-bold">Velocímetro</h2>
    <p class="text-white/50">Selecione o estilo do velocímetro</p>
    <div class="mt-4 flex-1 overflow-hidden effect-at-middle relative">
      <div
        class="-rotate-3 h-full flex flex-col items-center justify-center gap-4"
      >
        <div class="relative w-full flex items-center gap-4 animate-vehicle">
          <div class="flex items-center gap-4">
            <div class="flex flex-col items-end gap-6">
              <VehicleMode2 :vehicle="vehicle" />
              <VehicleMode1 :vehicle="vehicle" />
            </div>
            <div class="flex flex-col items-end gap-6">
              <VehicleMode4 :vehicle="vehicle" />
              <VehicleMode3 :vehicle="vehicle" />
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex flex-col items-end gap-6">
              <VehicleMode2 :vehicle="vehicle" />
              <VehicleMode1 :vehicle="vehicle" />
            </div>
            <div class="flex flex-col items-end gap-6">
              <VehicleMode4 :vehicle="vehicle" />
              <VehicleMode3 :vehicle="vehicle" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
