<script setup>
import { useSettingsStore } from "@stores/settings";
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
  engine: 800,
  doors: true,
  seatbelt: true,
};
</script>

<template>
  <div
    class="group flex cursor-pointer flex-col items-stretch rounded-xl border border-white/10 bg-white/[.02] p-4 transition-colors hover:border-white/15 hover:bg-white/[.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main/60"
    @click="settings.menu.option = 'vehicle'">
    <h2 class="text-xl font-semibold leading-tight tracking-tight">Velocímetro</h2>
    <p class="mt-1 text-[13px] text-white/45">Selecione o estilo do velocímetro</p>
    <div class="relative mt-3 flex-1 overflow-hidden effect-at-middle">
      <div class="-rotate-3 h-full flex flex-col items-center justify-center gap-4">
        <div class="relative w-full flex items-center gap-4 animate-vehicle">
          <div class="flex items-center gap-4">
            <div class="flex flex-col items-end gap-6">
              <VehicleMode1 :vehicle="vehicle" />
            </div>
            <div class="flex flex-col items-end gap-6">
              <VehicleMode2 :vehicle="vehicle" />
              <VehicleMode3 :vehicle="vehicle" />
            </div>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex flex-col items-end gap-6">
              <VehicleMode1 :vehicle="vehicle" />
            </div>
            <div class="flex flex-col items-end gap-6">
              <VehicleMode2 :vehicle="vehicle" />
              <VehicleMode3 :vehicle="vehicle" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
