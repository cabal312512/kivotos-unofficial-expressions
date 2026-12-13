/* Kivotos Seasonal Module — Complete Jingle Bells 2-Voice Music-Box Engine
 * Completely isolated from app.js/style.css.
 *
 * Structure (F Major, exact 12-TET concert pitch):
 *   - Manual Opening (6 clean sheet-music phrases = Chorus Lines 1 & 2, relaxed rhythm):
 *       Line 1: 3 3 3- | 3 3 3- | 3 5 1. 2 3-
 *               ("Jingle bells" | "Jingle bells" | "Jingle all the way!")
 *       Line 2: 4 4 4 4 | 4 3 3 3 | 3 2 2 3 2- 5-
 *               ("Oh what fun it" | "is to ride in" | "one-horse open sleigh, hey!")
 *   - Completing all 6 pops unlocks the Full 2-Voice Auto-Performance (40 bars, ~52s):
 *       1) Chorus Lines 3 & 4 (8 bars — completes the opening chorus)
 *       2) Full Verse: "Dashing through the snow..." (16 bars, authentic classic melody + rich 2nd voice)
 *       3) Full Final Chorus: all 4 lines (16 bars, ending with gentle ritardando & rolled F-major harp chord)
 *   - Uses a chunked phrase-by-phrase Web Audio lookahead scheduler anchored to audioCtx.currentTime
 *     (sample-accurate timing with only ~15–20 active oscillators at any moment).
 */
(() => {
  "use strict";

  // Exact 12-TET concert pitches (F Major: 1=F, 2=G, 3=A, 4=Bb, 5=C, 6=D, 7=E; plus B4 for G7)
  const N = {
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    G4: 392.0,
    A4: 440.0,
    Bb4: 466.16,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880.0,
    Bb5: 932.33,
    C6: 1046.5,
    D6: 1174.66,
  };

  // Manual Opening: Chorus Lines 1 & 2 phrased in 6 clean, unhurried bars/clauses (q = 0.165s = BEAT/2, h = 0.33s)
  // Zero frantic short notes; "3 2 2 3 2- 5-" stays unified in Pop #6 with no awkward mid-phrase split.
  // Each note: [freqHz, offsetSec, durationSec]
  const OPENING_PHRASES = [
    // 1. "Jin-gle bells!" (3 3 3—)
    [[N.A5, 0.0, 0.22], [N.A5, 0.165, 0.22], [N.A5, 0.33, 0.44]],
    // 2. "Jin-gle bells!" (3 3 3—)
    [[N.A5, 0.0, 0.22], [N.A5, 0.165, 0.22], [N.A5, 0.33, 0.44]],
    // 3. "Jin-gle all the way!" (3 5 1· 2 3—)
    [[N.A5, 0.0, 0.22], [N.C6, 0.165, 0.22], [N.F5, 0.33, 0.3], [N.G5, 0.555, 0.16], [N.A5, 0.67, 0.52]],
    // 4. "Oh, what fun it" (4 4 4 4)
    [[N.Bb5, 0.0, 0.22], [N.Bb5, 0.165, 0.22], [N.Bb5, 0.33, 0.22], [N.Bb5, 0.495, 0.32]],
    // 5. "is to ride in" (4 3 3 3 — merged double eighth into one clean quarter)
    [[N.Bb5, 0.0, 0.22], [N.A5, 0.165, 0.22], [N.A5, 0.33, 0.22], [N.A5, 0.495, 0.32]],
    // 6. "one-horse o-pen sleigh, hey!" (3 2 2 3 2— 5—)
    [[N.A5, 0.0, 0.22], [N.G5, 0.165, 0.22], [N.G5, 0.33, 0.22], [N.A5, 0.495, 0.22], [N.G5, 0.66, 0.36], [N.C6, 0.99, 0.52]],
  ];

  // Auto-played Finale Tempo: crisp, lively music-box (~182 BPM subdivision, 1 quarter beat = 0.330s)
  const BEAT = 0.33;

  // Reusable rich 2-voice Chorus blocks (F Major, 4/4)
  const CHORUS_LINE_1 = {
    // Bars 1–4: "Jingle bells, Jingle bells, Jingle all the way!"
    beats: 16,
    sleighBeats: [0, 4, 8, 12],
    melody: [
      [N.A5, 0.0, 0.92, 1.02], [N.A5, 1.0, 0.92, 0.98], [N.A5, 2.0, 1.85, 1.05],
      [N.A5, 4.0, 0.92, 1.02], [N.A5, 5.0, 0.92, 0.98], [N.A5, 6.0, 1.85, 1.05],
      [N.A5, 8.0, 0.92, 1.0], [N.C6, 9.0, 0.96, 1.06], [N.F5, 10.0, 1.44, 0.98], [N.G5, 11.5, 0.48, 0.94],
      [N.A5, 12.0, 3.45, 1.06],
      // Delicate sparkling celesta arpeggio filling the held "way!"
      [N.F5, 13.5, 0.65, 0.44], [N.A5, 14.0, 0.65, 0.46], [N.C6, 14.5, 0.9, 0.5],
    ],
    harmony: [
      [N.F4, 0.0, 1.9, 0.92], [N.C5, 0.0, 1.0, 0.82], [N.F5, 0.0, 1.0, 0.72],
      [N.C5, 1.0, 0.95, 0.78], [N.F5, 1.0, 0.95, 0.7],
      [N.A4, 2.0, 1.75, 0.84], [N.F5, 2.0, 1.75, 0.76], [N.C5, 3.0, 0.9, 0.7],
      [N.F4, 4.0, 1.9, 0.92], [N.C5, 4.0, 1.0, 0.82], [N.F5, 4.0, 1.0, 0.72],
      [N.C5, 5.0, 0.95, 0.78], [N.F5, 5.0, 0.95, 0.7],
      [N.A4, 6.0, 1.75, 0.84], [N.F5, 6.0, 1.75, 0.76], [N.C5, 7.0, 0.9, 0.7],
      [N.F4, 8.0, 1.9, 0.9], [N.C5, 8.0, 0.95, 0.8],
      [N.A4, 9.0, 0.95, 0.82], [N.F5, 9.0, 0.95, 0.74],
      [N.F4, 10.0, 1.9, 0.9], [N.A4, 10.0, 1.4, 0.8], [N.C5, 10.0, 1.4, 0.74], [N.C5, 11.0, 0.9, 0.72],
      [N.F4, 12.0, 3.3, 0.92], [N.C5, 12.0, 3.1, 0.82], [N.F5, 12.0, 2.1, 0.74], [N.A4, 15.0, 0.9, 0.72],
    ],
  };

  const CHORUS_LINE_2_HALF_CADENCE = {
    // Bars 5–8: "Oh what fun it is to ride in a one-horse open sleigh, hey!" (G7 -> C7)
    beats: 16,
    sleighBeats: [0, 4, 8, 12],
    melody: [
      [N.Bb5, 0.0, 0.92, 1.0], [N.Bb5, 1.0, 0.92, 0.96], [N.Bb5, 2.0, 1.44, 1.02], [N.Bb5, 3.5, 0.46, 0.9],
      [N.Bb5, 4.0, 0.92, 0.96], [N.A5, 5.0, 0.92, 1.0], [N.A5, 6.0, 0.92, 0.95], [N.A5, 7.0, 0.46, 0.88], [N.A5, 7.5, 0.46, 0.92],
      [N.A5, 8.0, 0.92, 1.0], [N.G5, 9.0, 0.92, 0.96], [N.G5, 10.0, 0.92, 0.95], [N.A5, 11.0, 0.92, 1.0],
      [N.G5, 12.0, 1.88, 1.0], [N.C6, 14.0, 1.75, 1.06],
    ],
    harmony: [
      [N.Bb4, 0.0, 1.9, 0.92], [N.D5, 0.0, 0.95, 0.84], [N.F5, 0.0, 0.95, 0.74],
      [N.D5, 1.0, 0.95, 0.8], [N.F5, 1.0, 0.95, 0.72],
      [N.Bb4, 2.0, 1.85, 0.9], [N.D5, 2.0, 1.45, 0.82], [N.F5, 2.0, 1.45, 0.74], [N.D5, 3.0, 0.9, 0.74],
      [N.C5, 4.0, 0.95, 0.82], [N.F5, 4.0, 0.95, 0.74],
      [N.F4, 5.0, 2.8, 0.9], [N.C5, 5.0, 1.0, 0.82], [N.F5, 5.0, 1.0, 0.74],
      [N.A4, 6.0, 1.0, 0.8], [N.F5, 6.0, 1.0, 0.72], [N.C5, 7.0, 0.9, 0.74],
      // G7 secondary dominant sparkle (natural B4)
      [N.G4, 8.0, 1.9, 0.9], [N.B4, 8.0, 1.0, 0.82], [N.D5, 8.0, 1.0, 0.76],
      [N.D5, 9.0, 0.95, 0.76], [N.F5, 9.0, 0.95, 0.68],
      [N.G4, 10.0, 1.9, 0.88], [N.B4, 10.0, 1.0, 0.8], [N.D5, 10.0, 1.0, 0.75],
      [N.D5, 11.0, 0.95, 0.75], [N.F5, 11.0, 0.95, 0.7],
      // C7 turnaround back into F
      [N.C5, 12.0, 1.9, 0.9], [N.E5, 12.0, 1.8, 0.82], [N.G5, 13.0, 0.95, 0.56],
      [N.C5, 14.0, 1.8, 0.9], [N.E5, 14.0, 1.7, 0.82], [N.Bb4, 15.0, 0.92, 0.84],
    ],
  };

  const CHORUS_LINE_4_TONIC = {
    // Bars 13–16 (mid-song tonic cadence leading cleanly into the Verse): "Oh what fun ... open sleigh!"
    beats: 16,
    sleighBeats: [0, 4, 8, 12],
    melody: [
      [N.Bb5, 0.0, 0.92, 1.0], [N.Bb5, 1.0, 0.92, 0.96], [N.Bb5, 2.0, 1.44, 1.02], [N.Bb5, 3.5, 0.46, 0.9],
      [N.Bb5, 4.0, 0.92, 0.96], [N.A5, 5.0, 0.92, 1.0], [N.A5, 6.0, 0.92, 0.95], [N.A5, 7.0, 0.46, 0.9], [N.A5, 7.5, 0.46, 0.94],
      [N.C6, 8.0, 0.92, 1.04], [N.C6, 9.0, 0.92, 1.0], [N.Bb5, 10.0, 0.94, 0.98], [N.G5, 11.0, 0.94, 0.96],
      [N.F5, 12.0, 3.2, 1.06],
    ],
    harmony: [
      [N.Bb4, 0.0, 1.9, 0.92], [N.D5, 0.0, 0.95, 0.84], [N.F5, 0.0, 0.95, 0.74],
      [N.D5, 1.0, 0.95, 0.8], [N.F5, 1.0, 0.95, 0.72],
      [N.Bb4, 2.0, 1.85, 0.9], [N.D5, 2.0, 1.45, 0.82], [N.F5, 2.0, 1.45, 0.74], [N.D5, 3.0, 0.9, 0.74],
      [N.C5, 4.0, 0.95, 0.82], [N.F5, 4.0, 0.95, 0.74],
      [N.F4, 5.0, 2.8, 0.9], [N.C5, 5.0, 1.0, 0.82], [N.F5, 5.0, 1.0, 0.74],
      [N.A4, 6.0, 1.0, 0.8], [N.F5, 6.0, 1.0, 0.72], [N.C5, 7.0, 0.9, 0.74],
      [N.C5, 8.0, 1.9, 0.92], [N.E5, 8.0, 1.0, 0.84], [N.G5, 8.0, 1.0, 0.74],
      [N.E5, 9.0, 0.95, 0.8], [N.G5, 9.0, 0.95, 0.72],
      [N.C5, 10.0, 1.95, 0.92], [N.E5, 10.0, 1.0, 0.82], [N.G5, 10.0, 1.0, 0.74],
      [N.E5, 11.0, 0.95, 0.82], [N.Bb4, 11.0, 0.95, 0.8],
      // Clean F-major resolution with warm gentle bass turnaround into Verse Bar 1
      [N.F4, 12.0, 3.0, 0.94], [N.A4, 12.0, 2.8, 0.82], [N.C5, 12.0, 2.8, 0.8],
      [N.C5, 15.0, 0.85, 0.64],
    ],
  };

  // Authentic Classic Verse ("Dashing through the snow..."), 16 bars in F Major (split into two 8-bar chunks)
  const VERSE_PART_1 = {
    // Verse Bars 1–8: "Dashing through the snow, in a one-horse open sleigh / O'er the fields we go, laughing all the way!"
    beats: 32,
    sleighBeats: [0, 8, 16, 24],
    melody: [
      // Bar 1–2 (F): "Dash-ing through the snow, in a"
      [N.C5, 0.0, 0.92, 0.94], [N.A5, 1.0, 0.94, 1.04], [N.G5, 2.0, 0.92, 0.98], [N.F5, 3.0, 0.92, 0.96],
      [N.C5, 4.0, 2.85, 0.98], [N.C5, 7.0, 0.46, 0.86], [N.C5, 7.5, 0.46, 0.9],
      // Bar 3–4 (F -> Bb): "one-horse o-pen sleigh,"
      [N.C5, 8.0, 0.92, 0.94], [N.A5, 9.0, 0.94, 1.04], [N.G5, 10.0, 0.92, 0.98], [N.F5, 11.0, 0.92, 0.96],
      [N.D5, 12.0, 3.3, 1.0],
      // Bar 5–6 (Bb -> Gm -> C7): "O'er the fields we go,"
      [N.D5, 16.0, 0.92, 0.96], [N.Bb5, 17.0, 0.94, 1.04], [N.A5, 18.0, 0.92, 1.0], [N.G5, 19.0, 0.92, 0.96],
      [N.E5, 20.0, 3.3, 1.0],
      // Bar 7–8 (C7 -> F): "Laugh-ing all the way!"
      [N.C6, 24.0, 0.94, 1.05], [N.C6, 25.0, 0.94, 1.02], [N.Bb5, 26.0, 0.94, 0.98], [N.G5, 27.0, 0.94, 0.96],
      [N.A5, 28.0, 3.35, 1.06],
      // Soft sparkling fill on held "way!"
      [N.F5, 29.5, 0.6, 0.42], [N.A5, 30.0, 0.6, 0.45], [N.C6, 30.5, 0.8, 0.48],
    ],
    harmony: [
      // Bars 1–2 (F)
      [N.F4, 0.0, 1.9, 0.9], [N.A4, 0.0, 0.95, 0.8], [N.C5, 1.0, 0.95, 0.78], [N.A4, 2.0, 1.85, 0.8], [N.C5, 3.0, 0.95, 0.74],
      [N.F4, 4.0, 2.9, 0.9], [N.A4, 4.0, 1.9, 0.82], [N.F5, 5.0, 1.4, 0.65], [N.A4, 6.0, 1.0, 0.72],
      // Bars 3–4 (F -> Bb)
      [N.F4, 8.0, 1.9, 0.9], [N.A4, 8.0, 0.95, 0.8], [N.C5, 9.0, 0.95, 0.78], [N.A4, 10.0, 1.85, 0.8], [N.C5, 11.0, 0.95, 0.74],
      [N.Bb4, 12.0, 3.2, 0.92], [N.F4, 12.0, 3.2, 0.84], [N.Bb4, 13.0, 1.4, 0.7], [N.F5, 14.0, 1.4, 0.64],
      // Bars 5–6 (Gm/Bb -> C7)
      [N.G4, 16.0, 1.9, 0.9], [N.Bb4, 16.0, 1.0, 0.82], [N.D5, 17.0, 0.95, 0.78], [N.Bb4, 18.0, 1.85, 0.8], [N.D5, 19.0, 0.95, 0.74],
      [N.C4, 20.0, 3.2, 0.88], [N.G4, 20.0, 3.0, 0.84], [N.Bb4, 21.0, 1.8, 0.74], [N.C5, 22.0, 1.2, 0.68],
      // Bars 7–8 (C7 -> F)
      [N.C4, 24.0, 1.9, 0.88], [N.G4, 24.0, 1.0, 0.82], [N.E5, 24.0, 1.0, 0.74], [N.Bb4, 25.0, 0.95, 0.76],
      [N.G4, 26.0, 1.9, 0.84], [N.E5, 26.0, 1.0, 0.74], [N.Bb4, 27.0, 0.95, 0.78],
      [N.F4, 28.0, 3.2, 0.92], [N.C5, 28.0, 3.0, 0.82], [N.F5, 28.0, 2.0, 0.72],
    ],
  };

  const VERSE_PART_2 = {
    // Verse Bars 9–16: "Bells on bob-tail ring, making spirits bright / What fun it is to ride and sing a sleighing song tonight! Oh!"
    beats: 32,
    sleighBeats: [0, 8, 16, 24],
    melody: [
      // Bar 9–10 (F): "Bells on bob-tail ring,"
      [N.C5, 0.0, 0.92, 0.94], [N.A5, 1.0, 0.94, 1.04], [N.G5, 2.0, 0.92, 0.98], [N.F5, 3.0, 0.92, 0.96],
      [N.C5, 4.0, 3.3, 0.98],
      // Bar 11–12 (F -> Bb): "Mak-ing spi-rits bright, what"
      [N.C5, 8.0, 0.92, 0.94], [N.A5, 9.0, 0.94, 1.04], [N.G5, 10.0, 0.92, 0.98], [N.F5, 11.0, 0.92, 0.96],
      [N.D5, 12.0, 2.85, 1.0], [N.D5, 15.0, 0.9, 0.94],
      // Bar 13–14 (Bb -> Gm -> C7): "fun it is to / ride and sing a"
      [N.D5, 16.0, 0.92, 0.96], [N.Bb5, 17.0, 0.94, 1.04], [N.A5, 18.0, 0.92, 1.0], [N.G5, 19.0, 0.92, 0.96],
      [N.C6, 20.0, 0.92, 1.04], [N.C6, 21.0, 0.92, 1.02], [N.C6, 22.0, 0.92, 1.04], [N.C6, 23.0, 0.92, 1.06],
      // Bar 15–16 (C7 -> F -> C7 pickup): "sleigh-ing song to- / night! Oh!"
      [N.D6, 24.0, 0.94, 1.08], [N.C6, 25.0, 0.94, 1.04], [N.Bb5, 26.0, 0.94, 1.0], [N.G5, 27.0, 0.94, 0.98],
      [N.F5, 28.0, 2.35, 1.06], [N.C6, 30.5, 1.35, 1.08],
    ],
    harmony: [
      // Bars 9–10 (F)
      [N.F4, 0.0, 1.9, 0.9], [N.A4, 0.0, 0.95, 0.8], [N.C5, 1.0, 0.95, 0.78], [N.A4, 2.0, 1.85, 0.8], [N.C5, 3.0, 0.95, 0.74],
      [N.F4, 4.0, 3.2, 0.9], [N.A4, 4.0, 2.0, 0.82], [N.F5, 5.0, 1.5, 0.66], [N.C5, 6.0, 1.2, 0.72],
      // Bars 11–12 (F -> Bb)
      [N.F4, 8.0, 1.9, 0.9], [N.A4, 8.0, 0.95, 0.8], [N.C5, 9.0, 0.95, 0.78], [N.A4, 10.0, 1.85, 0.8], [N.C5, 11.0, 0.95, 0.74],
      [N.Bb4, 12.0, 3.0, 0.92], [N.F4, 12.0, 3.0, 0.84], [N.F5, 13.0, 1.4, 0.66], [N.Bb4, 14.0, 1.4, 0.74],
      // Bars 13–14 (Gm -> C7)
      [N.G4, 16.0, 1.9, 0.9], [N.Bb4, 16.0, 1.0, 0.82], [N.D5, 17.0, 0.95, 0.78], [N.Bb4, 18.0, 1.85, 0.8], [N.D5, 19.0, 0.95, 0.74],
      [N.C4, 20.0, 1.9, 0.88], [N.E5, 20.0, 1.0, 0.78], [N.G5, 20.0, 1.0, 0.72],
      [N.G4, 21.0, 0.95, 0.8], [N.E5, 22.0, 1.9, 0.78], [N.Bb4, 22.0, 1.9, 0.8],
      // Bars 15–16 (C7 -> F -> C7 energetic launch into Grand Final Chorus!)
      [N.C4, 24.0, 1.9, 0.9], [N.G4, 24.0, 1.0, 0.82], [N.E5, 24.0, 1.0, 0.76], [N.Bb4, 25.0, 0.95, 0.78],
      [N.G4, 26.0, 1.9, 0.86], [N.E5, 26.0, 1.0, 0.76], [N.Bb4, 27.0, 0.95, 0.8],
      [N.F4, 28.0, 2.3, 0.94], [N.A4, 28.0, 2.2, 0.84], [N.C5, 28.0, 2.2, 0.82],
      [N.C5, 30.5, 1.3, 0.86], [N.E5, 30.5, 1.3, 0.78], [N.Bb4, 30.5, 1.3, 0.8],
    ],
  };

  const CHORUS_LINE_4_GRAND_FINALE = {
    // Final Bars 13–16: expressive ritardando + rolled F-major harp chord!
    beats: 17.2,
    sleighBeats: [0, 4, 8, 12.2],
    isFinalBlock: true,
    melody: [
      [N.Bb5, 0.0, 0.92, 1.0], [N.Bb5, 1.0, 0.92, 0.96], [N.Bb5, 2.0, 1.44, 1.02], [N.Bb5, 3.5, 0.46, 0.9],
      [N.Bb5, 4.0, 0.92, 0.96], [N.A5, 5.0, 0.92, 1.0], [N.A5, 6.0, 0.92, 0.95], [N.A5, 7.0, 0.46, 0.9], [N.A5, 7.5, 0.46, 0.94],
      [N.C6, 8.0, 0.94, 1.04], [N.C6, 9.0, 0.94, 1.02], [N.Bb5, 10.0, 0.98, 1.0], [N.G5, 11.05, 1.1, 0.98],
      // Expressive slight ritardando into final tonic F5 + shimmering upper chord
      [N.F5, 12.25, 4.4, 1.12],
      [N.A5, 12.55, 3.9, 0.56],
      [N.C6, 12.72, 3.7, 0.62],
    ],
    harmony: [
      [N.Bb4, 0.0, 1.9, 0.92], [N.D5, 0.0, 0.95, 0.84], [N.F5, 0.0, 0.95, 0.74],
      [N.D5, 1.0, 0.95, 0.8], [N.F5, 1.0, 0.95, 0.72],
      [N.Bb4, 2.0, 1.85, 0.9], [N.D5, 2.0, 1.45, 0.82], [N.F5, 2.0, 1.45, 0.74], [N.D5, 3.0, 0.9, 0.74],
      [N.C5, 4.0, 0.95, 0.82], [N.F5, 4.0, 0.95, 0.74],
      [N.F4, 5.0, 2.8, 0.9], [N.C5, 5.0, 1.0, 0.82], [N.F5, 5.0, 1.0, 0.74],
      [N.A4, 6.0, 1.0, 0.8], [N.F5, 6.0, 1.0, 0.72], [N.C5, 7.0, 0.9, 0.74],
      [N.C5, 8.0, 1.9, 0.92], [N.E5, 8.0, 1.0, 0.84], [N.G5, 8.0, 1.0, 0.74],
      [N.E5, 9.0, 0.95, 0.8], [N.G5, 9.0, 0.95, 0.72],
      [N.C5, 10.0, 2.0, 0.92], [N.E5, 10.0, 1.0, 0.82], [N.G5, 10.0, 1.0, 0.74],
      [N.E5, 11.05, 1.1, 0.84], [N.Bb4, 11.05, 1.1, 0.82],
      // Warm rolled F-major finale harp chord
      [N.F4, 12.25, 4.4, 0.96],
      [N.A4, 12.33, 4.2, 0.86],
      [N.C5, 12.41, 4.0, 0.84],
      [N.F5, 12.49, 3.85, 0.78],
    ],
  };

  // Complete Auto-Played Sequence after Manual Opening Lines 1 & 2 (8 musical blocks = 40 bars):
  //   1-2: Chorus Lines 3 & 4 (finishes first Chorus)
  //   3-4: Full Verse ("Dashing through the snow...", 16 bars)
  //   5-8: Full Return Chorus (all 4 lines, ending on Grand Finale chord!)
  const FINALE_BLOCKS = [
    CHORUS_LINE_1,
    CHORUS_LINE_4_TONIC,
    VERSE_PART_1,
    VERSE_PART_2,
    CHORUS_LINE_1,
    CHORUS_LINE_2_HALF_CADENCE,
    CHORUS_LINE_1,
    CHORUS_LINE_4_GRAND_FINALE,
  ];

  let audioCtx = null;
  let masterOut = null;
  let puffBuffer = null;
  let silentBuffer = null;
  let activePhrase = null;
  let closeTimer = 0;
  let phraseIdx = 0;
  let lastPopAt = 0;
  let unlockBound = false;
  let pendingPlay = false;

  // Finale Easter Egg state
  let finalePlaying = false;
  let finaleTriggered = false;
  let finaleGain = null;
  let finaleOriginAudioTime = 0;
  let finaleTimers = [];
  let finaleNodes = [];
  let fireworkCallback = null;
  let finaleEndCallback = null;
  let lastCascadeSoundAt = 0;

  // Exact count of regular 2/4 musical beats (each real beat = 2 internal subdivisions = 0.660s,
  // e.g. "3 3 | 3-" = 1 bar = 2 beats) before the final ritardando tonic chord (subdivision 156.25)
  const SUBDIVISIONS_PER_PULSE = 2;
  const FINALE_REGULAR_PULSES = 156 / SUBDIVISIONS_PER_PULSE;

  function createContextIfNeeded() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }

    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;

    if (!audioCtx || audioCtx.state === "closed") {
      try {
        audioCtx = new AudioCtor();
      } catch (_) {
        return null;
      }

      const hp = audioCtx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 120;

      const lp = audioCtx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 6800;
      lp.Q.value = 0.55;

      let stageOut = lp;
      if (typeof audioCtx.createDynamicsCompressor === "function") {
        const comp = audioCtx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 3.5;
        comp.attack.value = 0.004;
        comp.release.value = 0.14;
        lp.connect(comp);
        stageOut = comp;
      }

      const masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.74;

      hp.connect(lp);
      stageOut.connect(masterGain);
      masterGain.connect(audioCtx.destination);
      masterOut = hp;

      silentBuffer = audioCtx.createBuffer(1, 1, 22050);

      const sr = audioCtx.sampleRate || 44100;
      const len = Math.floor(sr * 0.045);
      puffBuffer = audioCtx.createBuffer(1, len, sr);
      const ch = puffBuffer.getChannelData(0);
      let b0 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.72 * b0 + w * 0.28;
        ch[i] = b0 * Math.pow(1 - i / len, 2.4);
      }
    }

    return audioCtx;
  }

  function kickSilentUnlock(ctx) {
    if (!ctx || !silentBuffer) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = silentBuffer;
      src.connect(ctx.destination);
      src.start(0);
    } catch (_) {}
  }

  function unbindEarlyUnlock() {
    if (!unlockBound) return;
    unlockBound = false;
    window.removeEventListener("touchstart", onEarlyGesture, true);
    window.removeEventListener("touchend", onEarlyGesture, true);
    window.removeEventListener("pointerdown", onEarlyGesture, true);
    window.removeEventListener("keydown", onEarlyGesture, true);
  }

  function onEarlyGesture() {
    const ctx = createContextIfNeeded();
    if (!ctx) return;
    kickSilentUnlock(ctx);
    if (ctx.state === "suspended") {
      try {
        const p = ctx.resume();
        if (p && typeof p.then === "function") {
          p.then(() => {
            if (ctx.state === "running") {
              unbindEarlyUnlock();
              if (pendingPlay) {
                pendingPlay = false;
                triggerNextOpeningPhrase(ctx);
              }
            }
          }).catch(() => {});
        }
      } catch (_) {}
    } else if (ctx.state === "running") {
      unbindEarlyUnlock();
      if (pendingPlay) {
        pendingPlay = false;
        triggerNextOpeningPhrase(ctx);
      }
    }
  }

  function armUnlock() {
    if (unlockBound) return;
    if (audioCtx && audioCtx.state === "running") return;
    unlockBound = true;
    window.addEventListener("touchstart", onEarlyGesture, { capture: true, passive: true });
    window.addEventListener("touchend", onEarlyGesture, { capture: true, passive: true });
    window.addEventListener("pointerdown", onEarlyGesture, { capture: true, passive: true });
    window.addEventListener("keydown", onEarlyGesture, { capture: true, passive: true });
  }

  function fadeOutActivePhrase(ctx, now) {
    if (!activePhrase) return;
    const prev = activePhrase;
    activePhrase = null;
    try {
      prev.gain.gain.cancelScheduledValues(now);
      prev.gain.gain.setValueAtTime(Math.max(0.0001, prev.gain.gain.value || 0.8), now);
      prev.gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.012);
      for (let i = 0; i < prev.nodes.length; i++) {
        try {
          prev.nodes[i].stop(now + 0.016);
        } catch (_) {}
      }
    } catch (_) {}
  }

  function scheduleCelestaNote(ctx, targetNode, nodeList, startTime, freq, duration, gainScale) {
    const sc = gainScale == null ? 1 : gainScale;
    const harmonics = [
      [1.0, 0.135 * sc, duration],
      [2.0, 0.025 * sc, duration * 0.54],
      [3.0, 0.008 * sc, Math.min(0.065, duration * 0.35)],
    ];

    for (let i = 0; i < harmonics.length; i++) {
      const mult = harmonics[i][0];
      const peak = harmonics[i][1];
      const dur = harmonics[i][2];

      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq * mult, startTime);

      g.gain.setValueAtTime(0.0001, startTime);
      g.gain.linearRampToValueAtTime(peak, startTime + 0.0035);
      g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

      osc.connect(g);
      g.connect(targetNode);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.02);
      if (nodeList) nodeList.push(osc);
    }
  }

  function scheduleHarmonyNote(ctx, targetNode, nodeList, startTime, freq, duration, gainScale) {
    const sc = gainScale == null ? 1 : gainScale;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, startTime);

    const peak = 0.062 * sc;
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(peak, startTime + 0.009);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(g);
    g.connect(targetNode);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.025);
    if (nodeList) nodeList.push(osc);
  }

  function schedulePuff(ctx, targetNode, nodeList, startTime, gainPeak, centerFreq) {
    if (!puffBuffer) return;
    const noise = ctx.createBufferSource();
    noise.buffer = puffBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(centerFreq || 3000, startTime);
    bp.Q.value = 1.4;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, startTime);
    ng.gain.linearRampToValueAtTime(gainPeak || 0.065, startTime + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.028);
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(targetNode);
    noise.start(startTime);
    noise.stop(startTime + 0.036);
    if (nodeList) nodeList.push(noise);
  }

  function fireVisualFirework(kind) {
    if (typeof fireworkCallback === "function") {
      try {
        fireworkCallback(kind);
      } catch (_) {}
    }
  }

  function stopFinale(fadeMs) {
    for (let i = 0; i < finaleTimers.length; i++) {
      window.clearTimeout(finaleTimers[i]);
    }
    finaleTimers.length = 0;

    if (audioCtx && finaleGain && finalePlaying) {
      const now = audioCtx.currentTime;
      const dur = (fadeMs || 60) / 1000;
      try {
        finaleGain.gain.cancelScheduledValues(now);
        finaleGain.gain.setValueAtTime(Math.max(0.0001, finaleGain.gain.value || 1), now);
        finaleGain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        for (let i = 0; i < finaleNodes.length; i++) {
          try {
            finaleNodes[i].stop(now + dur + 0.01);
          } catch (_) {}
        }
      } catch (_) {}
    }
    finaleNodes.length = 0;
    finaleGain = null;
    finaleOriginAudioTime = 0;
    finalePlaying = false;
  }

  function startFinaleConcert(ctx) {
    if (!ctx || !masterOut || finalePlaying) return;
    finalePlaying = true;
    finaleTriggered = true;
    finaleNodes = [];

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(1, ctx.currentTime);
    bus.connect(masterOut);
    finaleGain = bus;

    const harmBus = ctx.createBiquadFilter();
    harmBus.type = "lowpass";
    harmBus.frequency.value = 2100;
    harmBus.Q.value = 0.6;
    harmBus.connect(bus);

    // Celebratory 2-beat in-tempo count-in bursts right after Pop #6 ("hey!" at +990ms),
    // spaced by exactly 1 BEAT (330ms: 990 -> 1320 -> 1650 -> 1980ms) straight into Concert Beat 0!
    finaleTimers.push(
      window.setTimeout(() => {
        if (!finalePlaying || !audioCtx) return;
        fireVisualFirework("intro_left");
        schedulePuff(audioCtx, bus, null, audioCtx.currentTime + 0.005, 0.052, 2800);
      }, 1320)
    );

    finaleTimers.push(
      window.setTimeout(() => {
        if (!finalePlaying || !audioCtx) return;
        fireVisualFirework("intro_right");
        schedulePuff(audioCtx, bus, null, audioCtx.currentTime + 0.005, 0.052, 3300);
      }, 1650)
    );

    let originAudioTime = 0;
    let prevWindowNodes = [];

    // Schedule in small 8-beat windows (~3.2s) so mobile memory stays minimal while timing stays sample-accurate
    function scheduleBlockWindow(blockIdx, blockStartBeat, windowOffsetBeat) {
      if (!finalePlaying || !audioCtx || audioCtx.state === "closed") return;
      if (blockIdx >= FINALE_BLOCKS.length) {
        finaleTimers.push(
          window.setTimeout(() => {
            finalePlaying = false;
            finaleGain = null;
            finaleOriginAudioTime = 0;
            finaleNodes.length = 0;
          }, 1600)
        );
        return;
      }

      const blk = FINALE_BLOCKS[blockIdx];
      const windowSize = 8;
      const winEnd = Math.min(blk.beats, windowOffsetBeat + windowSize);
      const blockAudioStart = originAudioTime + blockStartBeat * BEAT;
      const chunkNodes = [];

      for (let i = 0; i < blk.melody.length; i++) {
        const m = blk.melody[i];
        if (m[1] >= windowOffsetBeat && m[1] < winEnd) {
          const t = blockAudioStart + m[1] * BEAT;
          const dur = Math.max(0.14, m[2] * BEAT * 1.08);
          scheduleCelestaNote(audioCtx, bus, chunkNodes, t, m[0], dur, m[3]);
        }
      }

      for (let i = 0; i < blk.harmony.length; i++) {
        const h = blk.harmony[i];
        if (h[1] >= windowOffsetBeat && h[1] < winEnd) {
          const t = blockAudioStart + h[1] * BEAT;
          const dur = Math.max(0.2, h[2] * BEAT * 1.12);
          scheduleHarmonyNote(audioCtx, harmBus, chunkNodes, t, h[0], dur, h[3]);
        }
      }

      if (blk.sleighBeats) {
        for (let i = 0; i < blk.sleighBeats.length; i++) {
          const sb = blk.sleighBeats[i];
          if (sb >= windowOffsetBeat && sb < winEnd) {
            schedulePuff(audioCtx, bus, chunkNodes, blockAudioStart + sb * BEAT, 0.02, 4600);
          }
        }
      }

      // Grand twin firework right on the final tonic chord, followed by cascading pop of all remaining items!
      if (blk.isFinalBlock && windowOffsetBeat <= 12.25 && winEnd > 12.25) {
        const fwAudioTime = blockAudioStart + 12.25 * BEAT;
        const fwWaitMs = Math.max(0, Math.round((fwAudioTime - audioCtx.currentTime) * 1000));
        finaleTimers.push(
          window.setTimeout(() => {
            if (finalePlaying) fireVisualFirework("finale_grand");
          }, fwWaitMs)
        );
        // Trigger cascading staggered explosion of all remaining items right as the final chord resolves
        const cascadeWaitMs = fwWaitMs + 1350;
        finaleTimers.push(
          window.setTimeout(() => {
            if (!finalePlaying) return;
            if (typeof finaleEndCallback === "function") {
              try {
                finaleEndCallback();
              } catch (_) {}
            }
          }, cascadeWaitMs)
        );
      }

      finaleNodes = prevWindowNodes.concat(chunkNodes);
      prevWindowNodes = chunkNodes;

      // Advance to next 8-beat window or next block
      const nextBlockIdx = winEnd >= blk.beats ? blockIdx + 1 : blockIdx;
      const nextBlockStartBeat = winEnd >= blk.beats ? blockStartBeat + blk.beats : blockStartBeat;
      const nextWindowOffset = winEnd >= blk.beats ? 0 : winEnd;
      const nextAudioTime = originAudioTime + (blockStartBeat + winEnd) * BEAT;
      const wakeMs = Math.max(20, Math.round((nextAudioTime - audioCtx.currentTime - 0.22) * 1000));

      finaleTimers.push(
        window.setTimeout(() => {
          scheduleBlockWindow(nextBlockIdx, nextBlockStartBeat, nextWindowOffset);
        }, wakeMs)
      );
    }

    finaleTimers.push(
      window.setTimeout(() => {
        if (!finalePlaying || !audioCtx || audioCtx.state === "closed") return;
        originAudioTime = audioCtx.currentTime + 0.04;
        finaleOriginAudioTime = originAudioTime;
        scheduleBlockWindow(0, 0, 0);
      }, 1940)
    );
  }

  function triggerNextOpeningPhrase(ctx) {
    if (!ctx || !masterOut) return;

    // During the full auto-concert, manual pops keep a subtle crisp snap without clashing with the song
    if (finalePlaying) {
      schedulePuff(ctx, masterOut, null, ctx.currentTime + 0.006, 0.048, 3200);
      return;
    }

    const nowMs = performance.now();
    // Generous 12s idle window while working through the 6 opening pops
    if (lastPopAt && nowMs - lastPopAt > 12000) {
      phraseIdx = 0;
    }
    lastPopAt = nowMs;

    const currentIdx = phraseIdx;
    const phrase = OPENING_PHRASES[currentIdx];
    phraseIdx = (phraseIdx + 1) % OPENING_PHRASES.length;

    const now = ctx.currentTime;
    fadeOutActivePhrase(ctx, now);

    const lead = now < 0.05 ? 0.045 : 0.01;
    const t = now + lead;
    const phraseGain = ctx.createGain();
    phraseGain.gain.setValueAtTime(1, t);
    phraseGain.connect(masterOut);
    const nodes = [];
    activePhrase = { gain: phraseGain, nodes };

    schedulePuff(ctx, phraseGain, nodes, t, 0.065, 3000);

    for (let i = 0; i < phrase.length; i++) {
      const freq = phrase[i][0];
      const offset = phrase[i][1];
      const dur = phrase[i][2];
      scheduleCelestaNote(ctx, phraseGain, nodes, t + offset, freq, dur, 1.0);
    }

    // Completed Chorus Lines 1 & 2 (all 6 pops) -> launch full auto-concert!
    if (currentIdx === OPENING_PHRASES.length - 1 && !finaleTriggered) {
      startFinaleConcert(ctx);
    }
  }

  function playPop() {
    const nowMs = performance.now();
    if (nowMs - lastPopAt < 45 && !finalePlaying) return;

    const ctx = createContextIfNeeded();
    if (!ctx) return;

    if (ctx.state === "running") {
      pendingPlay = false;
      triggerNextOpeningPhrase(ctx);
      return;
    }

    kickSilentUnlock(ctx);
    pendingPlay = true;
    armUnlock();
    try {
      const p = ctx.resume();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (pendingPlay && ctx.state === "running") {
            pendingPlay = false;
            unbindEarlyUnlock();
            triggerNextOpeningPhrase(ctx);
          }
        }).catch(() => {});
      }
    } catch (_) {}
  }

  function isActivelyPlayingOpening() {
    if (finalePlaying || finaleTriggered) return false;
    return phraseIdx >= 1 && lastPopAt > 0 && performance.now() - lastPopAt < 8000;
  }

  function onVisibilityHidden() {
    if (finalePlaying) {
      stopFinale(80);
    }
    if (audioCtx && audioCtx.state === "running") {
      try {
        audioCtx.suspend();
      } catch (_) {}
    }
  }

  function setFireworkHandler(fn) {
    fireworkCallback = typeof fn === "function" ? fn : null;
  }

  function setFinaleEndHandler(fn) {
    finaleEndCallback = typeof fn === "function" ? fn : null;
  }

  function playCascadePop() {
    if (!audioCtx || audioCtx.state !== "running" || !masterOut) return;
    const nowMs = performance.now();
    if (nowMs - lastCascadeSoundAt < 75) return;
    lastCascadeSoundAt = nowMs;
    const t = audioCtx.currentTime + 0.005;
    schedulePuff(audioCtx, masterOut, null, t, 0.045, 2900 + Math.random() * 1100);
  }

  const reusableBeatInfo = { beatIndex: 0, frac: 0, beatInBar: 0, barIndex: 0 };

  function getFinaleBeatInfo() {
    if (!finalePlaying || !audioCtx || !finaleOriginAudioTime) return null;
    const rawPulse = (audioCtx.currentTime - finaleOriginAudioTime) / (BEAT * SUBDIVISIONS_PER_PULSE);
    if (rawPulse < 0 || rawPulse >= FINALE_REGULAR_PULSES) return null;
    const beatIndex = Math.floor(rawPulse);
    reusableBeatInfo.beatIndex = beatIndex;
    reusableBeatInfo.frac = rawPulse - beatIndex;
    reusableBeatInfo.beatInBar = beatIndex & 1;
    reusableBeatInfo.barIndex = beatIndex >> 1;
    return reusableBeatInfo;
  }

  function resetSession() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }
    stopFinale(40);
    phraseIdx = 0;
    finaleTriggered = false;
    lastPopAt = 0;
  }

  function cleanup() {
    unbindEarlyUnlock();
    stopFinale(60);
    pendingPlay = false;
    fireworkCallback = null;
    finaleEndCallback = null;
    if (!audioCtx || audioCtx.state === "closed") return;
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      closeTimer = 0;
      activePhrase = null;
      if (audioCtx && audioCtx.state !== "closed") {
        try {
          audioCtx.close();
        } catch (_) {}
      }
      audioCtx = null;
      masterOut = null;
      puffBuffer = null;
      silentBuffer = null;
      phraseIdx = 0;
      finaleTriggered = false;
    }, 820);
  }

  window.KivotosChristmasSound = {
    OPENING_PHRASES,
    FINALE_BLOCKS,
    BEAT,
    armUnlock,
    setFireworkHandler,
    setFinaleEndHandler,
    playPop,
    playCascadePop,
    getFinaleBeatInfo,
    isFinalePlaying: () => finalePlaying,
    isActivelyPlayingOpening,
    onVisibilityHidden,
    resetSession,
    cleanup,
  };
})();
