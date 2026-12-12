/**
 * @param {number} x
 * @return {number}
 */
var reverse = function (x) {
  const INT_MAX = 2147483647;  //  2^31 - 1
  const INT_MIN = -2147483648; // -2^31

  let rev = 0;

  while (x !== 0) {
    // Extract the last digit (preserves sign in JS, e.g., -123 % 10 === -3)
    const digit = x % 10;
    // Truncate toward zero (unlike Math.floor, handles negative numbers properly)
    x = Math.trunc(x / 10);

    // Check for positive 32-bit overflow before multiplying by 10
    if (rev > Math.trunc(INT_MAX / 10) || (rev === Math.trunc(INT_MAX / 10) && digit > 7)) {
      return 0;
    }

    // Check for negative 32-bit overflow before multiplying by 10
    if (rev < Math.trunc(INT_MIN / 10) || (rev === Math.trunc(INT_MIN / 10) && digit < -8)) {
      return 0;
    }

    rev = rev * 10 + digit;
  }

  return rev;
};