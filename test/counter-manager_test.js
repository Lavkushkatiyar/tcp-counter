import { assertEquals, assertThrows } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { Counter } from "../counter-manager.js";

describe("counterClass : branch of testing of counter ", () => {
  const counter_name = "day";
  let counter;

  beforeEach(() => {
    counter = new Counter(counter_name);
  });

  it("counterClass:  will initialize the counter with given name ", () => {
    assertEquals(counter.counterName, counter_name);
  });

  it("counterClass:  will initialize the counter with value 0", () => {
    assertEquals(counter.counterValue, 0);
  });
});
