<script setup>
import { ref, computed, watch } from "vue";
import Speedometer from "@icons/Speedometer.vue";
import Fuel from "@icons/Fuel.vue";
import Nitro from "@icons/Nitro.vue";
import Engine from "@icons/Engine.vue";
import Doors from "@icons/Doors.vue";
import Seatbelt from "@icons/Seatbelt.vue";
import Pointer from "@icons/Pointer.vue";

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
const gear = computed(() =>
  props.vehicle.speed === 0 || props.vehicle.gear === 0
    ? "N"
    : props.vehicle.gear === -1
      ? "R"
      : props.vehicle.gear,
);

const rpmCircumference = 2 * Math.PI * 90;
const fuelOffset = computed(
  () => Math.min(Math.max(props.vehicle.fuel, 0), 100) * 0.275 * 0.75,
);
const rpmValue = computed(
  () => 0.75 * Math.min(Math.max((props.vehicle.rpm / 10) * 100 * 10, 0), 100),
);
const pointerAngle = computed(
  () =>
    2.7 * Math.min(Math.max((props.vehicle.rpm / 10) * 100 * 10, 0), 100) - 135,
);
const fuelCircumference = 2 * Math.PI * 105;
const nitroOffset = computed(
  () => Math.min(Math.max(props.vehicle.nitro, 0), 2000) * 0.275 * 0.75 * 0.05,
);
const nitroCircumference = 2 * Math.PI * 105;
const redCircumference = 2 * Math.PI * 105;
</script>

<template>
  <div class="relative -mb-6 mr-1">
    <svg
      class="w-60 h-60 relative overflow-visible rotate-[135deg]"
      viewBox="0 0 220 220"
    >
      <circle
        class="stroke-hud-rpm/40"
        :r="90"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="`${rpmCircumference}px`"
        :stroke-dashoffset="0.25 * rpmCircumference + 'px'"
      />
      <circle
        class="stroke-hud-rpm transition-all ease-linear duration-100"
        :r="90"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="`${rpmCircumference}px`"
        :stroke-dashoffset="rpmCircumference * ((100 - rpmValue) / 100) + 'px'"
      />
      <circle
        class="stroke-hud-fuel/40"
        :r="105"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="`${fuelCircumference}px`"
        :stroke-dashoffset="0.79375 * fuelCircumference + 'px'"
      />
      <circle
        class="stroke-hud-fuel transition-all"
        :r="105"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="`${fuelCircumference}px`"
        :stroke-dashoffset="
          fuelCircumference * ((100 - fuelOffset) / 100) + 'px'
        "
      />
    </svg>
    <svg
      class="absolute top-0 right-0 w-60 h-60 overflow-visible -rotate-[135deg] -scale-x-100"
      viewBox="0 0 220 220"
    >
      <circle
        class="stroke-hud-nitro/40"
        :r="105"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="`${nitroCircumference}px`"
        :stroke-dashoffset="0.79375 * nitroCircumference + 'px'"
      />
      <circle
        class="stroke-hud-nitro transition-all"
        :r="105"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="4"
        stroke-linecap="round"
        :stroke-dasharray="`${nitroCircumference}px`"
        :stroke-dashoffset="
          nitroCircumference * ((100 - nitroOffset) / 100) + 'px'
        "
      />
    </svg>
    <svg
      class="w-[10.675rem] h-[10.675rem] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 rotate-[143deg] -scale-100"
      viewBox="0 0 220 220"
    >
      <circle
        class="stroke-red-500/60"
        :r="105"
        cx="110"
        cy="110"
        fill="transparent"
        stroke-width="6"
        :stroke-dasharray="`${redCircumference}px`"
        :stroke-dashoffset="0.77125 * redCircumference + 'px'"
      />
    </svg>
    <Speedometer
      class="w-[10.5rem] h-[10.5rem] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 drop-shadow-light"
    />
    <Fuel
      :class="[
        'absolute left-2 bottom-6 w-5 h-5 drop-shadow-light',
        [
          fuelOffset > 0 ? 'text-white ' : 'text-white/50',
          fuelOffset > 0 && (fuelOffset / 20.625000000000004) * 100 < 15
            ? 'animate-flashing '
            : '',
        ],
      ]"
    />
    <Nitro
      :class="[
        'absolute right-1 bottom-6 w-5 h-5 drop-shadow-light',
        [
          nitroOffset > 0 ? 'text-white' : 'text-white/50',
          nitroOffset > 0 && (nitroOffset / 20.625000000000004) * 100 < 15
            ? 'animate-flashing'
            : '',
        ],
      ]"
    />
    <Pointer
      class="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 transition-transform ease-linear duration-100 h-[9.125rem] w-1 text-hud-pointer"
      :style="{ transform: `translate(-50%, -50%) rotate(${pointerAngle}deg)` }"
    />
    <div class="absolute left-1/2 -translate-x-1/2 top-[38%] text-center">
      <p class="w-32 text-center text-5xl font-semibold font-rajdhani tabular-nums whitespace-nowrap drop-shadow-light">
        <span class="text-white/50">{{ pad }}</span>
        <span>{{ displaySpeed }}</span>
      </p>
      <p class="text-white/50 text-xs -mt-1.5 drop-shadow-light">KM/H</p>
      <div
        class="mx-auto mt-1 flex items-center justify-center min-w-5 h-5 px-1 rounded bg-white/10 text-xs font-semibold drop-shadow-light w-fit"
      >
        {{ gear || "N" }}
      </div>
    </div>
    <p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 66%; left: 28%"
      >0</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 55%; left: 21.5%"
      >1</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 41%; left: 20%"
      >2</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 29%; left: 25.5%"
      >3</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 20.5%; left: 35.5%"
      >4</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 17.5%; left: 48.5%"
      >5</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 20.5%; right: 35.5%"
      >6</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 29%; right: 25.5%"
      >7</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 41%; right: 20%"
      >8</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 55%; right: 21.5%"
      >9</p
    ><p
      class="absolute font-rajdhani font-semibold text-sm drop-shadow-light"
      style="top: 66%; right: 28%"
      >10</p
    >
    <div
      class="absolute bottom-9 left-1/2 -translate-x-1/2 flex items-center gap-3"
    >
      <Doors
        :class="[
          'w-4 h-4 drop-shadow-light',
          [vehicle.doors ? 'text-white' : 'text-white/50'],
        ]"
      />
      <Seatbelt
        :class="[
          'w-3.5 h-6 drop-shadow-light',
          [vehicle.seatbelt ? 'text-white' : 'text-white/50'],
        ]"
      />
      <Engine
        :class="[
          'w-5 h-5 drop-shadow-light',
          [
            vehicle.engine <= 300
              ? 'text-white animate-flashing'
              : 'text-white/50',
          ],
        ]"
      />
    </div>
  </div>
</template>
