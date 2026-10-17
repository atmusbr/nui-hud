<script setup>
import { computed } from "vue";
import { useHudPreview } from "@composables/useHudPreview";
import { useSettingsStore } from "@stores/settings";
import LocationFill from "@icons/LocationFill.vue";
import LocationLine from "@icons/LocationLine.vue";

const { info } = useHudPreview();
const settings = useSettingsStore();

const icon = computed(() =>
  settings.modes.icon === "line" ? LocationLine : LocationFill,
);
</script>

<template>
  <div class="flex items-center gap-3">
    <div class="relative">
      <svg class="w-11 h-11 overflow-visible" viewBox="0 0 40 40">
        <path
          class="fill-white/20 stroke-main"
          stroke-width="1.5"
          stroke-miterlimit="10"
          d="M26.3,2.7H13.7c-2.3,0-4.5,1.2-5.6,3.2L1.9,16.8c-1.2,2-1.2,4.5,0,6.5l6.3,10.8c1.2,2,3.3,3.2,5.6,3.2h12.5c2.3,0,4.5-1.2,5.6-3.2l6.3-10.8c1.2-2,1.2-4.5,0-6.5L31.9,5.9C30.7,3.9,28.6,2.7,26.3,2.7z"
        />
      </svg>
      <component
        :is="icon"
        class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4"
      />
    </div>
    <div class="text-sm leading-[1.125rem]">
      <p class="font-bold whitespace-nowrap">{{ info.location.top }}</p>
      <p class="whitespace-nowrap text-white/75">{{ info.location.bottom }}</p>
    </div>
  </div>
</template>
