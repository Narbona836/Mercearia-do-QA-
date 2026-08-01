const { findProductById } = require("../data/products");

/**
 * Calcula o subtotal de cada categoria presente no carrinho.
 * @param {{productId: string, quantity: number}[]} items
 * @returns {Record<string, number>} subtotal por sectionId
 */
function calculateSectionTotals(items) {
  return items.reduce((totals, item) => {
    const product = findProductById(item.productId);

    if (!product) {
      return totals;
    }

    const lineTotal = product.price * item.quantity;
    totals[product.sectionId] = (totals[product.sectionId] || 0) + lineTotal;
    return totals;
  }, {});
}

/**
 * Regra de negócio original (script.js do front):
 * a cada R$100,00 completos acumulados em uma categoria, aplica-se 5% de
 * desconto sobre o subtotal daquela categoria.
 *
 *   desconto = Math.floor(subtotalCategoria / 100) * 0.05
 *
 * Correção em relação ao front original: o desconto é limitado (cap) a
 * MAX_DISCOUNT_RATE, pois a fórmula pura poderia ultrapassar 100% em valores
 * muito altos (ex: subtotal de R$2100 geraria 105% de desconto no cálculo
 * original, o que não faz sentido de negócio).
 */
const DISCOUNT_STEP_VALUE = 100; // a cada R$100
const DISCOUNT_STEP_RATE = 0.05; // 5% por passo
const MAX_DISCOUNT_RATE = 0.5; // teto de segurança: nunca desconta mais que 50%

function discountRateForSectionTotal(sectionTotal) {
  const steps = Math.floor(sectionTotal / DISCOUNT_STEP_VALUE);
  const rawRate = steps * DISCOUNT_STEP_RATE;
  return Math.min(rawRate, MAX_DISCOUNT_RATE);
}

/**
 * Calcula o total bruto, o total com desconto e o detalhamento por categoria.
 * @param {{productId: string, quantity: number}[]} items
 */
function calculateDiscountedTotal(items) {
  const sectionTotals = calculateSectionTotals(items);

  const breakdown = Object.entries(sectionTotals).map(([sectionId, sectionTotal]) => {
    const discountRate = discountRateForSectionTotal(sectionTotal);
    const discountAmount = sectionTotal * discountRate;

    return {
      sectionId,
      subtotal: round2(sectionTotal),
      discountRate,
      discountAmount: round2(discountAmount),
      total: round2(sectionTotal - discountAmount)
    };
  });

  const subtotal = round2(breakdown.reduce((sum, b) => sum + b.subtotal, 0));
  const discountAmount = round2(breakdown.reduce((sum, b) => sum + b.discountAmount, 0));
  const total = round2(subtotal - discountAmount);

  return { subtotal, discountAmount, total, breakdown };
}

function round2(value) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

module.exports = {
  calculateSectionTotals,
  calculateDiscountedTotal,
  discountRateForSectionTotal,
  DISCOUNT_STEP_VALUE,
  DISCOUNT_STEP_RATE,
  MAX_DISCOUNT_RATE
};
