import { describe, expect, it } from "vitest";
import { demoSeed } from "./product.seed";

describe("NEW CETRiS demo seed", () => {
  it("keeps four neutral variants and the supplied offer", () => {
    expect(demoSeed.variants).toHaveLength(4);
    expect(demoSeed.variants.map((variant) => variant.name)).toEqual([
      "Variant 01",
      "Variant 02",
      "Variant 03",
      "Variant 04",
    ]);
    expect(demoSeed.offer).toMatchObject({
      quantity: 2,
      price: 100,
      currency: "EGP",
      active: true,
    });
  });
  it("uses the WhatsApp number and Instagram the owner confirmed", () => {
    expect(demoSeed.settings.whatsappNumber).toBe("+201016264326");
    expect(demoSeed.settings.whatsappNumberNeedsVerification).toBe(false);
    expect(demoSeed.settings.instagram).toBe("https://www.instagram.com/new_cetris/");
  });
});
