// Luhn algorithm for PAN validation
export const luhnCheck = (num) => {
  let arr = (num + '')
    .split('')
    .reverse()
    .map(x => parseInt(x));
  let sum = arr.reduce((acc, val, idx) => {
    if (idx % 2) {
      val *= 2;
      if (val > 9) val -= 9;
    }
    return acc + val;
  }, 0);
  return sum % 10 === 0;
};

export const validateExpiry = (expiry) => {
  return /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
};

export const validateCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv);
};
