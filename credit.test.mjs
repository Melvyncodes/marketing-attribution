import test from "node:test";
import assert from "node:assert/strict";
import { allocate, totals, orders, models } from "./credit.mjs";
test("only the endpoint visit receives credit under each endpoint rule", () => {
  assert.deepEqual(allocate(orders[0], "first").map(v => v.cents), [9000,0,0]);
  assert.deepEqual(allocate(orders[0], "last").map(v => v.cents), [0,0,9000]);
});
test("leftover pennies follow visit order, repeated channels accumulate", () => {
  assert.deepEqual(allocate(orders[1], "linear").map(v => v.cents), [1667,1667,1666]);
  assert.equal(totals([orders[1]], "linear").get("Newsletter"), 3333);
});
test("all rules conserve exact revenue across orders", () => {
  for (const rule of Object.keys(models))
    assert.equal([...totals(orders,rule).values()].reduce((a,b) => a+b,0), 18000);
});
test("single visit and zero revenue", () => {
  for (const rule of Object.keys(models)) {
    assert.equal(allocate(orders[2],rule)[0].cents,4000);
    assert.equal(allocate({...orders[2],cents:0},rule)[0].cents,0);
  }
});
test("reject unsupported rules, incomplete paths and invalid amounts", () => {
  assert.throws(() => allocate(orders[0],"other"));
  for (const changes of [{path:[]},{cents:-1},{cents:0.1}]) assert.throws(() => allocate({...orders[0],...changes},"linear"));
});
