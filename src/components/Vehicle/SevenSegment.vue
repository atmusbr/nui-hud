<script setup>
import { computed } from "vue";
const props = defineProps({ value: { type: String, default: "" } });
const segments = { a: "1.8,0.5 10.2,0.5 8.6,2.1 3.4,2.1", b: "11.5,1.8 11.5,8.6 10.7,9.4 9.9,8.4 9.9,3.4", c: "11.5,11.4 11.5,18.2 9.9,16.6 9.9,11.6 10.7,10.6", d: "3.4,17.9 8.6,17.9 10.2,19.5 1.8,19.5", e: "0.5,11.4 1.3,10.6 2.1,11.6 2.1,16.6 0.5,18.2", f: "0.5,1.8 2.1,3.4 2.1,8.4 1.3,9.4 0.5,8.6", g: "2.2,10 3.4,9.1 8.6,9.1 9.8,10 8.6,10.9 3.4,10.9" };
const digitSegments = { 0: "abcdef", 1: "bc", 2: "abdeg", 3: "abcdg", 4: "bcfg", 5: "acdfg", 6: "acdefg", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g" };
const active = computed(() => [...props.value].map(char => digitSegments[char] || ""));
</script>
<template>
  <svg class="h-9 w-full" :viewBox="`-1 0 ${15 * active.length} 20`" fill="currentColor" aria-hidden="true">
    <g v-for="(value, index) in active" :key="index" :transform="`translate(${15 * index + 1} 0) skewX(-6)`">
      <polygon v-for="(points, key) in segments" :key="key" :points="points" :class="value.includes(key) ? 'opacity-100' : 'opacity-15'" />
    </g>
  </svg>
</template>
