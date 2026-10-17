<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import { useHudPreview } from "@composables/useHudPreview";
import SkullFill from "@icons/SkullFill.vue";
import SkullLine from "@icons/SkullLine.vue";
import DeathFill from "@icons/DeathFill.vue";
import DeathLine from "@icons/DeathLine.vue";

const settings = useSettingsStore();
const { killfeed: toasts } = useHudPreview();
</script>

<template>
  <div class="w-full">
    <TransitionGroup
      name="top-right"
      tag="ul"
      class="flex flex-col items-end gap-1 z-[9999] pointer-events-none"
      appear
    >
      <li
        v-for="toast in toasts"
        :key="toast.id"
        class="flex items-center gap-2 bg-from/80 py-1 px-3 rounded-md"
      >
        <p class="text-sm whitespace-nowrap">{{ toast.killer }}</p>
        <component
          :is="
            settings.modes.icon === 'line'
              ? toast.victim
                ? DeathLine
                : SkullLine
              : toast.victim
                ? DeathFill
                : SkullFill
          "
          :class="[
            'size-4 min-w-4',
            theme.grayscale ? 'text-white/50' : 'text-main',
          ]"
        />
        <p v-if="toast.victim" class="text-sm whitespace-nowrap">{{
          toast.victim
        }}</p>
      </li>
    </TransitionGroup>
  </div>
</template>
