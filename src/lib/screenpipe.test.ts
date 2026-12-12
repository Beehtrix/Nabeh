import { describe, expect, it } from "vitest";

import { tagSpeaker } from "./screenpipe";

describe("tagSpeaker", () => {
  it("reads is_input_device", () => {
    expect(tagSpeaker({ is_input_device: true })).toBe("You");
    expect(tagSpeaker({ is_input_device: false })).toBe("Other");
  });

  it("reads device_type", () => {
    expect(tagSpeaker({ device_type: "input" })).toBe("You");
    expect(tagSpeaker({ device_type: "output" })).toBe("Other");
  });

  it("reads (input) or (output) in the device name", () => {
    expect(tagSpeaker({ device_name: "MacBook Pro Microphone (input)" })).toBe("You");
    expect(tagSpeaker({ device_name: "MacBook Pro Speakers (output)" })).toBe("Other");
  });

  it("returns null when there is no device info", () => {
    expect(tagSpeaker({})).toBeNull();
  });
});
