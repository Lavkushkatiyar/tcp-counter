import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { ProtoCounterStore } from "../src/prototype/proto-counter.js";

describe("ProtoCounterStore class ", () => {
  describe("create ", () => {
    const counterName = "day";
    let counter;

    beforeEach(() => {
      counter = new ProtoCounterStore();
    });

    it("should create  the counter with given name ", () => {
      const { success } = counter.create(counterName);
      assertEquals(success, true);
    });

    it("should initialize the counter with value 0", () => {
      const { value } = counter.create(counterName);
      assertEquals(value, 0);
    });
  });

  describe("increment ", () => {
    const counterName = "day";
    let counter;

    beforeEach(() => {
      counter = new ProtoCounterStore();
      counter.create(counterName);
    });

    it("should returns success true on completion ", () => {
      const { success } = counter.increment(counterName);
      assertEquals(success, true);
    });

    it("should increases current value by 1 ", () => {
      const { value } = counter.increment(counterName);
      assertEquals(value, 1);
    });
  });
});
