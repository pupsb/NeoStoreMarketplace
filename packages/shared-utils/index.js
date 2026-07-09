'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.formatCurrency = formatCurrency;
exports.sleep = sleep;
function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
