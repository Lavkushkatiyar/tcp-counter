import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { CounterStore } from "../src/counter-manager.js";

describe("counterClass : branch of testing of counter creation ", () => {
  const counterName = "day";
  let counter;

  beforeEach(() => {
    counter = new CounterStore({});
  });

  it("create:  will create  the counter with given name  ", () => {
    const response = counter.create(counterName);
    assertEquals(response.success, true);
  });

  it("create:  will response with error if the counter is undefined  ", () => {
    const errMessage = `counterName is undefined`;
    const response = counter.create();
    assertEquals(response.success, false);
    assertEquals(response.error, errMessage);
  });

  it("create:  will response with error if the counter is already exist  ", () => {
    const errMessage = `counter ${counterName} already exist`;
    counter.create(counterName);
    const response = counter.create(counterName);
    assertEquals(response.success, false);
    assertEquals(response.error, errMessage);
  });
});
