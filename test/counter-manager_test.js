import { assertEquals, assertThrows } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { CounterStore } from "../counter-manager.js";

describe("counterClass : branch of testing of counter creation ", () => {
  const counter_name = "day";
  let counter;

  beforeEach(() => {
    counter = new CounterStore();
  });

  it("create:  will initialize the counter with given name ", () => {
    const { success } = counter.create(counter_name);
    assertEquals(success, true);
  });

  it("create:  will initialize the counter with value 0", () => {
    const { value } = counter.create(counter_name);
    assertEquals(value, 0);
  });
});
