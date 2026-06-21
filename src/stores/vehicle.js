import { defineStore } from "pinia";
import { ref } from "vue";

export const useVehicleStore = defineStore("vehicle", () => ({
  display: ref(false),
  speed: ref(0),
  gear: ref(0),
  rpm: ref(0),
  fuel: ref(0),
  nitro: ref(0),
  engine: ref(1000),
  doors: ref(false),
  seatbelt: ref(false),
}));
