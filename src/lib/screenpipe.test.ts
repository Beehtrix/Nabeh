import { describe, expect, it } from "vitest";

import { tagSpeaker } from "./screenpipe";

describe("tagSpeaker", () => {
  describe("is_input_device", () => {
    it("gives You when true", () => {
      expect(tagSpeaker({ is_input_device: true })).toBe("You");
    });

    it("gives Other when false", () => {
      expect(tagSpeaker({ is_input_device: false })).toBe("Other");
    });

    it("wins over device_type and device_name", () => {
      expect(tagSpeaker({ is_input_device: false, device_type: "input", device_name: "Mic (input)" })).toBe("Other");
      expect(tagSpeaker({ is_input_device: true, device_type: "output", device_name: "Speakers (output)" })).toBe("You");
    });
  });

  describe("device_type", () => {
    it("gives You for input", () => {
      expect(tagSpeaker({ device_type: "input" })).toBe("You");
    });

    it("gives Other for output", () => {
      expect(tagSpeaker({ device_type: "output" })).toBe("Other");
    });

    it("ignores case", () => {
      expect(tagSpeaker({ device_type: "Input" })).toBe("You");
      expect(tagSpeaker({ device_type: "OUTPUT" })).toBe("Other");
    });

    it("wins over device_name", () => {
      expect(tagSpeaker({ device_type: "output", device_name: "Mic (input)" })).toBe("Other");
    });
  });

  describe("device_name", () => {
    it("gives You when it contains (input)", () => {
      expect(tagSpeaker({ device_name: "MacBook Pro Microphone (input)" })).toBe("You");
    });

    it("gives Other when it contains (output)", () => {
      expect(tagSpeaker({ device_name: "MacBook Pro Speakers (output)" })).toBe("Other");
    });

    it("ignores case", () => {
      expect(tagSpeaker({ device_name: "Headset (INPUT)" })).toBe("You");
      expect(tagSpeaker({ device_name: "Headset (Output)" })).toBe("Other");
    });

    it("is used when device_type is not input or output", () => {
      expect(tagSpeaker({ device_type: "", device_name: "Mic (input)" })).toBe("You");
    });
  });

  describe("no info", () => {
    it("gives null for an empty object", () => {
      expect(tagSpeaker({})).toBeNull();
    });

    it("gives null when the name has no (input) or (output) marker", () => {
      expect(tagSpeaker({ device_type: "unknown", device_name: "USB Audio" })).toBeNull();
    });
  });
});
