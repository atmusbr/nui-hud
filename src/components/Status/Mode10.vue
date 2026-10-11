<script setup>
import { computed } from "vue";
import { theme } from "@stores/theme";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";

const props = defineProps({ icon: {}, color: {}, percentage: {} });
const settings = useSettingsStore();

const size = 40;
const circumference = 112 + 2 * Math.PI * 6;
const clamped = computed(() => Math.min(Math.max(props.percentage, 0), 100));
</script>

<template>
  <Base :color="color">
    <div class="size-11 flex items-center justify-center">
      <svg class="size-9 rotate-45 overflow-visible" viewBox="0 0 40 40">
        <rect
          class="fill-black/50"
          :x="(size - 33.15) / 2"
          :y="(size - 33.15) / 2"
          :width="33.15"
          :height="33.15"
          :rx="4.25"
          :ry="4.25"
        />
        <rect
          class="fill-main/30"
          :x="(size - 33.15) / 2"
          :y="(size - 33.15) / 2"
          :width="33.15"
          :height="33.15"
          :rx="4.25"
          :ry="4.25"
        />
        <rect
          class="stroke-black/50"
          fill="none"
          :stroke-width="2"
          stroke-miterlimit="10"
          :x="1"
          :y="1"
          :width="38"
          :height="38"
          :rx="6"
          :ry="6"
          :stroke-dasharray="circumference"
        />
        <rect
          class="stroke-main/30"
          fill="none"
          :stroke-width="2"
          stroke-miterlimit="10"
          :x="1"
          :y="1"
          :width="38"
          :height="38"
          :rx="6"
          :ry="6"
          :stroke-dasharray="circumference"
        />
        <rect
          class="stroke-main"
          fill="none"
          :stroke-width="2"
          stroke-miterlimit="10"
          :x="1"
          :y="1"
          :width="38"
          :height="38"
          :rx="6"
          :ry="6"
          :stroke-dasharray="circumference"
          :stroke-dashoffset="circumference * ((100 - clamped) / 100)"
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
