<script setup>
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import useColors from "@utils/useColors";
const { hexToRgb, luminance, darkenColor } = useColors;

const settings = useSettingsStore();

const groupName = (key) => theme.value.groups[key]?.Name ?? key;

const hashColor = (key) => {
  const rgb = hexToRgb(
    (function (str) {
      let hash = 0;
      for (let i = 0; i < str.length; i++)
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
      let color = "#";
      for (let i = 0; i < 3; i++)
        color += ((hash >> (8 * i)) & 255).toString(16).padStart(2, "0");
      return color;
    })(key),
  );
  return rgb ? [rgb.r, rgb.g, rgb.b] : [255, 255, 255];
};

const barColor = (key) => {
  const rgb = hashColor(key);
  const result =
    luminance(...rgb) < 125
      ? (function (r, g, b, percent) {
          const factor = percent / 100;
          const value = (x) =>
            Math.max(0, Math.min(255, Math.floor(x + (255 - x) * factor)));
          return { r: value(r), g: value(g), b: value(b) };
        })(...rgb, 20)
      : darkenColor(...rgb, 20);
  return [result.r, result.g, result.b];
};

const percentage = (value) =>
  settings.domination.max <= 0
    ? 0
    : Math.min(100, Math.max(0, (value / settings.domination.max) * 100));
</script>

<template>
  <div class="space-y-1.5">
    <div
      v-for="(value, key) in settings.domination.list"
      :key="key"
      class="bg-main w-52 rounded overflow-hidden"
      :style="{ '--main': hashColor(key).join(' ') }"
    >
      <div
        class="relative flex items-center justify-between gap-4 h-full py-2 px-3"
        :style="{ color: luminance(...hashColor(key)) > 128 ? '#000' : '#fff' }"
      >
        <div
          class="absolute top-0 left-0 h-full z-0"
          :style="{
            width: percentage(value) + '%',
            backgroundColor: `rgb(${barColor(key)})`,
          }"
        ></div>
        <span class="flex-1 relative z-10 text-sm font-medium truncate">{{
          groupName(key)
        }}</span>
        <span class="relative z-10 text-sm font-medium">{{ value }} Pts</span>
      </div>
    </div>
  </div>
</template>
