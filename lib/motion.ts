// ── Motion language ──────────────────────────────────────────────────────
// One curve (a soft "out-expo") for everything. Three speeds:
//   micro  (160ms) — colour / hover feedback
//   state  (280ms) — indicators, toggles, expanding rows
//   reveal (600ms) — a section's content arriving once, on first view
// Only section intros and major blocks reveal; list items do not each animate.
export const ease = [0.22, 1, 0.36, 1] as const;

export const dur = {
  micro: 0.16,
  state: 0.28,
  reveal: 0.6,
} as const;
