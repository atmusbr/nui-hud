<script setup>
import { theme } from "@stores/theme";
import { computed, useId } from "vue";
import { useSettingsStore } from "@stores/settings";
import Base from "./Base.vue";

const props = defineProps({ icon: {}, color: {}, percentage: {} });
const settings = useSettingsStore();

const uid = useId();
const waveId = `wave-${uid}`;
const value = computed(() => Math.max(0, Math.min(100, props.percentage)));
</script>

<template>
  <Base :color="color">
    <div class="size-11 flex items-center justify-center">
      <div
        class="rounded-lg border border-main size-9 rotate-45 p-0.5 transition-all"
      >
        <div
          class="rounded-[0.3125rem] bg-[#0E1013]/40 bg-gradient-to-br from-main/50 size-full overflow-hidden flex flex-col justify-end relative"
        >
          <div
            class="absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 size-10 -rotate-45 flex flex-col justify-end"
          >
            <div
              class="relative transition-all"
              :class="theme.grayscale ? 'bg-neutral-100' : 'bg-main'"
              :style="{
                height:
                  value === 100 ? `${value}%` : `calc(${value}% - 0.25rem)`,
              }"
            >
              <svg
                v-if="value > 0 && value < 100"
                class="absolute -top-2 left-0 w-full h-2"
                xmlns="http://www.w3.org/2000/svg"
                xmlns:xlink="http://www.w3.org/1999/xlink"
                viewBox="0 24 150 28"
                preserveAspectRatio="none"
                shape-rendering="auto"
              >
                <defs>
                  <path
                    :id="waveId"
                    d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352Z"
                  />
                </defs>
                <g class="parallax">
                  <use
                    :class="
                      theme.grayscale ? 'fill-neutral-100/70' : 'fill-main/70'
                    "
                    :xlink:href="`#${waveId}`"
                    x="48"
                    y="0"
                  />
                  <use
                    :class="
                      theme.grayscale ? 'fill-neutral-100/50' : 'fill-main/50'
                    "
                    :xlink:href="`#${waveId}`"
                    x="48"
                    y="3"
                  />
                  <use
                    :class="
                      theme.grayscale ? 'fill-neutral-100/30' : 'fill-main/30'
                    "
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
            </div>
          </div>
        </div>
      </div>
    </div>
    <component
      :is="icon"
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 drop-shadow-light"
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
