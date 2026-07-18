<script setup>
import { useSettingsStore } from "@stores/settings";
import SafezoneFill from "@icons/SafezoneFill.vue";
import SafezoneLine from "@icons/SafezoneLine.vue";

const settings = useSettingsStore();
</script>

<template>
  <div class="flex items-center gap-2 text-white/50 drop-shadow-light">
    <component
      :is="settings.modes.icon === 'line' ? SafezoneLine : SafezoneFill"
      class="w-6 h-6 min-w-6"
    />
    <p>Safezone</p>
  </div>
</template>
