<script setup>
import { theme } from "@stores/theme";
import { computed, useId } from "vue";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";

const props = defineProps({ icon: {}, color: {}, percentage: {} });
const settings = useSettingsStore();

const uid = useId();
const waveId = `wave-${uid}`;
const dashedId = `dashed-${uid}`;
const liquidClipId = `liquid-${uid}`;
const dashedClipId = `dashedclip-${uid}`;

const value = computed(() => Math.max(0, Math.min(100, props.percentage)));
const surfaceY = computed(() => 40 * (1 - value.value / 100));
</script>

<template>
  <Base :color="color">
    <svg class="w-11 h-11 overflow-visible" viewBox="0 0 40 40">
      <defs>
        <path
          :id="waveId"
          d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352Z"
        />
        <path
          :id="dashedId"
          d="m16.13.38c2.7-.53,5.39-.5,7.93.03l-3.86,19.53,14.79-13.19c1.72,1.94,3.08,4.24,3.95,6.81l-18.74,6.38,18.83,6.21c-.82,2.53-2.14,4.87-3.87,6.88l-14.96-13.1,4.07,19.59c-.07.01-.13.03-.2.04-2.64.55-5.28.55-7.78.08l3.9-19.71-15.06,13.44c-1.77-1.97-3.17-4.3-4.06-6.92l19.12-6.51L1.04,13.63c.86-2.56,2.23-4.92,4.02-6.92l15.13,13.24L16.13.38h0Zm10.3.68h0l-6.23,18.88L13.74,1.01c-2.61.86-4.95,2.22-6.92,3.95l13.37,14.99L.4,16.03c-.52,2.57-.55,5.29.02,8.03l19.78-4.11-13.28,15.18c2.03,1.76,4.41,3.1,6.98,3.92l6.3-19.1,6.44,18.92c2.58-.9,4.88-2.3,6.81-4.06l-13.26-14.86,19.44,3.85c.49-2.52.5-5.19-.06-7.86h0s-19.38,4.01-19.38,4.01l13.06-14.92c-1.99-1.75-4.31-3.11-6.83-3.96Z"
        />
        <clipPath :id="liquidClipId">
          <circle :r="15" :cx="20" :cy="20" />
        </clipPath>
        <clipPath :id="dashedClipId">
          <use :xlink:href="`#${dashedId}`" style="overflow: visible" />
        </clipPath>
      </defs>
      <circle :r="15" :cx="20" :cy="20" class="fill-black/50" />
      <circle
        :r="15"
        :cx="20"
        :cy="20"
        :class="theme.grayscale ? 'fill-neutral-100/30' : 'fill-main/30'"
      />
      <g :clip-path="`url(#${liquidClipId})`">
        <rect
          class="transition-all"
          :class="theme.grayscale ? 'fill-neutral-100' : 'fill-main'"
          x="0"
          :y="surfaceY"
          width="40"
          :height="40 - surfaceY"
        />
        <svg
          v-if="value > 0 && value < 100"
          class="transition-all"
          x="0"
          :y="surfaceY - 4"
          width="40"
          height="6"
          viewBox="0 24 150 28"
          preserveAspectRatio="none"
          shape-rendering="auto"
        >
          <g class="parallax">
            <use
              :class="theme.grayscale ? 'fill-neutral-100/70' : 'fill-main/70'"
              :xlink:href="`#${waveId}`"
              x="48"
              y="0"
            />
            <use
              :class="theme.grayscale ? 'fill-neutral-100/50' : 'fill-main/50'"
              :xlink:href="`#${waveId}`"
              x="48"
              y="3"
            />
            <use
              :class="theme.grayscale ? 'fill-neutral-100/30' : 'fill-main/30'"
              :xlink:href="`#${waveId}`"
              x="48"
              y="5"
            />
            <use
              :class="theme.grayscale ? 'fill-neutral-100' : 'fill-main'"
              :xlink:href="`#${waveId}`"
              x="48"
              y="7"
            />
          </g>
        </svg>
      </g>
      <circle
        :style="{ 'clip-path': `url(#${dashedClipId})` }"
        :r="18"
        :cx="20"
        :cy="20"
        fill="transparent"
        :stroke-width="1.5"
        class="stroke-black/50"
      />
      <circle
        :style="{ 'clip-path': `url(#${dashedClipId})` }"
        :r="18"
        :cx="20"
        :cy="20"
        fill="transparent"
        :stroke-width="1.5"
        :class="theme.grayscale ? 'stroke-neutral-100' : 'stroke-main'"
      />
    </svg>
    <component
      :is="icon"
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 size-4 drop-shadow-light"
      :style="{
        color: `rgb(${settings.icons || `var(--hud-${color})`}${settings.icons ? ' / 0.8' : ''})`,
      }"
    />
    <p
      v-if="settings.showPercentage"
      class="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-semibold drop-shadow-light"
    >
      {{ Math.floor(value) }}%
    </p>
  </Base>
</template>
