const { calculateDiscountedTotal, discountRateForSectionTotal } = require("../src/services/discount");

describe("Regra de desconto por categoria", () => {
  test("sem desconto abaixo de R$100 na categoria", () => {
    expect(discountRateForSectionTotal(99)).toBe(0);
  });

  test("aplica 5% exatamente em R$100", () => {
    expect(discountRateForSectionTotal(100)).toBeCloseTo(0.05);
  });

  test("continua em 5% logo acima de R$100 (R$100,01) até chegar em R$200", () => {
    expect(discountRateForSectionTotal(100.01)).toBeCloseTo(0.05);
    expect(discountRateForSectionTotal(199.99)).toBeCloseTo(0.05);
  });

  test("aplica 10% a partir de R$200 na categoria", () => {
    expect(discountRateForSectionTotal(200)).toBeCloseTo(0.1);
    expect(discountRateForSectionTotal(210)).toBeCloseTo(0.1);
  });

  test("nunca ultrapassa o teto de 50% mesmo com subtotal muito alto", () => {
    // 2000 / 100 * 5% = 100% na fórmula crua -> deve ser limitado (cap)
    expect(discountRateForSectionTotal(2000)).toBeLessThanOrEqual(0.5);
  });

  test("calculateDiscountedTotal soma corretamente itens de categorias diferentes", () => {
    const items = [
      { productId: "comida-arroz", quantity: 4 }, // 26.90 * 4 = 107.60 -> categoria Comida ultrapassa 100
      { productId: "feirinha-couve", quantity: 1 } // 4.30 -> categoria Feirinha abaixo de 100
    ];

    const result = calculateDiscountedTotal(items);

    expect(result.subtotal).toBeCloseTo(107.6 + 4.3);
    // Só a categoria "Comida" recebe desconto (5%), Feirinha não recebe.
    const comidaBreakdown = result.breakdown.find((b) => b.sectionId === "comida");
    const feirinhaBreakdown = result.breakdown.find((b) => b.sectionId === "feirinha");

    expect(comidaBreakdown.discountRate).toBeCloseTo(0.05);
    expect(feirinhaBreakdown.discountRate).toBe(0);
  });

  test("carrinho vazio retorna totais zerados", () => {
    const result = calculateDiscountedTotal([]);
    expect(result.subtotal).toBe(0);
    expect(result.discountAmount).toBe(0);
    expect(result.total).toBe(0);
  });
});
