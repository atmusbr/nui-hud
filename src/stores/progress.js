import { defineStore } from "pinia";
import { ref } from "vue";

export const useProgressStore = defineStore("progress", () => {
  const display = ref(false);
  const percentage = ref(101);
  const description = ref("");
  const image = ref("");
  const timeout = ref(5000);
  const interval = ref(0);
  const transition = ref("");

  const reset = () => {
    clearInterval(interval.value);
    interval.value = null;
  };

  const start = () => {
    reset();
    transition.value = "none";
    transition.value = `transform ${timeout.value / 100}ms linear`;
    interval.value = setInterval(() => {
      if (percentage.value > 100) {
        display.value = false;
        return void reset();
      }
      percentage.value++;
    }, timeout.value / 100);
  };

  return {
    display,
    percentage,
    description,
    image,
    timeout,
    interval,
    transition,
    reset,
    start,
  };
});
