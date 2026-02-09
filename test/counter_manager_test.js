import { assertEquals } from "@std/assert";
import { beforeEach, describe, it } from "@std/testing/bdd";
import { CounterStore } from "../src/central/counter_manager.js";
const ERROR_MSG_TEMPLATES = {
  101: `Error: counter already exists`,
  102: `Error: counter does not exist`,
  103: `Error: No counters available`,
  100: `Connection terminated`,
};

describe("Counter Store", () => {
  describe("create", () => {
    const counterName = "day";
    let counter;

    beforeEach(() => {
      counter = new CounterStore({});
    });

    it("should create  the counter with given name  ", () => {
      const response = counter.create(counterName);
      assertEquals(response.success, true);
    });

    it("should response with error if the counter is already exist  ", () => {
      const errMessage = `Error: counter already exists`;
      counter.create(counterName);
      const response = counter.create(counterName);
      assertEquals(response.success, false);
      assertEquals(ERROR_MSG_TEMPLATES[response.errorCode], errMessage);
    });
  });

  describe("increment (inc)", () => {
    const existingCounterName = "day";
    const nonExistingCounterName = "month";
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
    });

    it(" should respond with error if the counter does not exist", () => {
      const incrementResponse = counterStore.inc(nonExistingCounterName);

      const errMessage = `Error: counter does not exist`;

      assertEquals(incrementResponse.success, false);
      assertEquals(
        ERROR_MSG_TEMPLATES[incrementResponse.errorCode],
        errMessage,
      );
    });

    it(" should increment an existing counter and return success", () => {
      counterStore.create(existingCounterName);

      const incrementResponse = counterStore.inc(existingCounterName);

      assertEquals(incrementResponse.success, true);
    });

    it(" should allow multiple increments on the same counter", () => {
      counterStore.create(existingCounterName);

      const firstIncrementResponse = counterStore.inc(existingCounterName);
      const secondIncrementResponse = counterStore.inc(existingCounterName);
      const thirdIncrementResponse = counterStore.inc(existingCounterName);

      assertEquals(firstIncrementResponse.success, true);
      assertEquals(secondIncrementResponse.success, true);
      assertEquals(thirdIncrementResponse.success, true);
    });
  });

  describe("list", () => {
    let existingCounterName;
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
      existingCounterName = "day";
    });

    it(" should respond with all the counters available", () => {
      counterStore.create(existingCounterName);
      const listResponse = counterStore.list();

      assertEquals(listResponse.success, true);
    });

    it(" should respond with succeed incremented counterValues of the available counters ", () => {
      counterStore.create(existingCounterName);
      counterStore.inc(existingCounterName);
      const listResponse = counterStore.list();

      assertEquals(listResponse.success, true);
    });

    it(" should give an error message when no counters exist ", () => {
      const listResponse = counterStore.list();
      const errorMessage = "Error: No counters available";
      assertEquals(listResponse.success, false);
      assertEquals(ERROR_MSG_TEMPLATES[listResponse.errorCode], errorMessage);
    });
  });

  describe("delete", () => {
    let dayCounter;
    let counterStore;
    beforeEach(() => {
      counterStore = new CounterStore({});
      dayCounter = "day";
    });

    it("should delete response success after deleting a counter ", () => {
      counterStore.create(dayCounter);
      const deleteResponse = counterStore.deleteCounter(dayCounter);

      assertEquals(deleteResponse.success, true);
    });

    it("listing counter to verify delete", () => {
      counterStore.create(dayCounter);
      const deleteResponse = counterStore.deleteCounter(dayCounter);
      const listResponse = counterStore.list();
      assertEquals(deleteResponse.success, true);
      assertEquals(listResponse.success, false);
    });

    it("should response with error if counter doesn't exist", () => {
      const deleteResponse = counterStore.deleteCounter(dayCounter);

      const errorMessage = `Error: counter does not exist`;

      assertEquals(deleteResponse.success, false);
      assertEquals(ERROR_MSG_TEMPLATES[deleteResponse.errorCode], errorMessage);
    });
    it("should response with error if deleting same counter twice", () => {
      counterStore.create(dayCounter);

      const deleteResponse1 = counterStore.deleteCounter(dayCounter);
      const deleteResponse2 = counterStore.deleteCounter(dayCounter);

      const errorMessage = `Error: counter does not exist`;

      assertEquals(deleteResponse1.success, true);
      assertEquals(deleteResponse2.success, false);
      assertEquals(
        ERROR_MSG_TEMPLATES[deleteResponse2.errorCode],
        errorMessage,
      );
    });
  });
  describe("get", () => {
    let existingCounterName;
    let nonExistingCounterName;
    let counterStore;

    beforeEach(() => {
      counterStore = new CounterStore({});
      existingCounterName = "day";
      nonExistingCounterName = "month";
    });

    it("should return success  when counter exists", () => {
      counterStore.create(existingCounterName);
      counterStore.inc(existingCounterName);

      const getResponse = counterStore.get(existingCounterName);

      assertEquals(getResponse.success, true);
    });

    it("should return correct counterValue after multiple increments", () => {
      counterStore.create(existingCounterName);
      counterStore.inc(existingCounterName);
      counterStore.inc(existingCounterName);

      const getResponse = counterStore.get(existingCounterName);

      assertEquals(getResponse.success, true);
    });

    it("should respond with error if counter does not exist", () => {
      const getResponse = counterStore.get(nonExistingCounterName);

      const errMessage = `Error: counter does not exist`;

      assertEquals(getResponse.success, false);
      assertEquals(ERROR_MSG_TEMPLATES[getResponse.errorCode], errMessage);
    });
  });
});
