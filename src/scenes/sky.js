// The light of the first scene at three times of day. Always soft, never dark.
// Colours run from the horizon up, then the water. `rise` is where the sun starts, rests and ends, above the water.
// `still` is where it stays for people who ask for less movement. `open` is where the next page opens from, and how big.
const phone = matchMedia('(max-width: 700px)').matches
const top = phone ? 0.18 : 0.13 // how far down the afternoon sun and the moon sit, clear of the menu and the words
const corner = `86% ${top * 100}%`
const high = 0.68 - top
const low = phone ? -0.07 : -0.11

const skies = {
  morning: {
    colours: ['255,226,190', '250,206,186', '219,212,226', '255,240,222', '255,214,146', '244,205,184', '246,226,206'],
    glow: [0.34, 0.17, 0.02],
    x: 0.5,
    size: 1,
    rise: [-0.12, 0.02, 0.2],
    still: 0.16,
    open: { at: '50% 48%', size: 1 },
  },
  afternoon: {
    colours: ['252,244,224', '216,233,236', '178,211,230', '255,253,247', '255,224,140', '172,212,216', '208,231,226'],
    glow: [0.13, 0.1, 0],
    x: 0.86,
    size: 0.42,
    rise: [high, high, high],
    still: high,
    open: { at: corner, size: 0.7 },
  },
  evening: {
    colours: ['255,206,178', '238,192,204', '192,184,220', '252,224,228', '249,160,132', '212,176,200', '226,202,216'],
    glow: [0.22, 0.04, 0],
    x: 0.5,
    size: 1,
    rise: [low, low, -0.24],
    still: low,
    open: { at: corner, size: 0.42 }, // the moon
    moon: 0.5 - top,
  },
}

export const sky = skies[document.documentElement.dataset.sky] || skies.morning
