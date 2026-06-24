<script setup>
import { ref, computed, watch } from "vue";
import Fuel from "@icons/Fuel.vue";
import Nitro from "@icons/Nitro.vue";
import ChevronLeft from "@icons/ChevronLeft.vue";
import ChevronRight from "@icons/ChevronRight.vue";
import Seatbelt from "@icons/Seatbelt.vue";
import Engine from "@icons/Engine.vue";
import Doors from "@icons/Doors.vue";

const RPM_ARC = 284.897;
const FUEL_ARC = 99.593;
const NITRO_ARC = 333.375;

const props = defineProps({ vehicle: {} });

const displaySpeed = ref(0);
watch(
  () => props.vehicle.speed,
  (target) => {
    const start = displaySpeed.value;
    const diff = target - start;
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

const speedPad = computed(() =>
  displaySpeed.value >= 100 ? "" : displaySpeed.value >= 10 ? "0" : "00",
);

const rpmPct = computed(() =>
  Math.max(0, Math.min(100, (props.vehicle.rpm / 10) * 100 * 10)),
);
const fuelPct = computed(() => Math.max(0, Math.min(100, props.vehicle.fuel)));
const nitroPct = computed(() =>
  Math.max(0, Math.min(100, (props.vehicle.nitro / 2000) * 100)),
);
</script>

<template>
  <div class="relative mb-6">
    <svg
      class="w-60"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 188.75 114"
      fill="none"
    >
      <path
        class="stroke-white/20"
        stroke-width="8"
        fill-rule="evenodd"
        d="m16.26,111.75c-1.24-5.59-1.9-11.41-1.9-17.37C14.37,50.19,50.19,14.37,94.37,14.37s80.01,35.82,80.01,80.01c0,5.97-.66,11.78-1.9,17.37"
      />
      <path
        class="stroke-hud-rpm transition-all"
        stroke-width="6.25"
        fill-rule="evenodd"
        d="m16.1,111.01c-1.14-5.37-1.73-10.93-1.73-16.64C14.37,50.19,50.19,14.37,94.37,14.37s80.01,35.82,80.01,80.01c0,5.71-.6,11.27-1.74,16.64"
        :stroke-dasharray="`${RPM_ARC}px`"
        :stroke-dashoffset="`${RPM_ARC * ((100 - rpmPct) / 100)}px`"
      />
      <path
        class="stroke-white/30"
        stroke-width="1.5"
        fill-rule="evenodd"
        d="m2.78,113.84c-1.33-6.28-2.03-12.79-2.03-19.47C.75,42.67,42.67.75,94.37.75s93.62,41.92,93.62,93.62c0,6.68-.7,13.19-2.03,19.47"
      />
      <path
        class="stroke-hud-nitro transition-all"
        stroke-width="1.5"
        fill-rule="evenodd"
        d="m2.78,113.84c-1.33-6.28-2.03-12.79-2.03-19.47C.75,42.67,42.67.75,94.37.75s93.62,41.92,93.62,93.62c0,6.68-.7,13.19-2.03,19.47"
        :stroke-dasharray="`${NITRO_ARC}px`"
        :stroke-dashoffset="`${NITRO_ARC * ((100 - nitroPct) / 100)}px`"
      />
      <path
        class="stroke-white/20"
        stroke-width="1.5"
        fill-rule="evenodd"
        d="m100.87,35.14c29.86,3.24,53.1,28.52,53.1,59.24,0,4.25-.45,8.4-1.29,12.39"
      />
      <path
        class="stroke-hud-fuel transition-all"
        stroke-width="1.5"
        fill-rule="evenodd"
        d="m100.87,35.14c29.86,3.24,53.1,28.52,53.1,59.24,0,4.25-.45,8.4-1.29,12.39"
        :stroke-dasharray="`${FUEL_ARC}px`"
        :stroke-dashoffset="`${FUEL_ARC * ((100 - fuelPct) / 100)}px`"
      />
      <path
        class="stroke-white"
        stroke-width=".75"
        fill-rule="evenodd"
        d="m19.16,110.36l-10.63,2.26c-1.25-5.89-1.91-11.99-1.91-18.25C6.63,45.91,45.91,6.63,94.37,6.63c33.13,0,61.97,18.37,76.9,45.47M18.31,83.14l-10.75-1.59m19.43-24.22l-9.52-5.23m26.67-15.92l-7.1-8.22m30.53-5.65l-3.79-10.19m30.59,5.38V6.63m26.81,15.67l3.79-10.19m19.64,24.06l7.1-8.23"
      />
      <path
        class="stroke-red-500"
        stroke-width=".75"
        fill-rule="evenodd"
        d="m171.46,52.42l-9.52,5.24-.36-.66,9.52-5.24.51.15-.15.51h0Zm-.36-.66l.33-.18.18.33-.51-.15h0Zm11.4,42.61h-.75v-1.43s-.05-1.42-.05-1.42l-.06-1.42-.08-1.41-.1-1.41-.12-1.4-.15-1.39-.17-1.39-.19-1.38-.21-1.37-.23-1.37-.25-1.36-.27-1.35-.29-1.34-.31-1.34-.33-1.33-.35-1.32-.37-1.31-.39-1.3-.41-1.29-.43-1.28-.45-1.28-.47-1.27-.49-1.26-.51-1.25-.53-1.24-.55-1.23-.57-1.22-.58-1.21-.6-1.2-.62-1.19-.64-1.18.66-.36.64,1.19.62,1.2.61,1.21.59,1.22.57,1.23.55,1.24.53,1.25.51,1.26.5,1.27.48,1.28.46,1.29.44,1.3.42,1.3.4,1.31.38,1.32.36,1.33.34,1.34.32,1.35.3,1.35.28,1.36.25,1.37.23,1.38.21,1.38.19,1.39.17,1.4.15,1.4.12,1.41.1,1.42.08,1.42.06,1.43.03,1.43v1.44h.01Zm-2.36,18.61l.16-.73-.44.29.11-.55.11-.55.11-.55.1-.55.1-.56.1-.56.09-.56.09-.56.09-.56.08-.56.08-.56.08-.56.07-.56.07-.57.07-.57.06-.57.06-.57.05-.57.05-.57.05-.57.04-.57.04-.57.04-.58.03-.58.03-.58.02-.58.02-.58.02-.58v-.58s.02-.58.02-.58v-.58s0-.58,0-.58h.75v.59s0,.59,0,.59v.59s-.02.59-.02.59l-.02.58-.02.58-.02.58-.03.58-.03.58-.04.58-.04.58-.04.58-.05.58-.05.58-.05.57-.06.57-.06.57-.07.57-.07.57-.07.57-.08.57-.08.57-.08.57-.09.56-.09.56-.09.56-.1.56-.1.56-.11.56-.11.56-.11.56-.12.56-.44.29h0Zm.44-.29l-.08.37-.37-.08.44-.29h0Zm-10.92-2.7l10.63,2.26-.16.73-10.63-2.26.16-.73h0Zm11.58-28.07l-10.75,1.59-.11-.74,10.75-1.59.11.74Z"
      />
    </svg>

    <svg
      class="size-full absolute top-0 left-0 -scale-x-100"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 188.75 114"
      fill="none"
    >
      <path
        class="stroke-white/20"
        stroke-width="1.5"
        fill-rule="evenodd"
        d="m100.87,35.14c29.86,3.24,53.1,28.52,53.1,59.24,0,4.25-.45,8.4-1.29,12.39"
      />
      <path
        class="stroke-hud-fuel transition-all"
        stroke-width="1.5"
        fill-rule="evenodd"
        d="m100.87,35.14c29.86,3.24,53.1,28.52,53.1,59.24,0,4.25-.45,8.4-1.29,12.39"
        :stroke-dasharray="`${FUEL_ARC}px`"
        :stroke-dashoffset="`${FUEL_ARC * ((100 - fuelPct) / 100)}px`"
      />
    </svg>

    <Fuel
      :class="[
        'absolute top-10 left-1/2 -translate-x-1/2 size-3 drop-shadow-light',
        fuelPct > 0 ? 'text-hud-fuel ' : 'text-white/50',
        fuelPct > 0 && fuelPct < 15 ? 'animate-flashing ' : '',
      ]"
    />

    <Nitro
      :class="[
        'absolute -top-6 left-1/2 -translate-x-1/2 size-4 drop-shadow-light',
        nitroPct > 0 ? 'text-hud-nitro' : 'text-white/50',
        nitroPct > 0 && nitroPct < 15 ? 'animate-flashing' : '',
      ]"
    />

    <div
      class="absolute top-20 left-1/2 -translate-x-1/2 text-center flex flex-col items-center gap-2"
    >
      <p class="text-5xl font-bold drop-shadow-light">
        <span class="text-white/50">{{ speedPad }}</span>
        <span>{{ displaySpeed }}</span>
      </p>
      <div
        class="flex items-center justify-center gap-1.5 bg-gradient-to-r from-white/0 via-white/20 to-white/0 py-1 px-3 text-xs w-16"
      >
        <ChevronLeft class="size-4 text-white/40" />
        <p>
          {{
            vehicle.gear === 0 ? "N" : vehicle.gear === -1 ? "R" : vehicle.gear
          }}
        </p>
        <ChevronRight class="size-4 text-white/40" />
      </div>
    </div>

    <div
      class="absolute top-16 left-1/2 -translate-x-1/2 flex items-center gap-3"
    >
      <Seatbelt
        :class="[
          'size-3 drop-shadow-light',
          vehicle.seatbelt ? '' : 'animate-flashing',
        ]"
      />
      <Engine
        :class="[
          'size-4 drop-shadow-light',
          vehicle.engine <= 300
            ? 'text-white animate-flashing'
            : 'text-white/50',
        ]"
      />
      <Doors
        :class="[
          'size-3 drop-shadow-light',
          vehicle.doors ? 'text-white' : 'text-white/50',
        ]"
      />
    </div>

    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 90%; left: 12%"
      >0</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 68%; left: 12%"
      >1</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 48%; left: 16%"
      >2</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 31%; left: 25%"
      >3</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 20%; left: 36%"
      >4</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 15%; left: 49%"
      >5</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 20%; right: 36%"
      >6</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 31%; right: 25%"
      >7</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 48%; right: 16%"
      >8</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 68%; right: 12%"
      >9</p
    >
    <p
      class="absolute font-light font-rajdhani text-xs drop-shadow-light"
      style="top: 90%; right: 12%"
      >10</p
    >
  </div>
</template>
