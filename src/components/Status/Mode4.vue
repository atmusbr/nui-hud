<script setup>
import { computed } from "vue";
import { theme } from "@stores/theme";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";

const props = defineProps({ icon: {}, color: {}, percentage: {} });
const settings = useSettingsStore();

const clamped = computed(() => Math.min(Math.max(props.percentage, 0), 100));
</script>

<template>
  <Base :color="color">
    <svg class="w-11 h-11 overflow-visible -scale-x-100" viewBox="0 0 40 40">
      <path
        class="stroke-black/50"
        fill="none"
        stroke-width="2"
        stroke-miterlimit="10"
        d="M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z"
      />
      <path
        class="stroke-main/30"
        fill="none"
        stroke-width="2"
        stroke-miterlimit="10"
        d="M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z"
      />
      <path
        class="stroke-main"
        fill="none"
        stroke-width="2"
        stroke-miterlimit="10"
        d="M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z"
        :stroke-dasharray="115.912"
        :stroke-dashoffset="((100 - clamped) / 100) * 115.912"
      />
    </svg>
    <svg
      class="w-9 h-9 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible -scale-x-100"
      viewBox="0 0 40 40"
    >
      <path
        class="fill-black/50"
        d="M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z"
      />
      <path
        class="fill-main/30"
        d="M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z"
      />
    </svg>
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
