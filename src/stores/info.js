import { defineStore } from "pinia";
import { ref, computed } from "vue";

export const useInfoStore = defineStore("info", () => {
  const health = ref(0);
  const armor = ref(0);
  const hunger = ref(0);
  const thirst = ref(0);
  const oxygen = ref({ display: false, value: 0 });
  const stress = ref(0);
  const luck = ref(0);
  const dexterity = ref(0);
  const repose = ref([0, 0]);
  const voice = ref({ distance: "NORMAL", isTalking: false });
  const radio = ref(null);
  const radioList = ref([]);
  const clock = ref([0, 0]);
  const id = ref(0);
  const players = ref(0);
  const gemstone = ref(0);
  const wanted = ref([0, 0]);
  const safezone = ref(false);
  const weapon = ref({
    display: false,
    name: "",
    ammo: { current: 0, stored: 0 },
  });
  const location = ref({ top: "", bottom: "" });
  const coupon = ref({
    display: false,
    name: "",
    description: "",
    expiresAt: "",
  });

  const hideCoupon = () => {
    coupon.value.display = false;
  };

  const wantedLevel = computed(() =>
    wanted.value.length > 0 && wanted.value[0] > 0
      ? Math.min(
          Math.max((wanted.value[0] / wanted.value[1]) * 100 * 0.05, 0),
          100,
        )
      : 0,
  );
  const luckPercentage = computed(() =>
    Math.min(Math.max(luck.value * (100 / 3600), 0), 100),
  );
  const dexterityPercentage = computed(() =>
    Math.min(Math.max(dexterity.value * (100 / 3600), 0), 100),
  );
  const reposePercentage = computed(() =>
    repose.value.length > 0 && repose.value[0] > 0
      ? Math.min(Math.max((repose.value[0] / repose.value[1]) * 100, 0), 100)
      : 0,
  );

  return {
    health,
    armor,
    hunger,
    thirst,
    oxygen,
    stress,
    luck,
    dexterity,
    repose,
    voice,
    radio,
    radioList,
    clock,
    id,
    players,
    gemstone,
    wanted,
    safezone,
    weapon,
    location,
    coupon,
    hideCoupon,
    wantedLevel,
    luckPercentage,
    dexterityPercentage,
    reposePercentage,
  };
});
