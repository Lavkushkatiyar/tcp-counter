import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { CounterStore } from "../src/counter-manager.js";

describe("counterClass : branch of testing of counter creation ", () => {
  const counter_name = "day";
  let counter;

  beforeEach(() => {
    counter = new CounterStore();
  });

  it("create:  will create  the counter with given name ", () => {
    const { success } = counter.create(counter_name);
    assertEquals(success, true);
  });

  it("create:  will initialize the counter with value 0", () => {
    const { value } = counter.create(counter_name);
    assertEquals(value, 0);
  });
});
describe("counterClass : branch of testing of increment operations ", () => {
  const counter_name = "day";
  let counter;

  beforeEach(() => {
    counter = new CounterStore();
    counter.create(counter_name);
  });

  it("inc:  returns success true on completion ", () => {
    const { success } = counter.inc(counter_name);
    assertEquals(success, true);
  });

  it("inc:  increases current value by 1 ", () => {
    const { value } = counter.inc(counter_name);
    assertEquals(value, 1);
  });
});
