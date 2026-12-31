/** Egyptian Arabic counting: 3–10 take the plural form. */
export const plural = (n, one, many) => (n >= 3 && n <= 10 ? many : one);
