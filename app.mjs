import {orders, models, allocate, totals} from "./credit.mjs";
const byId = id => document.getElementById(id);
const usd = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
const money = cents => usd.format(cents / 100);
function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
for (const order of orders) byId("scope").add(new Option(order.id, order.id));
function render() {
  const selection = orders.filter(o => !byId("scope").value || o.id === byId("scope").value);
  const model = byId("model").value;
  const revenue = selection.reduce((sum, o) => sum + o.cents, 0);
  byId("summary").textContent = models[model] + " assigns " + money(revenue) + " across these channels.";
  const results = byId("totals");
  results.replaceChildren();
  for (const [name, amount] of totals(selection, model)) {
    const row = element("div", "");
    row.className = "channel";
    const meter = document.createElement("meter");
    meter.max = revenue || 1;
    meter.value = amount;
    meter.setAttribute("aria-label", name + " share of revenue");
    row.append(element("strong", name), meter, element("span", money(amount)));
    results.append(row);
  }
  const trails = byId("orders");
  trails.replaceChildren();
  for (const order of selection) {
    const card = element("article", "");
    card.append(element("h3", order.id + " · " + money(order.cents)));
    const visits = element("ol", "");
    for (const visit of allocate(order, model)) {
      const item = element("li", visit.channel);
      item.append(element("b", money(visit.cents)));
      visits.append(item);
    }
    card.append(visits);
    trails.append(card);
  }
}
byId("model").addEventListener("change", render);
byId("scope").addEventListener("change", render);
render();
