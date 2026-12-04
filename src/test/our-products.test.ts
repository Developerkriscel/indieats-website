import { describe, expect, it } from "vitest";

import { OUR_PRODUCT_CATEGORIES, OUR_PRODUCTS } from "@/data/indiato";

// The Our Products page must list only the lines the business supplied.
describe("Our Products catalogue", () => {
  it("lists only the nine supplied lines", () => {
    expect(OUR_PRODUCTS.map((item) => item.sno)).toEqual([1, 2, 3, 5, 6, 7, 8, 9, 10]);
    expect(OUR_PRODUCTS).toHaveLength(9);
  });

  it("keeps the supplied specs for the catering and 160g chutney lines", () => {
    const catering = OUR_PRODUCTS.find((item) => item.sno === 2);
    expect(catering?.packsPerCarton).toBe("8");
    expect(catering?.secondaryPacking).toBe("Plain Mono Carton + Label");

    const largeChutney = OUR_PRODUCTS.find((item) => item.sno === 3);
    expect(largeChutney?.packsPerCarton).toBe("6");
    expect(largeChutney?.packWeight).toBe("1.91 Kg");
  });

  it("shows only the three ranges the listed lines belong to", () => {
    expect(OUR_PRODUCT_CATEGORIES).toEqual(["Samosa Range", "Tikki & Kebab Range", "Spring Rolls"]);
    expect(OUR_PRODUCTS.some((item) => item.category === "Parantha Range")).toBe(false);
    expect(OUR_PRODUCTS.some((item) => item.category === "Naan")).toBe(false);
    expect(OUR_PRODUCTS.some((item) => item.category === "Cut Vegetables")).toBe(false);
  });
});
