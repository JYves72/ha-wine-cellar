// A money amount the way the currency is normally written in the viewer's
// language: "11,00 €" in French, "€11.00" in English, "¥1,500" (no decimals
// for the yen). The number of decimals comes from the currency itself, so a
// bottle at 10.50 no longer shows as "EUR 11".
export function formatMoney(
  amount: number,
  currency: string | undefined | null,
  language?: string,
  options: { signed?: boolean } = {}
): string {
  const code = (currency || "").trim().toUpperCase();
  try {
    return new Intl.NumberFormat(language || undefined, {
      style: "currency",
      currency: code,
      signDisplay: options.signed ? "exceptZero" : "auto",
    }).format(amount);
  } catch {
    // Not a currency code Intl knows: plain number, two decimals.
    const sign = options.signed && amount > 0 ? "+" : "";
    const number = amount.toLocaleString(language || undefined, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return code ? `${sign}${code} ${number}` : `${sign}${number}`;
  }
}
