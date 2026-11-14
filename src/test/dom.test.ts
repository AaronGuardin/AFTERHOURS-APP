import { describe, expect, it } from "vitest";

describe("DOM", () => {
  it("can create a DOM element", () => {
    const element = document.createElement("button");

    element.textContent = "Buy Beat";

    expect(element.textContent).toBe("Buy Beat");
  });
});
