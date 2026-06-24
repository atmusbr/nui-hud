<script setup>
import { ref, computed, watch, onBeforeUnmount } from "vue";
import { useInfoStore } from "@stores/info";
import { useSettingsStore } from "@stores/settings";

const info = useInfoStore();
const settings = useSettingsStore();

// Dimensões do card via ResizeObserver (elemento é renderizado condicionalmente)
const cardRef = ref(null);
const cardW = ref(0);
const cardH = ref(0);

let ro = null;
watch(
  cardRef,
  (el) => {
    ro?.disconnect();
    ro = null;
    if (el && "ResizeObserver" in window) {
      ro = new ResizeObserver(([entry]) => {
        const r = entry.contentBoxSize?.[0] ?? entry.contentRect;
        cardW.value = r.inlineSize ?? r.width;
        cardH.value = r.blockSize ?? r.height;
      });
      ro.observe(el);
    }
  },
  { flush: "post" },
);
onBeforeUnmount(() => ro?.disconnect());

// Paths do formato de cupom (aba + corpo)
const paths = computed(() => {
  if (!cardW.value || !cardH.value) return ["", ""];

  const tabW = 50;
  const bodyW = cardW.value - 58;
  const h = cardH.value;

  const tabRound = [true, false, false, true];
  const bodyRound = [false, true, true, false];

  const rTab = Math.min(15, Math.min(tabW, h) / 2);
  const rBody = Math.min(15, Math.min(bodyW, h) / 2);

  const [tTL, tTR, tBR, tBL] = tabRound;
  const [bTL, bTR, bBR, bBL] = bodyRound;

  const tab = `
            M ${tTL ? rTab : 0}, 0
            L ${tTR ? tabW - rTab : tabW}, 0
            ${tTR ? `Q ${tabW - rTab}, ${rTab}, ${tabW}, ${rTab}` : ""}
            L ${tabW}, ${tBR ? h - rTab : h}
            ${tBR ? `Q ${tabW - rTab}, ${h - rTab}, ${tabW - rTab}, ${h}` : ""}
            L ${tBL ? rTab : 0}, ${h}
            ${tBL ? `Q ${rTab}, ${h - rTab}, 0, ${h - rTab}` : ""}
            L 0, ${tTL ? rTab : 0}
            ${tTL ? `Q ${rTab}, ${rTab}, ${rTab}, 0` : ""}
            Z
        `
    .trim()
    .replace(/\s+/g, " ");

  const body = `
            M ${bTL ? rBody : 0}, 0
            L ${bTR ? bodyW - rBody : bodyW}, 0
            ${bTR ? `Q ${bodyW - rBody}, ${rBody}, ${bodyW}, ${rBody}` : ""}
            L ${bodyW}, ${bBR ? h - rBody : h}
            ${bBR ? `Q ${bodyW - rBody}, ${h - rBody}, ${bodyW - rBody}, ${h}` : ""}
            L ${bBL ? rBody : 0}, ${h}
            ${bBL ? `Q ${rBody}, ${h - rBody}, 0, ${h - rBody}` : ""}
            L 0, ${bTL ? rBody : 0}
            ${bTL ? `Q ${rBody}, ${rBody}, ${rBody}, 0` : ""}
            Z
        `
    .trim()
    .replace(/\s+/g, " ");

  return [tab, body];
});

// Contagem regressiva pelo expiresAt
const remaining = ref("");
const expiresAt = ref(new Date(info.coupon.expiresAt));
let timer = null;

function breakdown(total) {
  const days = Math.floor(total / 86400);
  total %= 86400;
  const hours = Math.floor(total / 3600);
  total %= 3600;
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return { days, hours, minutes, seconds };
}

function tick() {
  const now = new Date();
  const diff = Math.abs(
    Math.floor((now.getTime() - expiresAt.value.getTime()) / 1000),
  );
  const s = breakdown(diff);

  if (s.days > 0) remaining.value = `${s.days} dia${s.days > 1 ? "s" : ""}`;
  else if (s.hours > 0)
    remaining.value = `${s.hours} hora${s.hours > 1 ? "s" : ""}`;
  else if (s.minutes > 0)
    remaining.value = `${s.minutes} minuto${s.minutes > 1 ? "s" : ""}`;
  else if (s.seconds > 0)
    remaining.value = `${s.seconds} segundo${s.seconds > 1 ? "s" : ""}`;

  if (s.days <= 0 && s.hours <= 0 && s.minutes <= 0 && s.seconds <= 0) {
    info.hideCoupon();
    clearInterval(timer);
  }
}

function startTimer() {
  tick();
  timer = setInterval(tick, 1000);
}

watch(
  () => info.coupon.expiresAt,
  (val) => {
    expiresAt.value = new Date(val);
    startTimer();
  },
);

if (new Date() < expiresAt.value) startTimer();
else {
  clearInterval(timer);
  info.hideCoupon();
}

onBeforeUnmount(() => clearInterval(timer));
</script>

<template>
  <TransitionGroup
    name="middle-left"
    tag="div"
    class="absolute top-1/2 left-6 -translate-y-1/2 flex flex-col gap-6"
  >
    <div
      v-if="settings.display && info.coupon.display"
      ref="cardRef"
      key="coupon"
      class="relative flex items-center gap-2 bounce -rotate-3"
    >
      <div class="absolute top-0 left-0 z-0 flex items-stretch">
        <svg
          width="50"
          :height="Math.max(0, cardH)"
          :viewBox="`0 0 50 ${Math.max(0, cardH)}`"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path class="fill-main" :d="paths[0]" />
        </svg>
        <svg
          :width="Math.max(0, cardW - 58)"
          :height="Math.max(0, cardH)"
          :viewBox="`0 0 ${Math.max(0, cardW - 56)} ${Math.max(0, cardH)}`"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient
              id="coupon_border"
              x1="0"
              y1="0"
              x2="100%"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stop-color="rgb(var(--main))" stop-opacity="0" />
              <stop offset="1" stop-color="rgb(var(--main))" />
            </linearGradient>
            <linearGradient
              id="coupon_background"
              x1="0"
              y1="0"
              x2="100%"
              y2="0"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0" stop-color="rgb(var(--main))" stop-opacity="0" />
              <stop offset="1" stop-color="rgb(var(--main))" />
            </linearGradient>
          </defs>
          <path
            fill-opacity=".25"
            fill="url(#coupon_background)"
            stroke-width="2"
            :d="paths[1]"
          />
          <path
            class="fill-[#0E1013]"
            fill-opacity=".65"
            stroke="url(#coupon_border)"
            stroke-width="2"
            :d="paths[1]"
          />
        </svg>
      </div>

      <img
        :src="'images/logo.png'"
        class="absolute top-1/2 left-3 -translate-y-1/2 rotate-90 size-8 object-contain object-center"
      />

      <div class="relative z-10 pl-14">
        <div class="text-center py-3 pl-6 pr-9">
          <p class="font-light text-xs">USE O CUPOM</p>
          <h2 class="font-semibold text-4xl text-main tracking-tight">{{
            info.coupon.name
          }}</h2>
          <p class="font-light leading-4 text-xs">{{
            info.coupon.description
          }}</p>
        </div>
      </div>

      <p
        class="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs drop-shadow-light"
      >
        (F11 para fechar)
      </p>
    </div>
  </TransitionGroup>
</template>
