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
    <div class="flex items-center justify-center">
      <component :is="icon" class="w-6 h-6" />
    </div>
    <div class="text-sm leading-[1.125rem]">
      <p class="font-bold whitespace-nowrap">{{ info.location.top }}</p>
      <p class="whitespace-nowrap text-white/75">{{ info.location.bottom }}</p>
    </div>
  </div>
</template>
