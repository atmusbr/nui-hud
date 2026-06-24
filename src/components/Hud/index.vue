<script setup>
import { computed } from "vue";
import { formatNumber } from "@utils/formatNumber";
import { useInfoStore } from "@stores/info";
import { useSettingsStore } from "@stores/settings";
import { theme } from "@stores/theme";
import Killfeed from "@components/Killfeed.vue";
import Star from "@icons/Star.vue";
import Crown from "@icons/Crown.vue";
import Ammo from "@icons/Ammo.vue";
import MicrophoneFill from "@icons/MicrophoneFill.vue";
import MicrophoneLine from "@icons/MicrophoneLine.vue";
import RadioFill from "@icons/RadioFill.vue";
import RadioLine from "@icons/RadioLine.vue";
import PlayersFill from "@icons/PlayersFill.vue";
import PlayersLine from "@icons/PlayersLine.vue";
import UserFill from "@icons/UserFill.vue";
import UserLine from "@icons/UserLine.vue";
import GemstoneFill from "@icons/GemstoneFill.vue";
import GemstoneLine from "@icons/GemstoneLine.vue";

const info = useInfoStore();
const settings = useSettingsStore();

const clock = computed(() => {
  const [h, m] = info.clock;
  const pad = (value) => value.toString().padStart(2, "0");
  return `${pad(h)}:${pad(m)}`;
});

const ammoPad = computed(() =>
  info.weapon.ammo.current >= 100
    ? ""
    : info.weapon.ammo.current >= 10
      ? "0"
      : "00",
);

const iconMap = {
  Microphone: { fill: MicrophoneFill, line: MicrophoneLine },
  Radio: { fill: RadioFill, line: RadioLine },
  Players: { fill: PlayersFill, line: PlayersLine },
  User: { fill: UserFill, line: UserLine },
  Gemstone: { fill: GemstoneFill, line: GemstoneLine },
};

const icon = (name) =>
  iconMap[name][
    ["fill", "line"].includes(settings.modes.icon)
      ? settings.modes.icon
      : "fill"
  ];
</script>

<template>
  <TransitionGroup
    name="top-right"
    tag="div"
    class="absolute top-10 right-10 flex flex-col items-end gap-6"
    appear
  >
    <div class="flex items-center justify-end gap-4" key="main">
      <p class="font-semibold">{{ clock }}</p>
      <component
        :is="settings.info"
        :icon="icon('Gemstone')"
        :text="formatNumber(info.gemstone)"
      />
      <component
        v-if="info.players > 0"
        :is="settings.info"
        :icon="icon('Players')"
        :text="info.players"
      />
      <component
        :is="settings.info"
        :icon="icon('User')"
        :text="formatNumber(info.id)"
      />
    </div>
    <div class="flex items-center justify-end gap-4" key="voice">
      <component
        :is="settings.info"
        :icon="icon('Microphone')"
        :active="info.voice.isTalking"
        icon-lg
        title="Microfone"
        :text="info.voice.distance"
      />
      <Transition name="fade-right" appear>
        <component
          v-if="info.radio !== null"
          :is="settings.info"
          :icon="icon('Radio')"
          icon-lg
          title="Rádio"
          :text="info.radio"
        />
      </Transition>
    </div>
    <div
      v-if="theme.alwaysWanted || info.wantedLevel > 0"
      class="flex items-center gap-2"
      key="wanted"
    >
      <Star
        v-for="i in 5"
        :key="i"
        :class="[
          'size-6',
          info.wantedLevel <= 0 || info.wantedLevel < 5 - i
            ? 'text-white/20'
            : '',
        ]"
      />
    </div>
    <div
      v-if="info.weapon.display"
      class="flex flex-col items-end text-right gap-2 w-96 min-w-96 max-w-96"
      key="weapon"
    >
      <p class="uppercase text-white/50 text-sm">{{ info.weapon.name }}</p>
      <div class="text-right border-r border-white/50 pr-3">
        <p class="text-5xl font-semibold">
          <span class="text-white/50">{{ ammoPad }}</span>
          <span>{{ info.weapon.ammo.current }}</span>
        </p>
        <div
          class="text-sm rounded-l flex items-center justify-end gap-1 text-white/50"
        >
          {{ info.weapon.ammo.stored }}
          <Ammo class="w-3 h-3" />
        </div>
      </div>
    </div>
    <div
      v-if="settings.experience.display"
      class="flex items-center gap-2"
      key="battlepass-xp"
    >
      <Star class="size-5 text-amber-500" />
      <p
        class="font-extrabold text-xl [text-shadow:-0.125rem_0_rgb(0_0_0/0.25),0_0.125rem_rgb(0_0_0/0.25),0.125rem_0_rgb(0_0_0/0.25),0_-0.125rem_rgb(0_0_0/0.25)] drop-shadow-light"
        key="battlepass"
      >
        +{{ settings.experience.amount }} XP
      </p>
    </div>
    <div
      v-if="settings.battlepass.display"
      class="flex items-center gap-2"
      key="battlepass-level"
    >
      <Crown class="size-5 text-amber-500" />
      <p
        class="font-extrabold text-xl [text-shadow:-0.125rem_0_rgb(0_0_0/0.25),0_0.125rem_rgb(0_0_0/0.25),0.125rem_0_rgb(0_0_0/0.25),0_-0.125rem_rgb(0_0_0/0.25)] drop-shadow-light"
        key="battlepass"
      >
        +{{ settings.battlepass.amount }}
      </p>
    </div>
    <Killfeed key="killfeed" />
  </TransitionGroup>
</template>
