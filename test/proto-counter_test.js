import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { ProtoCounterStore } from "../prototype/proto-counter.js";

describe("proto counterClass : branch of testing of counter creation ", () => {
  const counterName = "day";
  let counter;

  beforeEach(() => {
    counter = new ProtoCounterStore();
  });

  it("create:  will create  the counter with given name ", () => {
    const { success } = counter.create(counterName);
    assertEquals(success, true);
  });

  it("create:  will initialize the counter with value 0", () => {
    const { value } = counter.create(counterName);
    assertEquals(value, 0);
  });
});

describe("proto counterClass : branch of testing of increment operations ", () => {
  const counterName = "day";
  let counter;

  beforeEach(() => {
    counter = new ProtoCounterStore();
    counter.create(counterName);
  });

  it("increment :  returns success true on completion ", () => {
    const { success } = counter.increment(counterName);
    assertEquals(success, true);
  });

  it("increment :  increases current value by 1 ", () => {
    const { value } = counter.increment(counterName);
    assertEquals(value, 1);
  });
});
