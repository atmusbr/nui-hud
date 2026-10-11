<script setup>
import { ref, computed, watch } from "vue";
import Fuel from "@icons/Fuel.vue";
import Nitro from "@icons/Nitro.vue";
import Engine from "@icons/Engine.vue";
import Doors from "@icons/Doors.vue";
import Seatbelt from "@icons/Seatbelt.vue";

const props = defineProps({ vehicle: {} });

const displaySpeed = ref(0);

watch(
  () => props.vehicle.speed,
  (value) => {
    const start = displaySpeed.value;
    const diff = value - start;
    if (diff === 0) return;
    const steps = Math.abs(diff);
    const delay = 100 / steps;
    let i = 0;
    const tick = () => {
      if (i <= steps) {
        const t = i / steps;
        const eased = 1 - Math.pow(1 - t, 3);
        displaySpeed.value = Math.round(start + diff * eased);
        i++;
        setTimeout(tick, delay);
      }
    };
    tick();
  },
  { immediate: true },
);

const pad = computed(() =>
  displaySpeed.value >= 100 ? "" : displaySpeed.value >= 10 ? "0" : "00",
);
const rpm = computed(() =>
  Math.min(Math.max((props.vehicle.rpm / 10) * 100 * 10, 0), 100),
);
const fuel = computed(() => Math.min(Math.max(props.vehicle.fuel, 0), 100));
const nitro = computed(
  () => 0.05 * Math.min(Math.max(props.vehicle.nitro, 0), 2000),
);
const gear = computed(() =>
  props.vehicle.speed === 0 || props.vehicle.gear === 0
    ? "N"
    : props.vehicle.gear === -1
      ? "R"
      : props.vehicle.gear,
);
</script>

<template>
  <div class="relative">
    <div class="w-80 aspect-[27.5/6.98] relative">
      <svg
        class="w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 275 69.8"
      >
        <path
          class="stroke-hud-rpm/40"
          fill="none"
          stroke-width="5"
          stroke-linecap="round"
          stroke-miterlimit="10"
          d="M2.5,67.3l28.2-49.3C36.2,8.4,46.4,2.5,57.5,2.5h215"
        />
        <path
          class="stroke-hud-rpm transition-all duration-100 ease-linear"
          fill="none"
          stroke-width="5"
          stroke-linecap="round"
          stroke-miterlimit="10"
          d="M2.5,67.3l28.2-49.3C36.2,8.4,46.4,2.5,57.5,2.5h215"
          :stroke-dasharray="304.23"
          :stroke-dashoffset="((100 - rpm) / 100) * 304.23"
        />
      </svg>
      <div
        class="w-full absolute top-1/2 left-0 -translate-y-1/2 mt-2 pl-12 flex items-center justify-between gap-4 mb-2"
      >
        <div class="flex-1 flex items-center gap-2">
          <div
            class="flex items-center justify-center min-w-6 h-6 px-1 rounded bg-white/10 text-sm font-semibold drop-shadow-light"
          >
            {{ gear || "N" }}
          </div>
          <p class="w-[5.25rem] text-right text-4xl font-semibold tabular-nums whitespace-nowrap">
            <span class="text-white/50">{{ pad }}</span>
            <span>{{ displaySpeed }}</span>
          </p>
          <div class="">
            <p class="text-white/50 text-xs -mt-1.5 drop-shadow-light">KM/H</p>
            <div class="flex items-center gap-2">
              <Seatbelt
                :class="[
                  'w-3 min-w-3 drop-shadow-light',
                  [vehicle.seatbelt ? 'text-white' : 'text-white/50'],
                ]"
              />
              <Doors
                :class="[
                  'w-3 min-w-3 drop-shadow-light',
                  [vehicle.doors ? 'text-white' : 'text-white/50'],
                ]"
              />
              <Engine
                :class="[
                  'w-3.5 h-3.5 drop-shadow-light',
                  [
                    vehicle.engine <= 300
                      ? 'text-white animate-flashing'
                      : 'text-white/50',
                  ],
                ]"
              />
            </div>
          </div>
        </div>
        <div class="space-y-2 w-24">
          <div class="flex items-center gap-2">
            <div
              class="flex-1 border overflow-hidden rounded h-1.5 border-hud-fuel bg-hud-fuel/30"
            >
              <div
                class="h-full rounded bg-hud-fuel"
                :style="{ width: fuel + '%' }"
              />
            </div>
            <Fuel
              :class="[
                'w-3.5 h-3.5 text-hud-fuel',
                [fuel > 0 && fuel < 15 ? 'animate-flashing ' : ''],
              ]"
            />
          </div>
          <div class="flex items-center gap-2">
            <div
              class="flex-1 border overflow-hidden rounded h-1.5 border-hud-nitro bg-hud-nitro/30"
            >
              <div
                class="h-full rounded bg-hud-nitro"
                :style="{ width: nitro + '%' }"
              />
            </div>
            <Nitro
              :class="[
                'w-3.5 h-3.5 text-hud-nitro',
                [nitro > 0 && nitro < 15 ? 'animate-flashing ' : ''],
              ]"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
