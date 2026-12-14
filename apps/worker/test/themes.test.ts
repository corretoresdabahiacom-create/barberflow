import { describe, expect, it } from "vitest";
import { MIN_CONTRAST, MIN_TEXT_CONTRAST, PALETTES, THEMES, THEME_IDS, HEX_RE, checkAppearance, contrastRatio, onColor } from "@naregua/shared";

describe("temas por paleta 60/30/10", () => {
  it("ids únicos, válidos (≤40, kebab-case) e todos registrados", () => {
    const ids = THEMES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect([...THEME_IDS].sort()).toEqual([...ids].sort());
    for (const p of PALETTES) {
      expect(p.id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      expect(p.id.length).toBeLessThanOrEqual(40);
      for (const c of [p.principal, p.secundaria, p.destaque]) expect(c[1]).toMatch(HEX_RE);
    }
    expect(ids).not.toContain("neon");
  });
  it.each(THEMES.map((t) => [t.id, t] as const))("%s: texto e destaque legíveis", (_id, t) => {
    expect(checkAppearance(t.id, null)).toEqual([]);
    for (const base of [t.bg, t.surface, t.card]) {
      expect(contrastRatio(t.text, base)).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
      expect(contrastRatio(t.text2, base)).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
      expect(contrastRatio(t.accent, base)).toBeGreaterThanOrEqual(t.x ? MIN_TEXT_CONTRAST : MIN_CONTRAST);
    }
    if (t.x) {
      expect(contrastRatio(t.x.ink, t.accent2)).toBeGreaterThanOrEqual(MIN_TEXT_CONTRAST);
      expect(onColor(t.accent2)).toBeTruthy();
      expect(contrastRatio(t.border, t.bg)).toBeGreaterThanOrEqual(1.05);
    }
    expect(MIN_CONTRAST).toBe(3);
  });
});
