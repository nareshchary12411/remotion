// ALL timing lives here. Times are ABSOLUTE seconds in the voice-over.
// Mapped by matching every script sentence to the pauses in your WAV.
export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const VO_SEC = 108.24;               // actual voice-over length
export const TOTAL_FRAMES = Math.ceil(VO_SEC * FPS); // 3248
export const f = (s: number) => Math.round(s * FPS);

const L: [string, number][] = [
  ['hook1', 0], ['hook2', 2.73], ['hook3', 7.29], ['title', 8.6],
  ['step1', 15.9], ['step2', 23.33], ['step3', 30.2], ['step4', 39.58],
  ['step5', 47.73], ['step6', 54.79], ['step7', 62.8], ['step8', 68.33],
  ['fin1', 74.94],
  ['secret1', 78.18], ['secret2', 82.84], ['secret3', 87.0], ['secret4', 91.03],
  ['secret5', 94.79], ['secret6', 99.08], ['fin2', 104.14],
];
export type SceneKey =
  | 'hook1' | 'hook2' | 'hook3' | 'title' | 'step1' | 'step2' | 'step3' | 'step4'
  | 'step5' | 'step6' | 'step7' | 'step8' | 'fin1' | 'secret1' | 'secret2'
  | 'secret3' | 'secret4' | 'secret5' | 'secret6' | 'fin2';
export const SCENES = {} as Record<SceneKey, {start: number; end: number}>;
L.forEach(([k, s], i) => {
  SCENES[k as SceneKey] = {start: s, end: i + 1 < L.length ? L[i + 1][1] : VO_SEC};
});
export const SCENE_ORDER = L.map(([k]) => k as SceneKey);

// Sound effects: [absolute time (s), file (public/ai-roadmap/audio/<name>.wav), volume 0..1]
export type Cue = [number, string, number];
export const SFX: Cue[] = [
  // hook
  [0.0, 'digital_rise', 0.55], [1.03, 'hit', 0.8], [1.1, 'pop', 0.6],
  [2.7, 'whoosh', 0.55], [3.0, 'pop', 0.4], [3.45, 'pop', 0.4], [3.9, 'pop', 0.4], [4.35, 'pop', 0.4],
  [5.2, 'digital_rise', 0.45], [6.3, 'downer', 0.6],
  [7.25, 'whoosh_back', 0.6], [7.5, 'swipe', 0.5], [8.1, 'ding', 0.4],
  // title
  [8.55, 'impact', 0.55], [10.9, 'hit', 0.5], [11.3, 'pop', 0.5], [11.6, 'pop', 0.4], [12.0, 'pop', 0.4], [12.3, 'pop', 0.4],
  [13.5, 'glitch', 0.4], [14.4, 'notify', 0.5], [15.1, 'rise', 0.5],
  // step 1
  [15.85, 'swipe', 0.6], [16.05, 'hit', 0.6], [16.9, 'pop', 0.5], [17.5, 'pop', 0.5], [18.1, 'pop', 0.5],
  [18.95, 'whoosh', 0.35], [19.2, 'click', 0.5], [19.65, 'click', 0.5], [20.1, 'click', 0.5], [20.55, 'click', 0.5], [21.0, 'click', 0.5], [21.45, 'click', 0.5],
  [21.95, 'glitch', 0.5], [22.15, 'downer', 0.7], [22.2, 'impact', 0.4],
  // step 2
  [23.28, 'whoosh', 0.6], [23.5, 'hit', 0.6], [24.6, 'keyboard', 0.5], [25.4, 'pop', 0.5], [26.0, 'pop', 0.5],
  [26.85, 'swipe', 0.5], [28.2, 'rise', 0.4], [29.2, 'success', 0.6],
  // step 3
  [30.15, 'swipe', 0.6], [30.4, 'hit', 0.6], [31.95, 'digital_rise', 0.5], [33.9, 'pop', 0.6], [35.1, 'whoosh_back', 0.5],
  [36.3, 'click', 0.6], [36.5, 'rise', 0.4], [37.9, 'sparkle', 0.7], [38.0, 'impact', 0.4],
  // step 4
  [39.5, 'whoosh', 0.6], [39.75, 'hit', 0.6], [40.8, 'keyboard', 0.4], [41.7, 'pop', 0.5],
  [42.75, 'digital_rise', 0.5], [45.15, 'click', 0.5], [46.4, 'notify', 0.55], [47.0, 'success', 0.5],
  // step 5
  [47.65, 'swipe', 0.6], [47.92, 'hit', 0.6], [48.9, 'keyboard', 0.5], [49.85, 'pop', 0.5], [50.75, 'impact', 0.4],
  [51.9, 'digital_rise', 0.5], [53.4, 'whoosh_back', 0.4], [54.2, 'ding', 0.6],
  // step 6
  [54.75, 'whoosh', 0.6], [54.98, 'hit', 0.6], [56.08, 'impact', 0.7], [57.0, 'pop', 0.5], [57.9, 'pop', 0.5], [58.6, 'pop', 0.5],
  [59.55, 'click', 0.5], [60.55, 'click', 0.5], [61.55, 'unlock', 0.6],
  // step 7
  [62.75, 'swipe', 0.6], [62.97, 'hit', 0.6], [63.85, 'pop', 0.5], [64.45, 'pop', 0.5], [65.05, 'pop', 0.5],
  [67.15, 'click', 0.7], [67.35, 'success', 0.6],
  // step 8
  [68.28, 'whoosh', 0.6], [68.5, 'hit', 0.6], [69.3, 'pop', 0.5], [69.9, 'pop', 0.5], [70.5, 'pop', 0.5],
  [71.0, 'notify', 0.5], [72.55, 'whoosh_back', 0.4], [73.9, 'impact', 0.5],
  // finale 1
  [74.9, 'whoosh', 0.6], [75.1, 'confetti', 0.8], [75.75, 'success', 0.7], [77.3, 'rise', 0.5], [78.0, 'unlock', 0.7],
  // secrets
  [78.15, 'swipe', 0.5], [78.5, 'pop', 0.5], [80.8, 'hit', 0.5],
  [82.8, 'swipe', 0.5], [83.3, 'keyboard', 0.5], [85.6, 'notify', 0.55],
  [86.95, 'swipe', 0.5], [87.4, 'pop', 0.5], [88.0, 'tick', 0.6], [89.3, 'click', 0.6],
  [91.0, 'swipe', 0.5], [91.4, 'keyboard', 0.5], [93.55, 'whoosh', 0.5],
  [94.75, 'swipe', 0.5], [95.5, 'hit', 0.5], [97.3, 'impact', 0.6], [98.5, 'sparkle', 0.5],
  [99.05, 'swipe', 0.5], [99.6, 'pop', 0.4], [100.3, 'pop', 0.4], [101.0, 'pop', 0.4], [101.7, 'pop', 0.4], [103.0, 'success', 0.7],
  // end
  [104.1, 'whoosh', 0.6], [104.3, 'sparkle', 0.6], [106.0, 'notify', 0.5], [106.6, 'ding', 0.5],
];
