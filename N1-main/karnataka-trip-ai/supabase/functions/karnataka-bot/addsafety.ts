export const SAFETY_ALERTS: Record<string, string[]> = {
  waterfall: [
    "Rocks can be very slippery — avoid going too close to the edge.",
    "Water flow is strong during monsoon — avoid swimming.",
    "Wear proper footwear as trails may be muddy.",
  ],
  forest: [
    "Wild animals may be present — do not trek alone.",
    "Carry a torch; some paths get dark early.",
    "Avoid making loud noises; it can attract animals.",
  ],
  wildlife: [
    "This region is known for elephant movement — avoid night travel.",
    "Do not feed animals.",
    "Maintain safe distance from any wildlife.",
  ],
  beach: [
    "High tides in the evening — avoid deep water.",
    "Keep your belongings safe from monkeys and stray animals.",
  ],
  trek: [
    "Steep trails — suitable for experienced trekkers only.",
    "Carry enough water and wear proper shoes.",
    "Do not attempt the trek after sunset.",
  ],
  ghat: [
    "Sharp turns — drive carefully.",
    "Fog reduces visibility during early morning.",
  ],
};

export function getSafetyAlertsForPlace(place: string) {
  place = place.toLowerCase();

  // Waterfalls
  if (
    place.includes("waterfall") ||
    place.includes("falls") ||
    place.includes("fall")
  ) {
    return SAFETY_ALERTS.waterfall;
  }

  // Forest / National Parks
  if (
    place.includes("forest") ||
    place.includes("national park") ||
    place.includes("wildlife sanctuary")
  ) {
    return SAFETY_ALERTS.forest;
  }

  // Wildlife specific
  if (
    place.includes("wildlife") ||
    place.includes("safari") ||
    place.includes("tiger reserve") ||
    place.includes("elephant")
  ) {
    return SAFETY_ALERTS.wildlife;
  }

  // Beaches
  if (
    place.includes("beach") ||
    place.includes("shore") ||
    place.includes("coast")
  ) {
    return SAFETY_ALERTS.beach;
  }

  // Trekking / Hills / Peaks
  if (
    place.includes("trek") ||
    place.includes("trekking") ||
    place.includes("hill") ||
    place.includes("peak")
  ) {
    return SAFETY_ALERTS.trek;
  }

  // Ghats / Mountain roads
  if (
    place.includes("ghat") ||
    place.includes("mountain road") ||
    place.includes("hairpin bend")
  ) {
    return SAFETY_ALERTS.ghat;
  }

  return [];
}
