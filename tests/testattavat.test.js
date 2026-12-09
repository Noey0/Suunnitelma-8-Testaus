import { describe, it, expect } from "vitest";

import {
  kertaaKaksi,
  onParillinen,
  muodostaNimi,
} from "../src/utils/testattavat.js";

// kertaaKaksi testit
describe("kertaaKaksi", () => {
  it("kertoo luvun kahdella", () => {
    expect(kertaaKaksi(5)).toBe(10);
  });

  it("kertoo myös nollan kahdella", () => {
    expect(kertaaKaksi(0)).toBe(0);
  });
});

// onParillinen testit
describe("onParillinen", () => {
  it("palauttaa true parilliselle luvulle", () => {
    expect(onParillinen(4)).toBe(true);
  });

  it("palauttaa false parittomalle luvulle", () => {
    expect(onParillinen(7)).toBe(false);
  });
});

// muodostaNimi testit
describe("muodostaNimi", () => {
  it("yhdistää etu- ja sukunimen", () => {
    expect(muodostaNimi("Matti", "Meikäläinen")).toBe("Matti Meikäläinen");
  });

  it("poistaa ylimääräiset välilyönnit nimien ympäriltä", () => {
    expect(muodostaNimi(" Matti ", " Meikäläinen ")).toBe("Matti Meikäläinen");
  });
});
