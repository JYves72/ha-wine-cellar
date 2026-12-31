// Today in the viewer's own time zone, as an <input type="date"> holds it.
// toISOString() would give yesterday's date just after midnight in Europe.
export function localToday(): string {
  const d = new Date();
  const two = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}
