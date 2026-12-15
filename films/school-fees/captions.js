// School fees: captions + duration, shared by every storyboard version of this film (each version links ./captions.js here).
// CUES: [text as shown on screen, onset in s from audio/words.json]. Numbers are written as on screen (₹1,00,000),
// not as spoken ("ek lakh rupaye"). LINE_ENDS: where the voice pauses (audio/lines.json t1), so a cue ends early there.
// Draft a new film's file with:  engine/pe cues <film>
export const DUR = 59.6;
export const CUES = [
  ['Ek private school har bacche se', 0.0], ['saalana ₹1,00,000 fees leta hai,', 2.0], ['lekin kya maalik saara paisa', 4.68], ['ghar le jaata hai?', 6.38],
  ['Maan lo tumne Tier-2 shehar mein', 7.8], ['₹20 crore lagakar', 9.9], ['1,500 seats ka CBSE school khola.', 11.52],
  ['Ek bacche ki ₹1,00,000 fees mein se', 16.0], ['pehle teachers aur staff ki salary ke', 18.68], ['₹55,000 gaye.', 20.72], ['Ab haath mein ₹45,000.', 22.34],
  ['Phir school bus, bijli, labs', 24.52], ['aur maintenance ke ₹25,000 nikle.', 26.68], ['Ab haath mein ₹20,000.', 29.04],
  ['Iske baad building loan ki EMI ke', 31.36], ['₹12,000 kate.', 33.46], ['Ab haath mein sirf ₹8,000.', 35.06],
  ['Papa ne hairan hokar poocha,', 37.54], ['"Matlab ₹8,000 hi bache?"', 39.38], ['Haan, ulta hai.', 41.54],
  ['Kanoon ke hisaab se school ek', 43.2], ['non-profit trust hota hai,', 45.04], ['tum seedha profit nahi nikaal sakte.', 46.86],
  ['Upar se 800 se 1,000 bacche', 48.86], ['jutaane mein 5 saal lag jaate hain.', 51.16],
  ['Asli wealth fees se nahi,', 53.66], ['campus ki zameen ki', 55.6], ['badhti keemat se banti hai.', 56.78],
];
export const LINE_ENDS = [4.3, 7.2, 14.58, 21.98, 24.24, 29.04, 31.08, 34.68, 37.18, 41.12, 42.82, 46.56, 48.52, 53.28, 58.26];
