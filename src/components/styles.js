export const styles = {
  "Soft arch": [
    0.19,
    "Follow your natural brow line. Lift gently at the outer third and taper the tail.",
  ],
  "High arch": [
    0.29,
    "Brush the hairs upward. Define a peak above the outer iris, then soften the tail.",
  ],
  Straight: [
    0.08,
    "Fill lightly under the arch. Keep the tail nearly level with the front.",
  ],
  Rounded: [
    0.22,
    "Blend the peak into a smooth curve. Use short, light strokes at the front.",
  ],
};
export const matches = {
  Oval: [
    "Soft arch",
    "A gentle lift follows the balance between your face length and width.",
  ],
  Round: [
    "High arch",
    "A more pronounced peak adds vertical definition to a shorter outline.",
  ],
  Square: ["Rounded", "A smooth curve contrasts with a broader jawline."],
  Heart: ["Rounded", "A curved tail echoes the taper from forehead to chin."],
  Diamond: [
    "Soft arch",
    "A subtle bend keeps the focus near your eyes and complements wider cheeks.",
  ],
  Triangle: [
    "Soft arch",
    "A fuller front with a gentle lift adds emphasis above a wider jaw.",
  ],
  Oblong: ["Straight", "A flatter line emphasizes width along the eyes."],
};
// Local coordinates run from the inner to the outer brow.
export function guide(name) {
  const h = styles[name][0] * 100;
  return name === "Rounded"
    ? "M0 0 Q53 -42 100 -2"
    : "M0 0 Q32 " + -h * 0.6 + " 62 " + -h + " Q73 " + (-h - 3) + " 100 -2";
}
