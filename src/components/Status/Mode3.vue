<script setup>
import { computed, useId } from "vue";
import { theme } from "@stores/theme";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";
import LiquidFill from "./LiquidFill.vue";

const props = defineProps({ icon: {}, color: {}, percentage: {} });
const settings = useSettingsStore();
const uid = useId();
const hexLiquidId = `hex-liquid-${uid}`;
const clamped = computed(() => Math.min(Math.max(props.percentage, 0), 100));

// Path do hexágono do Mode4 (viewBox 40) e o mesmo normalizado p/ 0-1 (clip).
const HEX =
  "M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z";
const HEX_NORM =
  "M0.6575,0.0675H0.3425c-0.0575,0,-0.1125,0.03,-0.14,0.08L0.0475,0.42c-0.03,0.05,-0.03,0.1125,0,0.1625l0.1575,0.27c0.03,0.05,0.0825,0.08,0.14,0.08h0.3125c0.0575,0,0.1125,-0.03,0.14,-0.08l0.1575,-0.27c0.03,-0.05,0.03,-0.1125,0,-0.1625L0.7975,0.1475C0.7675,0.0975,0.715,0.0675,0.6575,0.0675z";
</script>

<template>
  <Base :color="color">
    <div class="size-11 relative">
      <svg class="absolute size-0">
        <defs>
          <clipPath :id="hexLiquidId" clipPathUnits="objectBoundingBox">
            <path :d="HEX_NORM" />
          </clipPath>
        </defs>
      </svg>
      <div
        class="absolute inset-[0.1875rem] overflow-hidden bg-[#0E1013]/40 bg-gradient-to-br from-main/50"
        :style="{ clipPath: `url(#${hexLiquidId})` }"
      >
        <LiquidFill :percentage="props.percentage" />
      </div>
      <svg
        class="absolute inset-0 w-full h-full overflow-visible"
        viewBox="0 0 40 40"
      >
        <path
          :d="HEX"
          class="stroke-main"
          fill="none"
          stroke-width="1"
          stroke-miterlimit="10"
        />
      </svg>
    </div>
    <component
      :is="icon"
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 drop-shadow-light"
      :style="{
        color: `rgb(${settings.icons || `var(--hud-${color})`}${settings.icons ? ' / 0.8' : ''})`,
      }"
    />
    <p
      v-if="theme.percentage"
      class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold drop-shadow-light"
    >
      {{ Math.floor(clamped) }}%
    </p>
  </Base>
</template>
