import { onBeforeUnmount, ref, watch } from "vue";

export function useAnimatedSpeed(source) {
  const displaySpeed = ref(0);
  let animationFrame = null;

  const animate = (nextValue) => {
    const target = Math.max(0, Math.round(Number(nextValue) || 0));
    const start = displaySpeed.value;

    if (animationFrame !== null) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }

    if (start === target) return;

    const duration = Math.min(220, Math.max(90, Math.abs(target - start) * 12));
    let startedAt = null;

    const tick = (timestamp) => {
      startedAt ??= timestamp;
      const progress = Math.min((timestamp - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      displaySpeed.value = Math.round(start + (target - start) * eased);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      } else {
        displaySpeed.value = target;
        animationFrame = null;
      }
    };

    animationFrame = requestAnimationFrame(tick);
  };

  watch(source, animate, { immediate: true });

  onBeforeUnmount(() => {
    if (animationFrame !== null) cancelAnimationFrame(animationFrame);
  });

  return displaySpeed;
}
