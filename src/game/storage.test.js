import { describe, expect, it } from "vitest";
import {
  DEFAULT_PROFILE,
  loadProfile,
  saveProfile,
} from "./storage.js";

describe("profile storage", () => {
  it("falls back safely when storage access is denied", () => {
    const deniedStorage = {
      getItem() {
        throw new DOMException("Denied", "SecurityError");
      },
    };

    expect(loadProfile(deniedStorage)).toEqual(DEFAULT_PROFILE);
  });

  it("keeps gameplay usable when writes fail", () => {
    const deniedStorage = {
      setItem() {
        throw new DOMException("Denied", "SecurityError");
      },
    };
    const profile = {
      bestScore: 90,
      settings: { startingSpeed: 5, autoRamp: false, sound: false },
    };

    expect(saveProfile(profile, deniedStorage)).toEqual(profile);
  });

  it("sanitizes malformed saved values", () => {
    const storage = {
      getItem() {
        return JSON.stringify({
          bestScore: -5,
          settings: { startingSpeed: 99, autoRamp: "yes", sound: null },
        });
      },
    };

    expect(loadProfile(storage)).toEqual(DEFAULT_PROFILE);
  });
});
