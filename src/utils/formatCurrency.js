/**
 * Formats a numeric price into the Indian Rupee (₹) format.
 * @param {number} amount - The numeric amount to format (e.g., 500)
 * @returns {string} The formatted currency string (e.g., "₹500.00")
 */
export function formatCurrency(amount) {
  if (typeof amount !== 'number' || isNaN(amount)) {
    return '₹0.00';
  }
  
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
}
