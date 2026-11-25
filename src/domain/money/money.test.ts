import { describe, expect, it } from "vitest";
import { cents, formatBRL, MoneyError, parseBRL, splitByPercent, sum } from "./money";

describe("parseBRL", () => {
  it.each([
    ["1.234,56", 123456],
    ["R$ 82,01", 8201],
    ["486,34", 48634],
    ["-45", -4500],
    ["0,5", 50],
    ["1170,28", 117028],
  ])("%s → %i centavos", (input, expected) => {
    expect(parseBRL(input)).toBe(expected);
  });

  it.each(["", "abc", "1,234", "12,345", "1.23,00", "--5"])("rejeita %s", (input) => {
    expect(() => parseBRL(input)).toThrow(MoneyError);
  });
});

describe("formatBRL", () => {
  it("formata em pt-BR", () => {
    expect(formatBRL(cents(123456))).toBe("R$ 1.234,56");
    expect(formatBRL(cents(4338))).toBe("R$ 43,38");
  });
});

describe("splitByPercent (D38, D48)", () => {
  it("centavo excedente vai para Eu", () => {
    expect(splitByPercent(cents(8201), [50, 50])).toEqual([4101, 4100]);
  });

  it("divisão exata", () => {
    expect(splitByPercent(cents(8200), [50, 50])).toEqual([4100, 4100]);
  });

  it("preserva o total em qualquer percentual", () => {
    for (const total of [1, 99, 74300, 117028, 333]) {
      const parts = splitByPercent(cents(total), [33.33, 33.33, 33.34]);
      expect(sum(parts)).toBe(total);
    }
  });

  it("valores negativos (estorno)", () => {
    expect(splitByPercent(cents(-8201), [50, 50])).toEqual([-4101, -4100]);
  });

  it("rejeita percentuais que não somam 100", () => {
    expect(() => splitByPercent(cents(100), [50, 40])).toThrow(MoneyError);
  });
});

describe("cents", () => {
  it("rejeita frações", () => {
    expect(() => cents(1.5)).toThrow(MoneyError);
  });
});
