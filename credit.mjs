// Each path is ordered from the first recorded visit to checkout.
export const orders = [
  { id: "Aster", cents: 9000, path: ["Search", "Newsletter", "Direct"] },
  { id: "Birch", cents: 5000, path: ["Newsletter", "Search", "Newsletter"] },
  { id: "Cedar", cents: 4000, path: ["Direct"] }
];
export const channels = ["Search", "Newsletter", "Direct"];
export const models = { first: "First touch", last: "Last touch", linear: "Equal per visit" };

export function allocate(order, model) {
  if (!Object.hasOwn(models, model)) throw new Error("Unknown credit rule");
  if (!Number.isSafeInteger(order.cents) || order.cents < 0 || !order.path.length)
    throw new Error("Expected a nonnegative whole-cent amount and at least one visit");
  const n = order.path.length;
  const base = Math.floor(order.cents / n);
  return order.path.map((channel, index) => {
    let cents = 0;
    if (model === "linear") cents = base + Number(index < order.cents % n);
    if (model === "first" && index === 0) cents = order.cents;
    if (model === "last" && index === n - 1) cents = order.cents;
    return {channel, cents};
  });
}
export function totals(selection, model) {
  const credits = new Map(channels.map(name => [name, 0]));
  for (const order of selection) {
    for (const {channel, cents} of allocate(order, model)) {
      credits.set(channel, (credits.get(channel) ?? 0) + cents);
    }
  }
  return credits;
}
