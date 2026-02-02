import { assertEquals } from "@std/assert";
import { describe, it } from "@std/testing/bdd";
import { handleRequest } from "../src/central/server_connection.js";

describe("handleRequest", () => {
  const mockStore = {
    create: (name) => ({ success: true, body: `created ${name}` }),
    inc: (name) => ({ success: true, body: `inc ${name}` }),
    deleteCounter: (name) => ({ success: true, body: `deleted ${name}` }),
    list: () => ({ success: true, body: { day: 0 } }),
    get: (name) => ({ success: true, body: 5 }),
  };

  it("should route create command to create method", () => {
    const request = { command: "create", parameter: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, body: "created day" };
    assertEquals(actual, expected);
  });

  it("should route inc command to inc method", () => {
    const request = { command: "inc", parameter: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, body: "inc day" };
    assertEquals(actual, expected);
  });

  it("should route delete command to deleteCounter method", () => {
    const request = { command: "delete", parameter: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, body: "deleted day" };
    assertEquals(actual, expected);
  });

  it("should route get command to get method", () => {
    const request = { command: "get", parameter: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, body: 5 };
    assertEquals(actual, expected);
  });

  it("should route list command to list method", () => {
    const request = { command: "list" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: true, body: { day: 0 } };
    assertEquals(actual, expected);
  });

  it("should return error for invalid command", () => {
    const request = { command: "unknown", parameter: "day" };
    const actual = handleRequest(request, mockStore);
    const expected = { success: false, error: "Invalid command" };
    assertEquals(actual, expected);
  });
});
