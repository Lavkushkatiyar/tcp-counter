import { assertEquals } from "@std/assert";
import { describe, it } from "@std/testing/bdd";
import { handleRequest } from "../src/central/server_connection.js";

describe("handleRequest", () => {
  const mockStore = {
    create: (name) => ({ success: true, data: `created ${name}` }),
    inc: (name) => ({ success: true, data: `inc ${name}` }),
    deleteCounter: (name) => ({ success: true, data: `deleted ${name}` }),
    list: () => ({ success: true, data: { day: 0 } }),
    get: () => ({ success: true, data: 5 }),
  };

  it("should route create command to create method", () => {
    const request = { command: "create", counterName: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, data: "created day" };
    assertEquals(actual, expected);
  });

  it("should route inc command to inc method", () => {
    const request = { command: "inc", counterName: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, data: "inc day" };
    assertEquals(actual, expected);
  });

  it("should route delete command to deleteCounter method", () => {
    const request = { command: "delete", counterName: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, data: "deleted day" };
    assertEquals(actual, expected);
  });

  it("should route get command to get method", () => {
    const request = { command: "get", counterName: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, data: 5 };
    assertEquals(actual, expected);
  });

  it("should route list command to list method", () => {
    const request = { command: "list" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, data: { day: 0 } };
    assertEquals(actual, expected);
  });

  it("should return error for invalid command", () => {
    const request = { command: "unknown", counterName: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: false, error: "Invalid command" };
    assertEquals(actual, expected);
  });
});
